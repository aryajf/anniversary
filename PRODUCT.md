# Product

## Register

brand

## Users

Two people, one screen at a time.

- **The recipient** (primary): the partner the page is made for. She opens a link on her phone, often somewhere quiet, expecting something small and instead finding something made with care. She is not a "user" completing a task; she is an audience of one, reading a love letter that happens to scroll.
- **The maker** (secondary): the partner building it, signed into `/admin`. Not a designer; someone who wants to drop in photos, a song, a few words, and a date, and have it come out looking intentional without fiddling.

The job to be done: turn private memories into a moment that feels personal, surprising, and worth keeping, on any phone, tablet, or laptop.

## Product Purpose

An interactive, installable (PWA) anniversary page: a scrollable story with a hero, a days-together counter, a timeline, a photo gallery, a parallax photo, reasons, a sealed 3D letter, and a finale, scored by a background song. Content, theme, and sections are all editable from a Supabase-backed admin builder.

It serves two horizons at once (confirmed scope: **both**): a specific gift for a specific person now, built on a reusable foundation that another couple could re-theme and re-fill later. Success is emotional, not metric: she feels seen, and the maker feels the result punched above the effort it took.

## Brand Personality

**Warm, intimate, heartfelt.** The voice is the maker's own, second person, unguarded but never saccharine. It should read like a handwritten note, not a greeting card.

Emotionally the page spans a deliberate arc, all in service of one feeling (being loved): **tender and romantic**, **nostalgic and sentimental**, with room for **playful joy** and moments of **cinematic grandeur**. Grandeur is a tool for intimacy here, not a flex.

## Anti-references

What this must never look like:

- **Cheesy clichés.** No emoji-heart confetti as the main motif, no comic/script-novelty fonts, no Canva-valentine sticker energy. Sentiment is earned through craft, not pasted on.
- **Corporate / SaaS.** No dashboard chrome on the public page, no templated marketing-site hero-metric blocks, nothing cold or transactional.
- **Loud & garish.** No neon, no oversaturated candy-pink, nothing busy or overstimulating. The romance is quiet and confident.
- **Generic wedding template.** Must not look interchangeable with stock wedding/invitation themes. It should feel made by one person for one person.

## Design Principles

1. **Intimacy over spectacle.** Every effect must serve the feeling of closeness. If an animation impresses more than it touches, cut or soften it.
2. **Restraint earns the romance.** Taste and editorial calm make the sentiment land harder than maximalism would. When in doubt, quieter.
3. **A story you scroll, not a page you skim.** The sections are narrative beats (meeting, moments, letter, forever); pacing, reveals, and transitions should feel composed, like turning pages.
4. **Editorial and timeless.** Serif-led typography and considered spacing so it ages like a keepsake, not like a trend. Avoid anything that will look dated next year.
5. **Delight that respects the viewer.** Interaction and surprise are welcome (the opening letter, the song, the petals), but never at the cost of readable contrast, reduced-motion needs, or keyboard/screen-reader access.

## Accessibility & Inclusion

Target WCAG 2.1 AA in spirit.

- **Reduced motion:** honor `prefers-reduced-motion` across all animations (already wired via GSAP `matchMedia`); the page must remain complete and legible with motion off.
- **Readable contrast:** text over photos, video, and tinted backgrounds must stay legible; keep legibility tints on media and watch primary/secondary on the chosen background.
- **Keyboard & screen reader:** visible focus states, real labels/`aria` on interactive controls (letter, music toggle, lightbox), and meaningful `alt` text on gallery media.
- Audio never autoplays with sound without a user gesture; the song is mutable at all times.
