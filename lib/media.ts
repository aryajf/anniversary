import { createClient } from "@/lib/supabase/client";

export type MediaType = "image" | "video";
export type MediaSource = "upload" | "external";

export type MediaItem = {
  id: string;
  page_id: string;
  media_type: MediaType;
  source: MediaSource;
  url: string;
  storage_path: string | null;
  caption: string | null;
  position: number;
  created_at: string;
};

const BUCKET = "media";

/**
 * Turn common "share" links into something an <img>/<video> tag can load.
 * Currently handles Google Drive file links; other URLs are returned as-is.
 */
export function normalizeExternalUrl(raw: string): string {
  const url = raw.trim();

  // https://drive.google.com/file/d/<id>/view?...  ->  direct view URL
  const driveFile = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveFile) {
    return `https://drive.google.com/uc?export=view&id=${driveFile[1]}`;
  }
  // https://drive.google.com/open?id=<id>
  const driveOpen = url.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (driveOpen) {
    return `https://drive.google.com/uc?export=view&id=${driveOpen[1]}`;
  }
  return url;
}

/** Best-effort guess of whether a URL points at a video or an image. */
export function inferMediaType(url: string, mime?: string): MediaType {
  if (mime?.startsWith("video/")) return "video";
  if (mime?.startsWith("image/")) return "image";
  return /\.(mp4|webm|mov|m4v|ogg)(\?|$)/i.test(url) ? "video" : "image";
}

/**
 * Upload a File to Supabase Storage and record it on the page.
 * Requires an authenticated session (see storage RLS in supabase/schema.sql).
 */
/** Upload a file to Storage and return its public URL + path (no DB row). */
export async function uploadFile(
  pageId: string,
  file: File,
  prefix = "",
): Promise<{ publicUrl: string; path: string }> {
  const supabase = createClient();
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${pageId}/${prefix}${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return { publicUrl, path };
}

export async function uploadMedia(
  pageId: string,
  file: File,
  caption?: string,
): Promise<MediaItem> {
  const { publicUrl, path } = await uploadFile(pageId, file);

  return insertMediaRow({
    page_id: pageId,
    media_type: inferMediaType(file.name, file.type),
    source: "upload",
    url: publicUrl,
    storage_path: path,
    caption: caption ?? null,
  });
}

/** Save an external URL (Google Drive, direct image/video link, ...). */
export async function addExternalMedia(
  pageId: string,
  rawUrl: string,
  opts: { caption?: string; mediaType?: MediaType } = {},
): Promise<MediaItem> {
  const url = normalizeExternalUrl(rawUrl);
  return insertMediaRow({
    page_id: pageId,
    media_type: opts.mediaType ?? inferMediaType(url),
    source: "external",
    url,
    storage_path: null,
    caption: opts.caption ?? null,
  });
}

/** Delete a media item (and its Storage object when it was an upload). */
export async function deleteMedia(item: MediaItem): Promise<void> {
  const supabase = createClient();
  if (item.source === "upload" && item.storage_path) {
    await supabase.storage.from(BUCKET).remove([item.storage_path]);
  }
  const { error } = await supabase
    .from("media_items")
    .delete()
    .eq("id", item.id);
  if (error) throw error;
}

/** Load a page's media in display order. */
export async function loadPageMedia(pageId: string): Promise<MediaItem[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("media_items")
    .select("*")
    .eq("page_id", pageId)
    .order("position", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

async function insertMediaRow(
  row: Omit<MediaItem, "id" | "position" | "created_at">,
): Promise<MediaItem> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("media_items")
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  return data as MediaItem;
}
