"use client";

import { useState } from "react";
import {
  addExternalMedia,
  uploadMedia,
  type MediaItem,
} from "@/lib/media";

/**
 * Admin media adder. Persists to Supabase (Storage upload or external URL) and
 * returns the saved row via onAdd.
 */
export function MediaInput({
  pageId,
  onAdd,
}: {
  pageId: string;
  onAdd: (item: MediaItem) => void;
}) {
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(fn: () => Promise<MediaItem>) {
    setBusy(true);
    setError(null);
    try {
      onAdd(await fn());
      setUrl("");
      setCaption("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    void run(() => uploadMedia(pageId, file, caption || undefined)).finally(
      () => (e.target.value = ""),
    );
  }

  return (
    <div className="rounded-2xl bg-white/70 p-5 shadow-lg ring-1 ring-black/5">
      <input
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder="Caption (optional)"
        className="mb-3 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 outline-none focus:border-primary"
      />

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste an image/video URL or Google Drive link"
          className="flex-1 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 outline-none focus:border-primary"
        />
        <button
          onClick={() =>
            url.trim() && void run(() => addExternalMedia(pageId, url, { caption }))
          }
          disabled={busy}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          Add link
        </button>
      </div>

      <label className="mt-3 flex cursor-pointer items-center justify-center rounded-lg border border-dashed border-primary/50 px-3 py-3 text-sm text-secondary hover:bg-primary/5">
        {busy ? "Working…" : "📷 Upload a photo or video"}
        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFile}
          disabled={busy}
          className="hidden"
        />
      </label>

      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  );
}
