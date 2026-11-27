-- Run this in Supabase SQL Editor after creating the project.
create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price text not null,
  description text default '',
  image_url text default '',
  available boolean not null default true,
  is_veg boolean not null default true,
  is_spicy boolean not null default false,
  is_bestseller boolean not null default false,
  updated_at timestamptz not null default now()
);
create table if not exists public.site_settings (
  setting_key text primary key,
  setting_value text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.menu_items enable row level security;
alter table public.site_settings enable row level security;
create policy "public may read menu" on public.menu_items for select using (true);
create policy "public may read settings" on public.site_settings for select using (true);
create policy "authenticated users manage menu" on public.menu_items for all to authenticated using (true) with check (true);
create policy "authenticated users manage settings" on public.site_settings for all to authenticated using (true) with check (true);
