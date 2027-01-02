-- ============================================================================
-- CUTE BUNNY PORTFOLIO & PRICELIST — SUPABASE SCHEMA
-- Jalankan file ini di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- Helper trigger for updated_at
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. SITE SETTINGS (singleton row id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'Bunny Studio',
  tagline text not null default 'Creative Studio & Illustration',
  site_description text not null default 'Creative studio & portfolio with a soft pastel bunny aesthetic.',
  hero_headline text not null default 'Little Ideas, Big Creations!',
  hero_subheadline text not null default 'Welcome to my creative space! Explore my works, discover my services, and let''s create something wonderful together.',
  hero_description text not null default 'Tempat ide-ide kecil diubah menjadi karya visual yang hangat, rapi, dan berkesan untuk brand maupun kebutuhan personal Anda.',
  whatsapp_number text not null default '',
  instagram_handle text not null default '',
  email text not null default '',
  social_links jsonb not null default '[]'::jsonb,
  rush_order_info text not null default 'Informasi layanan kilat (rush order) dapat dikonfigurasi melalui Admin Dashboard.',
  extra_revision_price text not null default '[Placeholder Harga Revisi Tambahan]',
  important_notes text not null default 'Semua harga dan ketentuan adalah placeholder hingga diperbarui melalui Admin Dashboard.',
  copyright_text text not null default '© Bunny Studio. All rights reserved.',
  updated_at timestamptz not null default timezone('utc', now())
);

-- 2. PROFILE / ABOUT ME (singleton row id = 1)
create table if not exists public.profile (
  id integer primary key default 1 check (id = 1),
  creator_name text not null default '[Nama Creator]',
  role text not null default '[Role / Profesi Kreatif]',
  avatar_url text default null,
  bio text not null default 'Tuliskan perkenalan profesional Anda di sini melalui Admin Dashboard. Ceritakan gaya kreatif, fokus layanan, dan bagaimana Anda membantu klien mewujudkan proyek impian mereka.',
  philosophy text not null default 'Setiap proyek kecil layak dikerjakan dengan ketelitian besar, komunikasi hangat, dan sentuhan estetika yang jujur.',
  experience text not null default '[Pengalaman Kerja / Tahun Aktif]',
  skills text[] not null default array['Illustration', 'Graphic Design', 'Branding', 'Social Media Kit'],
  tools text[] not null default array['Procreate', 'Figma', 'Adobe Illustrator', 'Photoshop'],
  updated_at timestamptz not null default timezone('utc', now())
);

-- 3. PORTFOLIO CATEGORIES
create table if not exists public.portfolio_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- 4. PORTFOLIO PROJECTS
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category_slug text not null references public.portfolio_categories(slug) on update cascade on delete restrict,
  short_description text not null default '',
  full_description text not null default '',
  thumbnail_url text default null,
  client_name text default null,
  project_year text default null,
  deliverables text[] not null default '{}',
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 5. SERVICES
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon_name text not null default 'Sparkles',
  description text not null default '',
  highlights text[] not null default '{}',
  starting_price text not null default '[Harga Mulai]',
  color_theme text not null default 'pink' check (color_theme in ('pink', 'blue', 'lavender')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 6. PRICING PACKAGES
create table if not exists public.pricing_packages (
  id uuid primary key default gen_random_uuid(),
  tier text not null default 'Basic Package',
  name text not null,
  price text not null default '[Harga Paket]',
  description text not null default '',
  features text[] not null default '{}',
  estimated_time text not null default '[Estimasi Pengerjaan]',
  revisions_included text not null default '[Jumlah Revisi]',
  terms text not null default '[Ketentuan layanan dapat diatur di Admin Dashboard]',
  is_popular boolean not null default false,
  color_theme text not null default 'blue' check (color_theme in ('pink', 'blue', 'lavender')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 7. PRICING ADD-ONS
create table if not exists public.pricing_addons (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price text not null default '[Harga Add-on]',
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- 8. TESTIMONIALS
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  avatar_url text default null,
  review text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  service_purchased text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- 9. FAQS
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now())
);

-- 10. CONTACT MESSAGES
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  service text default null,
  package_name text default null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

-- Triggers for updated_at
drop trigger if exists trg_site_settings_updated on public.site_settings;
create trigger trg_site_settings_updated before update on public.site_settings
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_profile_updated on public.profile;
create trigger trg_profile_updated before update on public.profile
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_portfolio_projects_updated on public.portfolio_projects;
create trigger trg_portfolio_projects_updated before update on public.portfolio_projects
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_services_updated on public.services;
create trigger trg_services_updated before update on public.services
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_pricing_packages_updated on public.pricing_packages;
create trigger trg_pricing_packages_updated before update on public.pricing_packages
  for each row execute function public.handle_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.site_settings enable row level security;
alter table public.profile enable row level security;
alter table public.portfolio_categories enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.services enable row level security;
alter table public.pricing_packages enable row level security;
alter table public.pricing_addons enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.contact_messages enable row level security;

-- Public read policies (for portfolio visitors)
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read profile" on public.profile for select using (true);
create policy "Public read portfolio_categories" on public.portfolio_categories for select using (true);
create policy "Public read portfolio_projects" on public.portfolio_projects for select using (true);
create policy "Public read services" on public.services for select using (true);
create policy "Public read pricing_packages" on public.pricing_packages for select using (true);
create policy "Public read pricing_addons" on public.pricing_addons for select using (true);
create policy "Public read testimonials" on public.testimonials for select using (true);
create policy "Public read faqs" on public.faqs for select using (true);

-- Public insert policy ONLY for contact messages
create policy "Public insert contact_messages" on public.contact_messages for insert with check (true);

-- Authenticated Admin full access policies
create policy "Admin manage site_settings" on public.site_settings for all to authenticated using (true) with check (true);
create policy "Admin manage profile" on public.profile for all to authenticated using (true) with check (true);
create policy "Admin manage portfolio_categories" on public.portfolio_categories for all to authenticated using (true) with check (true);
create policy "Admin manage portfolio_projects" on public.portfolio_projects for all to authenticated using (true) with check (true);
create policy "Admin manage services" on public.services for all to authenticated using (true) with check (true);
create policy "Admin manage pricing_packages" on public.pricing_packages for all to authenticated using (true) with check (true);
create policy "Admin manage pricing_addons" on public.pricing_addons for all to authenticated using (true) with check (true);
create policy "Admin manage testimonials" on public.testimonials for all to authenticated using (true) with check (true);
create policy "Admin manage faqs" on public.faqs for all to authenticated using (true) with check (true);
create policy "Admin manage contact_messages" on public.contact_messages for all to authenticated using (true) with check (true);

-- ============================================================================
-- STORAGE BUCKET (media)
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public read media bucket"
  on storage.objects for select
  using (bucket_id = 'media');

create policy "Authenticated upload media bucket"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'media');

create policy "Authenticated update media bucket"
  on storage.objects for update to authenticated
  using (bucket_id = 'media')
  with check (bucket_id = 'media');

create policy "Authenticated delete media bucket"
  on storage.objects for delete to authenticated
  using (bucket_id = 'media');
