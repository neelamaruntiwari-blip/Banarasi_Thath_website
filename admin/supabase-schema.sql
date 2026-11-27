-- Banarasi Thath live admin schema.
-- Run this once in Supabase Dashboard > SQL Editor.

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price text not null,
  description text not null default '',
  image_url text not null default '',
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

-- Only explicitly approved signed-in users can write restaurant data.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_banarasi_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid())
    or coalesce(auth.jwt() ->> 'email', '') = 'neelamaruntiwari@gmail.com';
$$;

alter table public.menu_items enable row level security;
alter table public.site_settings enable row level security;
alter table public.admin_users enable row level security;

revoke all on public.menu_items, public.site_settings, public.admin_users from anon, authenticated;
grant select on public.menu_items, public.site_settings to anon, authenticated;
grant insert, update, delete on public.menu_items, public.site_settings to authenticated;

drop policy if exists "public may read menu" on public.menu_items;
drop policy if exists "authenticated users manage menu" on public.menu_items;
drop policy if exists "public may read settings" on public.site_settings;
drop policy if exists "authenticated users manage settings" on public.site_settings;
drop policy if exists "Anyone can read menu items" on public.menu_items;
drop policy if exists "Admins manage menu items" on public.menu_items;
drop policy if exists "Anyone can read site settings" on public.site_settings;
drop policy if exists "Admins manage site settings" on public.site_settings;

create policy "Anyone can read menu items"
on public.menu_items for select to anon, authenticated using (true);

create policy "Admins manage menu items"
on public.menu_items for all to authenticated
using ((select public.is_banarasi_admin()))
with check ((select public.is_banarasi_admin()));

create policy "Anyone can read site settings"
on public.site_settings for select to anon, authenticated using (true);

create policy "Admins manage site settings"
on public.site_settings for all to authenticated
using ((select public.is_banarasi_admin()))
with check ((select public.is_banarasi_admin()));
