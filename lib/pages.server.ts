import { createClient } from "@/lib/supabase/server";
import type { MediaItem } from "@/lib/media";
import { normalizePage, type PageWithMedia } from "@/lib/pages";

/** Load a page + its media by slug (Server Components only). */
export async function getPageBySlug(
  slug: string,
): Promise<PageWithMedia | null> {
  const supabase = await createClient();

  const { data: page } = await supabase
    .from("pages")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (!page) return null;

  const { data: media } = await supabase
    .from("media_items")
    .select("*")
    .eq("page_id", page.id)
    .order("position", { ascending: true });

  return { page: normalizePage(page), media: (media ?? []) as MediaItem[] };
}
