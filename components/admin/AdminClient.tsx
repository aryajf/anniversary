"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { getOrCreateMyPage, savePage, type Page, type PageContent } from "@/lib/pages";
import { deleteMedia, uploadFile, type MediaItem } from "@/lib/media";
import { THEME_PRESETS, themeToCssVars, type Theme } from "@/lib/theme";
import { Hero } from "@/components/Hero";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { MediaInput } from "@/components/MediaInput";
import { SectionEditors } from "@/components/admin/SectionEditors";
import { Counter } from "@/components/sections/Counter";
import { Timeline } from "@/components/sections/Timeline";
import { Reasons } from "@/components/sections/Reasons";
import { Letter } from "@/components/sections/Letter";
import { Parallax } from "@/components/sections/Parallax";
import { Finale } from "@/components/sections/Finale";
import { MusicPlayer } from "@/components/MusicPlayer";

const COLOR_FIELDS: { key: keyof Theme; label: string; fallback?: keyof Theme }[] = [
  { key: "background", label: "Background" },
  { key: "primary", label: "Primary text" },
  { key: "secondary", label: "Secondary text" },
  { key: "scrollbar", label: "Progress bar", fallback: "primary" },
  { key: "selectionBg", label: "Selection background", fallback: "primary" },
  { key: "selectionText", label: "Selection text", fallback: "background" },
];

export function AdminClient() {
  const router = useRouter();
  const [page, setPage] = useState<Page | null>(null);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [bgBusy, setBgBusy] = useState(false);

  useEffect(() => {
    getOrCreateMyPage()
      .then(({ page, media }) => {
        setPage(page);
        setMedia(media);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"));
  }, []);

  function patchPage(patch: Partial<Page>) {
    setPage((p) => (p ? { ...p, ...patch } : p));
  }
  function setTheme(patch: Partial<Theme>) {
    setPage((p) => (p ? { ...p, theme: { ...p.theme, ...patch } } : p));
  }
  function setContent(content: PageContent) {
    setPage((p) => (p ? { ...p, content } : p));
  }

  async function handleSave() {
    if (!page) return;
    setSaving(true);
    setStatus(null);
    setError(null);
    try {
      await savePage(page.id, {
        title: page.title,
        theme: page.theme,
        hero_title: page.hero_title,
        hero_message: page.hero_message,
        content: page.content,
      });
      setStatus("Saved ✓");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleBgVideo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !page) return;
    setBgBusy(true);
    setError(null);
    try {
      const { publicUrl } = await uploadFile(page.id, file, "bg-");
      setTheme({ videoUrl: publicUrl });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBgBusy(false);
      e.target.value = "";
    }
  }

  async function handleDelete(item: MediaItem) {
    try {
      await deleteMedia(item);
      setMedia((m) => m.filter((x) => x.id !== item.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  }

  async function signOut() {
    await createClient().auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (error && !page)
    return <p className="p-8 text-center text-red-500">{error}</p>;
  if (!page) return <p className="p-8 text-center text-secondary">Loading…</p>;

  const galleryItems: GalleryItem[] = media.map((m) => ({
    id: m.id,
    url: m.url,
    media_type: m.media_type,
    caption: m.caption,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] lg:items-start">
      {/* ---- Controls (sticky on desktop; the document scrolls so GSAP
              ScrollTrigger in the preview works off the window) ---- */}
      <aside className="space-y-6 border-r border-neutral-200 bg-neutral-50 p-6 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-neutral-800">Builder</h1>
          <div className="flex gap-2 text-sm">
            <Link href="/" className="text-neutral-500 hover:underline">
              View
            </Link>
            <button onClick={signOut} className="text-neutral-500 hover:underline">
              Sign out
            </button>
          </div>
        </div>

        {/* Theme */}
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Theme
          </h2>
          {COLOR_FIELDS.map(({ key, label, fallback }) => (
            <label
              key={key}
              className="mb-2 flex items-center justify-between gap-3 text-sm text-neutral-700"
            >
              {label}
              <input
                type="color"
                value={
                  (page.theme[key] as string | undefined) ??
                  (fallback ? (page.theme[fallback] as string) : "#000000")
                }
                onChange={(e) => setTheme({ [key]: e.target.value })}
                className="h-8 w-12 cursor-pointer rounded border border-neutral-300 bg-transparent"
              />
            </label>
          ))}
          <div className="mt-2 flex flex-wrap gap-2">
            {Object.entries(THEME_PRESETS).map(([name, preset]) => (
              <button
                key={name}
                onClick={() => patchPage({ theme: preset })}
                style={{ background: preset.background, color: preset.primary }}
                className="rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-black/10"
              >
                {name}
              </button>
            ))}
          </div>
        </section>

        {/* Background video */}
        <section className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Background video
          </h2>
          <input
            value={page.theme.videoUrl ?? ""}
            onChange={(e) => setTheme({ videoUrl: e.target.value || undefined })}
            placeholder="Paste a video URL (mp4/webm)"
            className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-800 outline-none focus:border-primary"
          />
          <div className="flex items-center gap-2">
            <label className="flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-dashed border-primary/50 px-3 py-2 text-xs text-secondary hover:bg-primary/5">
              {bgBusy ? "Uploading…" : "Upload video"}
              <input
                type="file"
                accept="video/*"
                onChange={handleBgVideo}
                disabled={bgBusy}
                className="hidden"
              />
            </label>
            {page.theme.videoUrl && (
              <button
                onClick={() => setTheme({ videoUrl: undefined })}
                className="rounded-lg bg-neutral-100 px-3 py-2 text-xs text-neutral-600 hover:bg-neutral-200"
              >
                Remove
              </button>
            )}
          </div>
          <p className="text-[0.7rem] text-neutral-400">
            Leave empty for the animated aurora background.
          </p>
        </section>

        {/* Text */}
        <section className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Text
          </h2>
          <input
            value={page.hero_title}
            onChange={(e) => patchPage({ hero_title: e.target.value })}
            placeholder="Hero title"
            className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-800 outline-none focus:border-primary"
          />
          <textarea
            value={page.hero_message}
            onChange={(e) => patchPage({ hero_message: e.target.value })}
            placeholder="Hero message"
            rows={3}
            className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-800 outline-none focus:border-primary"
          />
        </section>

        {/* Media */}
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Photos &amp; videos
          </h2>
          <MediaInput
            pageId={page.id}
            onAdd={(item) => setMedia((m) => [...m, item])}
          />
          <div className="grid grid-cols-3 gap-2">
            {media.map((m) => (
              <div key={m.id} className="group relative aspect-square">
                {m.media_type === "video" ? (
                  <video src={m.url} className="h-full w-full rounded object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.url}
                    alt={m.caption ?? ""}
                    className="h-full w-full rounded object-cover"
                  />
                )}
                <button
                  onClick={() => handleDelete(m)}
                  className="absolute right-1 top-1 hidden h-6 w-6 items-center justify-center rounded-full bg-black/60 text-xs text-white group-hover:flex"
                  aria-label="Delete"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </section>

        <SectionEditors
          pageId={page.id}
          content={page.content}
          onChange={setContent}
        />

        <div className="sticky bottom-0 bg-neutral-50 pt-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white disabled:opacity-50"
            style={{ background: page.theme.primary }}
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
          {status && <p className="mt-2 text-center text-xs text-green-600">{status}</p>}
          {error && <p className="mt-2 text-center text-xs text-red-500">{error}</p>}
        </div>
      </aside>

      {/* ---- Live preview ---- */}
      <div
        className="min-h-dvh bg-background"
        style={themeToCssVars(page.theme) as CSSProperties}
      >
        <Hero
          title={page.hero_title}
          message={page.hero_message}
          videoUrl={page.theme.videoUrl}
        />
        {page.content.counter?.sinceDate && (
          <Counter
            sinceDate={page.content.counter.sinceDate}
            label={page.content.counter.label}
          />
        )}
        {page.content.story && page.content.story.length > 0 && (
          <Timeline items={page.content.story} />
        )}
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-10">
          {galleryItems.length > 0 ? (
            <Gallery items={galleryItems} />
          ) : (
            <p className="text-center text-secondary">Add some memories →</p>
          )}
        </div>
        {page.content.parallax?.imageUrl && (
          <Parallax
            imageUrl={page.content.parallax.imageUrl}
            caption={page.content.parallax.caption}
          />
        )}
        {page.content.reasons && page.content.reasons.length > 0 && (
          <Reasons reasons={page.content.reasons} />
        )}
        {page.content.letter?.body && (
          <Letter
            title={page.content.letter.title}
            body={page.content.letter.body}
            signature={page.content.letter.signature}
          />
        )}
        {page.content.finale && (
          <Finale
            message={page.content.finale.message}
            date={page.content.finale.date}
          />
        )}
        {page.content.music?.url && (
          <MusicPlayer
            url={page.content.music.url}
            title={page.content.music.title}
          />
        )}
      </div>
    </div>
  );
}
