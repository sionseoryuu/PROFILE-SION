import { AdminLoginClient } from '@/components/admin/AdminLoginClient';
import { isSupabaseServerConfigured } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  const configured = isSupabaseServerConfigured();
  return <AdminLoginClient supabaseConfigured={configured} />;
}
