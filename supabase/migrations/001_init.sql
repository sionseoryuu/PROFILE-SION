create table admin_profiles(id uuid primary key references auth.users(id) on delete cascade, role text not null default 'admin' check(role='admin'), created_at timestamptz default now());
create function is_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from admin_profiles where id=auth.uid()) $$;
alter table admin_profiles enable row level security;
create policy own_row on admin_profiles for select using(id=auth.uid());

create table profiles(id uuid primary key default gen_random_uuid(), display_name text not null, slug text unique not null, short_bio text, biography text, avatar_url text, hero_image_url text, character_image_url text, location text, created_at timestamptz default now(), updated_at timestamptz default now());
create table portfolio_projects(id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, category text, description text, cover_image text, gallery jsonb default '[]', external_url text, is_featured boolean default false, status text not null default 'draft' check(status in('draft','published')), display_order int default 0, published_at timestamptz, created_at timestamptz default now(), updated_at timestamptz default now());
create table activities(id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, description text, cover_image text, gallery jsonb default '[]', activity_date date, external_url text, is_featured boolean default false, status text not null default 'draft' check(status in('draft','published')), created_at timestamptz default now(), updated_at timestamptz default now());
create table products(id uuid primary key default gen_random_uuid(), name text not null, slug text unique not null, description text, price numeric check(price>=0), currency text default 'IDR', cover_image text, gallery jsonb default '[]', variants jsonb default '[]', purchase_url text, status text not null default 'archived' check(status in('coming_soon','preorder','available','sold_out','archived')), is_featured boolean default false, created_at timestamptz default now(), updated_at timestamptz default now());
create table donation_platforms(id uuid primary key default gen_random_uuid(), name text not null, description text, icon text, external_url text not null, is_active boolean default false, display_order int default 0, created_at timestamptz default now(), updated_at timestamptz default now());
create table social_links(id uuid primary key default gen_random_uuid(), platform text not null, username text, description text, icon text, external_url text not null, is_active boolean default false, display_order int default 0, created_at timestamptz default now(), updated_at timestamptz default now());
create table contact_submissions(id uuid primary key default gen_random_uuid(), name text not null, email text not null, subject text, message text not null check(length(message)<=5000), status text default 'new' check(status in('new','read','archived')), created_at timestamptz default now());
create table site_settings(id uuid primary key default gen_random_uuid(), setting_key text unique not null, setting_value jsonb, updated_at timestamptz default now());

create index on portfolio_projects(status,category,published_at);
create index on activities(status,activity_date);
create index on products(status);

do $$ declare r record; begin
 for r in select * from (values('profiles','true'),('portfolio_projects','status=''published'''),('activities','status=''published'''),('products','status<>''archived'''),('donation_platforms','is_active'),('social_links','is_active'),('contact_submissions','false'),('site_settings','false')) v(t,cond) loop
  execute format('alter table %I enable row level security', r.t);
  execute format('create policy public_read on %I for select using(%s)', r.t, r.cond);
  execute format('create policy admin_all on %I for all using(is_admin()) with check(is_admin())', r.t);
 end loop;
end $$;
