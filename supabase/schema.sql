-- ============================================================================
-- Anniversary Web Builder — database schema
-- Run in Supabase: SQL Editor (or `supabase db query < supabase/schema.sql`)
-- ============================================================================

-- Required for gen_random_uuid()
create extension if not exists pgcrypto;

-- FRESH migration: drop and recreate the app tables for a clean slate.
-- (auth.users and the storage bucket are NOT touched.)
drop table if exists public.media_items cascade;
drop table if exists public.pages cascade;

-- ----------------------------------------------------------------------------
-- pages: one row per anniversary page. Holds theme + text + section content.
-- ----------------------------------------------------------------------------
create table public.pages (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid references auth.users (id) on delete cascade,
  slug        text unique not null,
  title       text not null default 'Our Anniversary',
  -- Theme is stored as JSON so the builder can evolve it without migrations.
  -- Colors + optional videoUrl/scrollbar/selectionBg/selectionText.
  theme       jsonb not null default
    '{"background":"#fff5f7","primary":"#d6336c","secondary":"#8a5a6d"}'::jsonb,
  -- Editable sections (music, counter, story, reasons, letter, parallax).
  content     jsonb not null default '{}'::jsonb,
  hero_title    text not null default 'Happy Anniversary',
  hero_message  text not null default 'Every moment with you is my favorite.',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- media_items: photos/videos for a page, by upload or external link.
-- ----------------------------------------------------------------------------
create table if not exists public.media_items (
  id            uuid primary key default gen_random_uuid(),
  page_id       uuid not null references public.pages (id) on delete cascade,
  -- 'image' | 'video'
  media_type    text not null check (media_type in ('image','video')),
  -- 'upload' (lives in Storage) | 'external' (a pasted URL)
  source        text not null check (source in ('upload','external')),
  -- Public URL used to render the item (Storage public URL or external URL).
  url           text not null,
  -- Storage object path, only set when source = 'upload' (used for deletion).
  storage_path  text,
  caption       text,
  position      int  not null default 0,
  created_at    timestamptz not null default now()
);

create index if not exists media_items_page_id_position_idx
  on public.media_items (page_id, position);

-- keep updated_at fresh
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

drop trigger if exists pages_set_updated_at on public.pages;
create trigger pages_set_updated_at
  before update on public.pages
  for each row execute function public.set_updated_at();

-- ============================================================================
-- Row Level Security
--   * Anyone can READ pages/media (so the page can be shared & viewed publicly).
--   * Only the authenticated owner can write.
-- ============================================================================
alter table public.pages       enable row level security;
alter table public.media_items enable row level security;

-- pages -----------------------------------------------------------------------
drop policy if exists "pages public read"     on public.pages;
drop policy if exists "pages owner insert"    on public.pages;
drop policy if exists "pages owner update"    on public.pages;
drop policy if exists "pages owner delete"    on public.pages;

create policy "pages public read" on public.pages
  for select using (true);

create policy "pages owner insert" on public.pages
  for insert to authenticated with check (owner_id = auth.uid());

-- UPDATE needs a USING (select) clause or it silently affects 0 rows.
create policy "pages owner update" on public.pages
  for update to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "pages owner delete" on public.pages
  for delete to authenticated using (owner_id = auth.uid());

-- media_items -----------------------------------------------------------------
drop policy if exists "media public read"  on public.media_items;
drop policy if exists "media owner write"  on public.media_items;
drop policy if exists "media owner update" on public.media_items;
drop policy if exists "media owner delete" on public.media_items;

create policy "media public read" on public.media_items
  for select using (true);

create policy "media owner write" on public.media_items
  for insert to authenticated with check (
    exists (select 1 from public.pages p
            where p.id = media_items.page_id and p.owner_id = auth.uid())
  );

create policy "media owner update" on public.media_items
  for update to authenticated using (
    exists (select 1 from public.pages p
            where p.id = media_items.page_id and p.owner_id = auth.uid())
  ) with check (
    exists (select 1 from public.pages p
            where p.id = media_items.page_id and p.owner_id = auth.uid())
  );

create policy "media owner delete" on public.media_items
  for delete to authenticated using (
    exists (select 1 from public.pages p
            where p.id = media_items.page_id and p.owner_id = auth.uid())
  );

-- ============================================================================
-- Storage bucket for uploaded media
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Public read of the bucket; authenticated users manage their own files.
-- NOTE: upsert needs INSERT + SELECT + UPDATE together (Supabase storage gotcha).
drop policy if exists "media bucket public read"   on storage.objects;
drop policy if exists "media bucket auth insert"   on storage.objects;
drop policy if exists "media bucket auth select"   on storage.objects;
drop policy if exists "media bucket auth update"   on storage.objects;
drop policy if exists "media bucket auth delete"   on storage.objects;

create policy "media bucket public read" on storage.objects
  for select using (bucket_id = 'media');

create policy "media bucket auth insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');

create policy "media bucket auth select" on storage.objects
  for select to authenticated using (bucket_id = 'media');

create policy "media bucket auth update" on storage.objects
  for update to authenticated using (bucket_id = 'media') with check (bucket_id = 'media');

create policy "media bucket auth delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media');
