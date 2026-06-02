---
name: Anniversary
description: A handwritten keepsake that scrolls — an editorial, intimate anniversary page.
colors:
  deep-rose: "#d6336c"
  blush-white: "#fff5f7"
  ash-mauve: "#8a5a6d"
  paper-white: "#fffafc"
  ink: "#262626"
  line: "#e5e5e5"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.75rem, 9vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 1.04
  numeral:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(3.5rem, 15vw, 9rem)"
    fontWeight: 600
    lineHeight: 1
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(1.875rem, 4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.3em"
rounded:
  sm: "0.25rem"
  xl: "0.75rem"
  "2xl": "1rem"
  "3xl": "1.5rem"
  full: "9999px"
spacing:
  inset: "1.5rem"
  section: "5rem"
  gap: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.deep-rose}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.full}"
    padding: "0.625rem 1.5rem"
  input-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "0.625rem 0.75rem"
  card-letter:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ash-mauve}"
    rounded: "{rounded.3xl}"
    padding: "2.5rem"
  polaroid:
    backgroundColor: "#ffffff"
    textColor: "{colors.ash-mauve}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 0.75rem 3rem"
---

# Design System: Anniversary

## 1. Overview

**Creative North Star: "The Handwritten Keepsake"**

This is an editorial love letter that happens to scroll. Every choice should feel like it was set by one hand for one person, then kept: serif headlines like a magazine masthead, generous quiet space, soft blush light, and a single warm rose that carries the romance. It is read on a phone in a quiet moment, so it leans intimate and unhurried, not performative. When it reaches for the cinematic (the parallax photo, the petals, the opening envelope), grandeur is in service of closeness, never a flex.

The system is **committed** in color strategy: one saturated rose does the emotional work over a near-white blush field, with mauve as the calm reading voice. Depth is atmospheric, conveyed by diffuse low shadows, hairline rings, and `color-mix` tints rather than heavy elevation. Motion is choreographed but eased and reduced-motion-safe, so the page reads as a sequence of turned pages.

It explicitly rejects what cheapens sentiment: emoji-heart confetti and Canva-valentine stickers, comic or novelty script fonts, cold dashboard/SaaS chrome on the public page, neon or oversaturated candy-pink, and the interchangeable generic-wedding-template look. Restraint earns the romance.

**Key Characteristics:**
- One rose accent over blush near-white; mauve for reading.
- Fraunces serif for feeling, Geist sans for function.
- Soft, ambient depth: diffuse shadows + hairline rings, never hard.
- Choreographed but quiet motion; honors `prefers-reduced-motion`.
- Theme colors are per-page editable, but these defaults are the brand.

## 2. Colors

A warm, near-white blush field carrying a single deep rose, with a muted mauve as the reading voice.

### Primary
- **Deep Rose** (#d6336c): The one accent. Headlines, the progress bar, the music pill, the wax seal, selection highlight, buttons, focus rings, hairline section borders. Used as `color-mix(in oklch, var(--primary) …%, …)` for tints and liners. Its job is romance; spend it deliberately.

### Neutral
- **Blush White** (#fff5f7): The page background. A warm near-white, never pure `#fff`. Tints text highlights and media legibility overlays.
- **Ash Mauve** (#8a5a6d): Default body and secondary text. Soft, dusty, reads as warmth at rest rather than gray.
- **Paper White** (#fffafc): Letter card and field surfaces. Blush mixed toward white (`color-mix(in oklch, var(--bg) 55%, white)`); the "paper" the words sit on.
- **Ink** (#262626): Admin/builder text only (neutral-800). Never on the public page.
- **Line** (#e5e5e5): Admin field borders and dividers (neutral-200). Never a colored stripe.

### Named Rules
**The One Rose Rule.** A single accent (Deep Rose) carries the entire romance. Do not introduce a second competing accent on the public page; everything not rose is blush, mauve, or paper. The rose's restraint is what makes it feel like a heartbeat.

**The Theme Is Hers Rule.** Background, primary, secondary, scrollbar/progress, and selection colors are editable per page (stored in the `theme` JSONB) and injected to `:root` at render. These hex defaults are the brand starting point, not a cage; any override must still pass the readable-contrast bar.

## 3. Typography

**Display Font:** Fraunces (with Georgia, serif)
**Body Font:** Geist (with system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (where mono is needed)

**Character:** Fraunces is the voice of feeling: an optical-size serif with old-style warmth that reads like a printed keepsake. Geist is the quiet, modern hand that keeps everything else legible and out of the way. The pairing is editorial, not decorative.

### Hierarchy
- **Display** (600, clamp(2.75rem, 9vw, 6.5rem), 1.04): Hero title only. Set as masked, word-by-word reveals; needs descender room (no clipping).
- **Numeral** (600, clamp(3.5rem, 15vw, 9rem), 1): The days-together counter. Tabular figures, counts up on scroll.
- **Headline** (600, clamp(1.875rem, 4vw, 2.25rem), 1.15): Section titles ("Our story", "A letter", "Reasons I love you") and the finale line.
- **Title** (600, 1.5rem, 1.2): The letter's salutation, milestone titles.
- **Body** (400, 1.05rem, 1.85): Letter and section prose. Loose leading for a read-aloud cadence; cap measure at 65–75ch.
- **Label** (500, 0.75rem, uppercase, 0.3em tracking): Kickers above headings ("For you, always", "In my own words").

### Named Rules
**The Serif-Speaks Rule.** Fraunces appears only on emotional or headline moments (hero, section titles, letter, finale, counter, signature). Geist carries everything functional. A serif body paragraph or a sans hero is forbidden.

**The Kicker Rule.** Every section opens with an uppercase Geist label at 0.3em tracking in mauve, then the Fraunces headline beneath it. It is the system's punctuation between beats.

## 4. Elevation

Soft and ambient. Surfaces are nearly flat; depth comes from diffuse, low-opacity shadows paired with hairline rings (`ring-1` at ~5% black) and from `color-mix` tonal tints, not from heavy drop shadows. The aurora and petals supply atmospheric depth behind content. Interactive objects (polaroids, the envelope) sit flat at rest and lift only on hover/focus.

### Shadow Vocabulary
- **Ambient card** (`box-shadow: 0 20px 40px -24px rgba(0,0,0,.12)` + `ring-1 ring-black/5`): Letter card, panels.
- **Lift on hover** (`shadow-xl` / `shadow-2xl` growing from rest): Polaroids and the envelope on hover, paired with a small `translateY`/`scale`.
- **Accent glow** (`shadow-lg shadow-primary/20`): The music pill and the closed envelope, a soft rose halo.

### Named Rules
**The No-Hard-Shadow Rule.** Shadows are diffuse, low-opacity, and large-radius. If an edge reads as a crisp dark line or a 2014 drop shadow, it is wrong. Prefer a hairline ring plus a soft ambient shadow.

**The Lift-On-Touch Rule.** Photo and letter surfaces are flat at rest. Elevation is a response to interaction (hover, focus), never a permanent decoration.

## 5. Components

### Buttons
- **Shape:** Pill (`9999px`) for actions; the builder uses `0.75rem` (xl) for form-bound buttons.
- **Primary:** Deep Rose fill, paper-white text, padding `0.625rem 1.5rem`.
- **Hover / Focus:** Gentle `scale(1.05)` and slight brightness drop on `expo`-eased transition; visible `focus-visible` ring in Deep Rose. No bounce.

### Inputs / Fields (builder)
- **Style:** Paper-white background, Line (#e5e5e5) hairline border, `0.75rem` radius, Ink text.
- **Focus:** Border shifts to Deep Rose. No glow, no heavy ring.

### Cards / Containers
- **Letter card:** Paper-white, `1.5rem` (3xl) radius, hairline Deep Rose border at ~10%, ambient shadow, a 6px Deep Rose top accent.
- **Reason card:** `1rem` (2xl) radius, background `color-mix(in oklch, primary 4%, transparent)`, hairline rose border. Tonal, not shadowed.
- **Polaroid:** White, `0.25rem` (sm) radius, bottom-weighted padding (`0.75rem 0.75rem 3rem`) for the caption, cursive caption in mauve, idle tilt that straightens on hover.

### Navigation
- No public chrome. The only persistent control is the floating **music pill** (bottom-right, Deep Rose, mute/unmute with an animated equalizer). The builder uses a sticky left rail on desktop that stacks above the preview on mobile/tablet.

### Signature Components
- **The Envelope Letter:** A sealed paper envelope with a striped liner, postage stamp, and a radial wax seal (heart). Idle breathing on the seal; on hover the flap peeks and the envelope lifts; on click a 3D timeline pops the seal, swings the flap (`rotateX`), and the letter unfolds with lines fading in one by one. The keepsake made literal.
- **Aurora + Petals backdrop:** A slow `color-mix`-built aurora driven by theme colors, soft drifting bokeh in the hero, and falling petals in the finale. Atmosphere, never literal hearts.

## 6. Do's and Don'ts

### Do:
- **Do** keep one accent: Deep Rose (#d6336c) carries the romance over blush near-white and mauve text (The One Rose Rule).
- **Do** use Fraunces for headline/emotional type and Geist for everything functional (The Serif-Speaks Rule).
- **Do** build depth from diffuse low shadows, hairline rings, and `color-mix(in oklch, …)` tints; lift surfaces only on interaction.
- **Do** keep text legible over photos and video with the blush legibility tints, and honor `prefers-reduced-motion` on every animation.
- **Do** tint every neutral toward the blush/rose hue; reach for OKLCH `color-mix` rather than flat grays on the public page.

### Don't:
- **Don't** use cheesy clichés: no emoji-heart confetti as the motif, no comic or novelty script fonts, no Canva-valentine sticker energy.
- **Don't** introduce corporate / SaaS chrome on the public page: no dashboard panels, no hero-metric template, nothing cold or transactional.
- **Don't** go loud & garish: no neon, no oversaturated candy-pink, nothing busy or overstimulating. The romance is quiet.
- **Don't** let it become a generic wedding template; it must feel made by one person for one person.
- **Don't** use pure `#000` or `#fff` on the public page, gradient-clip text, decorative glassmorphism, hard 2014-style drop shadows, or colored side-stripe borders.
