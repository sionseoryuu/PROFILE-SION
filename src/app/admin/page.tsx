import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect('/admin/login');
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  const [
    settingsRes,
    profileRes,
    categoriesRes,
    projectsRes,
    servicesRes,
    packagesRes,
    addonsRes,
    testimonialsRes,
    faqsRes,
    messagesRes,
  ] = await Promise.all([
    supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
    supabase.from('profile').select('*').eq('id', 1).maybeSingle(),
    supabase.from('portfolio_categories').select('*').order('sort_order', { ascending: true }),
    supabase.from('portfolio_projects').select('*').order('sort_order', { ascending: true }),
    supabase.from('services').select('*').order('sort_order', { ascending: true }),
    supabase.from('pricing_packages').select('*').order('sort_order', { ascending: true }),
    supabase.from('pricing_addons').select('*').order('sort_order', { ascending: true }),
    supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
    supabase.from('faqs').select('*').order('sort_order', { ascending: true }),
    supabase.from('contact_messages').select('*').order('created_at', { ascending: false }),
  ]);

  return (
    <AdminDashboardClient
      userEmail={user.email ?? 'admin'}
      initialSettings={settingsRes.data}
      initialProfile={profileRes.data}
      initialCategories={categoriesRes.data ?? []}
      initialProjects={projectsRes.data ?? []}
      initialServices={servicesRes.data ?? []}
      initialPackages={packagesRes.data ?? []}
      initialAddons={addonsRes.data ?? []}
      initialTestimonials={testimonialsRes.data ?? []}
      initialFaqs={faqsRes.data ?? []}
      initialMessages={messagesRes.data ?? []}
    />
  );
}
