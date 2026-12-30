-- ============================================================
-- SION SEORYU V4.0 — Non-destructive Schema Upgrade Migration
-- Preserves all existing tables, records, and RLS policies.
-- ============================================================

-- 1. Optional columns for richer ordering and categories
alter table if exists products
  add column if not exists category text,
  add column if not exists display_order int default 0;

alter table if exists activities
  add column if not exists display_order int default 0;

alter table if exists profiles
  add column if not exists personality text,
  add column if not exists title_role text;

-- 2. Character Gallery table (managed from Admin)
create table if not exists gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text default 'Official',
  description text,
  image_url text not null,
  alt_text text,
  display_order int default 0,
  status text not null default 'published' check (status in ('draft', 'published')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_gallery_status_order on gallery_items(status, display_order);

alter table gallery_items enable row level security;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'gallery_items' and policyname = 'public_read'
  ) then
    create policy public_read on gallery_items for select using (status = 'published');
  end if;
  if not exists (
    select 1 from pg_policies where tablename = 'gallery_items' and policyname = 'admin_all'
  ) then
    create policy admin_all on gallery_items for all using (is_admin()) with check (is_admin());
  end if;
end $$;

-- 3. Media Assets index table
create table if not exists media_assets (
  id uuid primary key default gen_random_uuid(),
  title text,
  file_url text not null,
  mime_type text,
  file_size int,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table media_assets enable row level security;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename = 'media_assets' and policyname = 'admin_all'
  ) then
    create policy admin_all on media_assets for all using (is_admin()) with check (is_admin());
  end if;
end $$;

-- 4. Seed official gallery items only if table is empty
insert into gallery_items (title, category, description, image_url, alt_text, display_order, status)
select * from (values
  ('Official Banner', 'Official', 'The signature Sion Seoryu official banner artwork featuring crimson lilies and full-body portrait.', '/images/banner.webp', 'Official Sion Seoryu banner with lilies', 1, 'published'),
  ('Portrait with Lilies', 'Portrait', 'An atmospheric portrait of Sion framed by blooming crimson lilies.', '/images/sion-lily.webp', 'Sion Seoryu portrait with crimson lilies', 2, 'published'),
  ('Full Body', 'Official', 'Full-body official character design of Sion in classic brown vest and crisp white shirt.', '/images/sion-hero.webp', 'Sion Seoryu full body official artwork', 3, 'published'),
  ('Little Sion', 'Chibi', 'A playful miniature edition of Sion captured in chibi form.', '/images/sion-full.webp', 'Little Sion chibi artwork', 4, 'published'),
  ('Cheerful Sion', 'Chibi', 'A bright, expressive smile from Sion in casual jacket attire.', '/images/sion-portrait.webp', 'Cheerful Sion portrait artwork', 5, 'published')
) as v(title, category, description, image_url, alt_text, display_order, status)
where not exists (select 1 from gallery_items limit 1);
