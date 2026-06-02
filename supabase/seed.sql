-- ============================================================================
-- Seed data — a public "home" page with sample media.
-- owner_id is left NULL so it renders publicly (RLS select uses true) without
-- needing an auth user. Sign in to /admin later to take ownership/edit.
-- Safe to re-run: it upserts the page and replaces its media.
-- ============================================================================

insert into public.pages (slug, title, theme, hero_title, hero_message)
values (
  'home',
  'Our Anniversary',
  '{"background":"#fff5f7","primary":"#d6336c","secondary":"#8a5a6d"}'::jsonb,
  'Happy Anniversary, my love',
  'Every moment with you is my favorite. Here are a few of ours.'
)
on conflict (slug) do update
  set title = excluded.title,
      hero_title = excluded.hero_title,
      hero_message = excluded.hero_message;

-- Replace sample media for the home page.
delete from public.media_items
where page_id = (select id from public.pages where slug = 'home')
  and source = 'external';

insert into public.media_items (page_id, media_type, source, url, caption, position)
select p.id, 'image', 'external',
       format('https://picsum.photos/seed/love%s/800/800', g),
       (array['Us','That trip','Your smile','Coffee dates','Sunset','Forever'])[g],
       g
from public.pages p
cross join generate_series(1, 6) as g
where p.slug = 'home';
