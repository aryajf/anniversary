import { createClient as createBrowserClient } from "@/lib/supabase/client";
import { DEFAULT_THEME, type Theme } from "@/lib/theme";
import type { MediaItem } from "@/lib/media";

/** The single page this app edits/serves by default. */
export const DEFAULT_SLUG = "home";

/* ---- Editable section content (stored in pages.content jsonb) ------------- */

export type StoryItem = { date: string; title: string; text: string };

export type PageContent = {
  /** Background song. url may be a Storage public URL or an external mp3 link. */
  music?: { url?: string; title?: string };
  /** "Days together" counter. */
  counter?: { sinceDate?: string; label?: string };
  /** "Our story" timeline milestones. */
  story?: StoryItem[];
  /** "Reasons I love you" list. */
  reasons?: string[];
  /** A love letter block. */
  letter?: { title?: string; body?: string; signature?: string };
  /** Full-bleed parallax photo break. */
  parallax?: { imageUrl?: string; caption?: string };
  /** Closing section with a final message + date (falling petals). */
  finale?: { message?: string; date?: string };
};

export const EMPTY_CONTENT: PageContent = {};

export type Page = {
  id: string;
  owner_id: string | null;
  slug: string;
  title: string;
  theme: Theme;
  hero_title: string;
  hero_message: string;
  content: PageContent;
};

export type PageWithMedia = { page: Page; media: MediaItem[] };

/** Normalize a raw DB row (content may be missing pre-migration, or null). */
export function normalizePage(row: Record<string, unknown>): Page {
  return {
    ...(row as Page),
    content: (row.content as PageContent | null) ?? EMPTY_CONTENT,
  };
}

/* -------------------------------------------------------------------------- */
/* Admin reads/writes (Client Components, authenticated)                      */
/* -------------------------------------------------------------------------- */

/**
 * Get the signed-in user's page, creating a default one (the DEFAULT_SLUG
 * "home" page) the first time the admin opens the builder.
 */
export async function getOrCreateMyPage(): Promise<PageWithMedia> {
  const supabase = createBrowserClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data: existing } = await supabase
    .from("pages")
    .select("*")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  let row = existing as Record<string, unknown> | null;

  if (!row) {
    const { data: created, error } = await supabase
      .from("pages")
      .insert({
        owner_id: user.id,
        slug: DEFAULT_SLUG,
        title: "Our Anniversary",
        theme: DEFAULT_THEME,
        hero_title: "Happy Anniversary",
        hero_message: "Every moment with you is my favorite.",
      })
      .select()
      .single();
    if (error) throw error;
    row = created as Record<string, unknown>;
  }

  const page = normalizePage(row);

  const { data: media } = await supabase
    .from("media_items")
    .select("*")
    .eq("page_id", page.id)
    .order("position", { ascending: true });

  return { page, media: (media ?? []) as MediaItem[] };
}

/** Persist edits for a page. */
export async function savePage(
  pageId: string,
  patch: Partial<
    Pick<Page, "title" | "theme" | "hero_title" | "hero_message" | "content">
  >,
): Promise<void> {
  const supabase = createBrowserClient();
  const { error } = await supabase.from("pages").update(patch).eq("id", pageId);
  if (error) throw error;
}
