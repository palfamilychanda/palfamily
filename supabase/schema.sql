-- Amar Poribar: Supabase database setup
-- Run the complete script in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.family_branches (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.family_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  nickname text,
  birth_date date,
  city text,
  profession text,
  notes text,
  photo_url text,
  branch_id uuid references public.family_branches(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null default 'member' check (role in ('admin','member')),
  member_id uuid unique references public.family_members(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.family_relationships (
  id uuid primary key default gen_random_uuid(),
  from_member_id uuid not null references public.family_members(id) on delete cascade,
  to_member_id uuid not null references public.family_members(id) on delete cascade,
  relationship_type text not null check (relationship_type in ('parent','child','spouse','sibling','other')),
  created_at timestamptz not null default now(),
  check (from_member_id <> to_member_id),
  unique(from_member_id,to_member_id,relationship_type)
);

create table if not exists public.family_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date not null,
  event_type text default 'Family event',
  location text,
  description text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.photo_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.family_photos (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.photo_albums(id) on delete cascade,
  storage_path text not null,
  caption text,
  taken_on date,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists family_members_branch_idx on public.family_members(branch_id);
create index if not exists family_events_date_idx on public.family_events(event_date);
create index if not exists family_photos_album_idx on public.family_photos(album_id);

-- Security helpers. SECURITY DEFINER avoids recursive RLS checks on profiles.
create or replace function public.is_family_user()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid()); $$;
revoke all on function public.is_family_user() from public;
grant execute on function public.is_family_user() to authenticated;

create or replace function public.is_family_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;
revoke all on function public.is_family_admin() from public;
grant execute on function public.is_family_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.family_branches enable row level security;
alter table public.family_members enable row level security;
alter table public.family_relationships enable row level security;
alter table public.family_events enable row level security;
alter table public.announcements enable row level security;
alter table public.photo_albums enable row level security;
alter table public.family_photos enable row level security;

-- Only authenticated, provisioned family accounts can read family data.
create policy "family members can read profiles" on public.profiles for select to authenticated using (public.is_family_user());
create policy "members update own profile" on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid() and role='member');
create policy "admins manage profiles" on public.profiles for all to authenticated using (public.is_family_admin()) with check (public.is_family_admin());

create policy "family read branches" on public.family_branches for select to authenticated using (public.is_family_user());
create policy "admins manage branches" on public.family_branches for all to authenticated using (public.is_family_admin()) with check (public.is_family_admin());
create policy "family read members" on public.family_members for select to authenticated using (public.is_family_user());
create policy "admins manage members" on public.family_members for all to authenticated using (public.is_family_admin()) with check (public.is_family_admin());
create policy "family read relationships" on public.family_relationships for select to authenticated using (public.is_family_user());
create policy "admins manage relationships" on public.family_relationships for all to authenticated using (public.is_family_admin()) with check (public.is_family_admin());

create policy "family read events" on public.family_events for select to authenticated using (public.is_family_user());
create policy "admins manage events" on public.family_events for all to authenticated using (public.is_family_admin()) with check (public.is_family_admin());
create policy "family read announcements" on public.announcements for select to authenticated using (public.is_family_user());
create policy "admins manage announcements" on public.announcements for all to authenticated using (public.is_family_admin()) with check (public.is_family_admin());
create policy "family read albums" on public.photo_albums for select to authenticated using (public.is_family_user());
create policy "admins manage albums" on public.photo_albums for all to authenticated using (public.is_family_admin()) with check (public.is_family_admin());
create policy "family read photos" on public.family_photos for select to authenticated using (public.is_family_user());
create policy "admins manage photos" on public.family_photos for all to authenticated using (public.is_family_admin()) with check (public.is_family_admin());

-- Create a PRIVATE bucket. Do not make this bucket public.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('family-photos','family-photos',false,10485760,array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public=false;

create policy "family can view stored photos" on storage.objects for select to authenticated
using (bucket_id='family-photos' and exists(select 1 from public.profiles where id=auth.uid()));
create policy "admins can upload family photos" on storage.objects for insert to authenticated
with check (bucket_id='family-photos' and public.is_family_admin());
create policy "admins can update family photos" on storage.objects for update to authenticated
using (bucket_id='family-photos' and public.is_family_admin()) with check (bucket_id='family-photos' and public.is_family_admin());
create policy "admins can delete family photos" on storage.objects for delete to authenticated
using (bucket_id='family-photos' and public.is_family_admin());

-- IMPORTANT: After creating the first auth user, insert a matching profile and set role='admin'.
-- Replace the UUID and display name with your own values:
-- insert into public.profiles (id, display_name, role)
-- values ('YOUR-AUTH-USER-UUID', 'Family Administrator', 'admin');
