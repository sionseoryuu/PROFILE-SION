import { DEFAULT_SITE_DATA } from '@/lib/default-data';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { SiteData } from '@/types/database';

export async function loadSiteData(): Promise<SiteData> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return DEFAULT_SITE_DATA;
  }

  try {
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
    ] = await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('profile').select('*').eq('id', 1).maybeSingle(),
      supabase.from('portfolio_categories').select('*').order('sort_order', { ascending: true }),
      supabase.from('portfolio_projects').select('*').order('sort_order', { ascending: true }),
      supabase.from('services').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      supabase.from('pricing_packages').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      supabase.from('pricing_addons').select('*').order('sort_order', { ascending: true }),
      supabase.from('testimonials').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      supabase.from('faqs').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
    ]);

    return {
      source: 'supabase',
      settings: settingsRes.data ?? DEFAULT_SITE_DATA.settings,
      profile: profileRes.data ?? DEFAULT_SITE_DATA.profile,
      categories:
        categoriesRes.data && categoriesRes.data.length > 0
          ? categoriesRes.data
          : DEFAULT_SITE_DATA.categories,
      projects:
        projectsRes.data && projectsRes.data.length > 0
          ? projectsRes.data
          : DEFAULT_SITE_DATA.projects,
      services:
        servicesRes.data && servicesRes.data.length > 0
          ? servicesRes.data
          : DEFAULT_SITE_DATA.services,
      packages:
        packagesRes.data && packagesRes.data.length > 0
          ? packagesRes.data
          : DEFAULT_SITE_DATA.packages,
      addons:
        addonsRes.data && addonsRes.data.length > 0
          ? addonsRes.data
          : DEFAULT_SITE_DATA.addons,
      testimonials:
        testimonialsRes.data && testimonialsRes.data.length > 0
          ? testimonialsRes.data
          : DEFAULT_SITE_DATA.testimonials,
      faqs:
        faqsRes.data && faqsRes.data.length > 0
          ? faqsRes.data
          : DEFAULT_SITE_DATA.faqs,
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}
