'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, ArrowLeft, AlertCircle, Sparkles } from 'lucide-react';
import { BunnyMascot } from '@/components/bunny/BunnyMascot';
import { createClient } from '@/lib/supabase/client';

export function AdminLoginClient({
  supabaseConfigured,
}: {
  supabaseConfigured: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!supabaseConfigured) {
      setError(
        'Supabase belum dikonfigurasi. Tambahkan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY terlebih dahulu.'
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError('Email atau password tidak valid. Pastikan akun admin sudah dibuat di Supabase Authentication.');
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal melakukan login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pastel-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-4xl bg-white/95 backdrop-blur-md border border-bunny-blue/40 shadow-pastel-lg p-7 sm:p-9">
        <div className="text-center mb-6">
          <BunnyMascot pose="sitting" size={110} />
          <h1 className="mt-2 font-heading font-bold text-2xl text-bunny-charcoal">
            Admin Dashboard
          </h1>
          <p className="text-sm text-bunny-muted mt-1">
            Masuk menggunakan akun administrator Supabase Auth Anda.
          </p>
        </div>

        {!supabaseConfigured && (
          <div className="mb-5 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <strong>Supabase belum terhubung.</strong> Salin <code>.env.example</code> menjadi{' '}
              <code>.env.local</code> (atau atur di Vercel Environment Variables), jalankan{' '}
              <code>supabase/schema.sql</code>, lalu buat akun admin di Supabase Dashboard &rarr;
              Authentication &rarr; Users.
            </div>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1.5">
              Email Admin
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@domain.com"
              className="w-full px-4 py-3 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink"
            />
          </div>

          {error && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-bunny-charcoal text-white font-heading font-semibold text-sm shadow-pastel hover:bg-bunny-charcoal/90 transition-all disabled:opacity-60"
          >
            <Lock className="w-4 h-4" />
            <span>{loading ? 'Memverifikasi...' : 'Sign In securely'}</span>
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-bunny-blue/25 flex items-center justify-between text-xs text-bunny-muted">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-bunny-charcoal">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Website</span>
          </Link>
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-bunny-pink-deep" />
            Supabase Auth
          </span>
        </div>
      </div>
    </div>
  );
}
