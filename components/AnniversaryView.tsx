import { Hero } from "@/components/Hero";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { Counter } from "@/components/sections/Counter";
import { Timeline } from "@/components/sections/Timeline";
import { Reasons } from "@/components/sections/Reasons";
import { Letter } from "@/components/sections/Letter";
import { Parallax } from "@/components/sections/Parallax";
import { Finale } from "@/components/sections/Finale";
import { Reveal } from "@/components/sections/Reveal";
import { MusicPlayer } from "@/components/MusicPlayer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { themeToCssText } from "@/lib/theme";
import type { PageWithMedia } from "@/lib/pages";

/**
 * Server-rendered public page. Theme applied as inline CSS variables on the
 * wrapper (no flash). Sections render only when their content exists.
 */
export function AnniversaryView({ page, media }: PageWithMedia) {
  const items: GalleryItem[] = media.map((m) => ({
    id: m.id,
    url: m.url,
    media_type: m.media_type,
    caption: m.caption,
  }));

  const c = page.content;

  return (
    <main className="flex-1 bg-background">
      {/* Theme the whole document (incl. scrollbar + selection), no flash. */}
      <style dangerouslySetInnerHTML={{ __html: `:root{${themeToCssText(page.theme)}}` }} />
      <ScrollProgress />
      <Hero
        title={page.hero_title}
        message={page.hero_message}
        videoUrl={page.theme.videoUrl}
      />

      {c.counter?.sinceDate && (
        <Counter sinceDate={c.counter.sinceDate} label={c.counter.label} />
      )}

      {c.story && c.story.length > 0 && <Timeline items={c.story} />}

      <section className="mx-auto max-w-6xl px-6 pb-28 pt-16">
        <Reveal className="mb-12 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-secondary/70">
            Our chapters
          </span>
          <h2 className="mt-2 font-serif text-3xl text-primary sm:text-4xl">
            Moments worth keeping
          </h2>
        </Reveal>
        {items.length > 0 ? (
          <Gallery items={items} />
        ) : (
          <p className="text-center text-secondary">No memories added yet.</p>
        )}
      </section>

      {c.parallax?.imageUrl && (
        <Parallax imageUrl={c.parallax.imageUrl} caption={c.parallax.caption} />
      )}

      {c.reasons && c.reasons.length > 0 && <Reasons reasons={c.reasons} />}

      {c.letter?.body && (
        <Letter
          title={c.letter.title}
          body={c.letter.body}
          signature={c.letter.signature}
        />
      )}

      {c.finale ? (
        <Finale message={c.finale.message} date={c.finale.date} />
      ) : (
        <footer className="pb-28 pt-6 text-center text-xs text-secondary/60">
          Made with love.
        </footer>
      )}

      {c.music?.url && <MusicPlayer url={c.music.url} title={c.music.title} />}
    </main>
  );
}
