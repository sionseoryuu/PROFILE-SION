import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const service = String(body?.service ?? '').trim() || null;
    const packageName = String(body?.package_name ?? '').trim() || null;
    const message = String(body?.message ?? '').trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Nama, email, dan pesan wajib diisi.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format email tidak valid.' },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      // Graceful response when Supabase env vars aren't set yet
      return NextResponse.json({ ok: true, saved: false });
    }

    const { error } = await supabase.from('contact_messages').insert({
      name,
      email,
      service,
      package_name: packageName,
      message,
    });

    if (error) {
      return NextResponse.json(
        { error: 'Gagal menyimpan pesan ke database.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, saved: true });
  } catch {
    return NextResponse.json(
      { error: 'Permintaan tidak valid.' },
      { status: 400 }
    );
  }
}
