"use client";

import { useState } from "react";
import { uploadFile } from "@/lib/media";
import type { PageContent, StoryItem } from "@/lib/pages";

const input =
  "w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-800 outline-none focus:border-primary";
const heading =
  "text-xs font-semibold uppercase tracking-wide text-neutral-400";

/** Editors for every content-driven section + the background song. */
export function SectionEditors({
  pageId,
  content,
  onChange,
}: {
  pageId: string;
  content: PageContent;
  onChange: (next: PageContent) => void;
}) {
  const [songBusy, setSongBusy] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const story = content.story ?? [];
  const reasons = content.reasons ?? [];

  async function uploadSong(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSongBusy(true);
    try {
      const { publicUrl } = await uploadFile(pageId, file, "song-");
      onChange({ ...content, music: { ...content.music, url: publicUrl } });
    } finally {
      setSongBusy(false);
      e.target.value = "";
    }
  }

  async function uploadParallax(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoBusy(true);
    try {
      const { publicUrl } = await uploadFile(pageId, file, "parallax-");
      onChange({ ...content, parallax: { ...content.parallax, imageUrl: publicUrl } });
    } finally {
      setPhotoBusy(false);
      e.target.value = "";
    }
  }

  return (
    <>
      {/* Background song */}
      <section className="space-y-2">
        <h2 className={heading}>Background song</h2>
        <input
          className={input}
          placeholder="Song title (e.g. Our song)"
          value={content.music?.title ?? ""}
          onChange={(e) =>
            onChange({ ...content, music: { ...content.music, title: e.target.value } })
          }
        />
        <input
          className={input}
          placeholder="Paste an mp3 URL"
          value={content.music?.url ?? ""}
          onChange={(e) =>
            onChange({
              ...content,
              music: { ...content.music, url: e.target.value || undefined },
            })
          }
        />
        <div className="flex items-center gap-2">
          <label className="flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-dashed border-primary/50 px-3 py-2 text-xs text-secondary hover:bg-primary/5">
            {songBusy ? "Uploading…" : "🎵 Upload mp3"}
            <input
              type="file"
              accept="audio/*"
              onChange={uploadSong}
              disabled={songBusy}
              className="hidden"
            />
          </label>
          {content.music?.url && (
            <button
              onClick={() => onChange({ ...content, music: { ...content.music, url: undefined } })}
              className="rounded-lg bg-neutral-100 px-3 py-2 text-xs text-neutral-600 hover:bg-neutral-200"
            >
              Remove
            </button>
          )}
        </div>
      </section>

      {/* Counter */}
      <section className="space-y-2">
        <h2 className={heading}>Days-together counter</h2>
        <input
          type="date"
          className={input}
          value={content.counter?.sinceDate ?? ""}
          onChange={(e) =>
            onChange({
              ...content,
              counter: { ...content.counter, sinceDate: e.target.value || undefined },
            })
          }
        />
        <input
          className={input}
          placeholder="Label (e.g. Days together)"
          value={content.counter?.label ?? ""}
          onChange={(e) =>
            onChange({ ...content, counter: { ...content.counter, label: e.target.value } })
          }
        />
      </section>

      {/* Parallax photo */}
      <section className="space-y-2">
        <h2 className={heading}>Parallax photo</h2>
        <input
          className={input}
          placeholder="Photo URL"
          value={content.parallax?.imageUrl ?? ""}
          onChange={(e) =>
            onChange({
              ...content,
              parallax: { ...content.parallax, imageUrl: e.target.value || undefined },
            })
          }
        />
        <input
          className={input}
          placeholder="Caption / quote (optional)"
          value={content.parallax?.caption ?? ""}
          onChange={(e) =>
            onChange({ ...content, parallax: { ...content.parallax, caption: e.target.value } })
          }
        />
        <div className="flex items-center gap-2">
          <label className="flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-dashed border-primary/50 px-3 py-2 text-xs text-secondary hover:bg-primary/5">
            {photoBusy ? "Uploading…" : "🖼️ Upload photo"}
            <input
              type="file"
              accept="image/*"
              onChange={uploadParallax}
              disabled={photoBusy}
              className="hidden"
            />
          </label>
          {content.parallax?.imageUrl && (
            <button
              onClick={() =>
                onChange({ ...content, parallax: { ...content.parallax, imageUrl: undefined } })
              }
              className="rounded-lg bg-neutral-100 px-3 py-2 text-xs text-neutral-600 hover:bg-neutral-200"
            >
              Remove
            </button>
          )}
        </div>
      </section>

      {/* Story / timeline */}
      <section className="space-y-3">
        <h2 className={heading}>Our story (timeline)</h2>
        {story.map((it, i) => (
          <div key={i} className="space-y-2 rounded-xl bg-neutral-100/70 p-3">
            <div className="flex gap-2">
              <input
                className={input}
                placeholder="Date (e.g. May 2023)"
                value={it.date}
                onChange={(e) => updateAt(story, i, { date: e.target.value }, (s) => onChange({ ...content, story: s }))}
              />
              <button
                onClick={() => onChange({ ...content, story: story.filter((_, j) => j !== i) })}
                className="rounded-lg bg-white px-2 text-xs text-red-500 ring-1 ring-black/5"
                aria-label="Remove milestone"
              >
                ✕
              </button>
            </div>
            <input
              className={input}
              placeholder="Title"
              value={it.title}
              onChange={(e) => updateAt(story, i, { title: e.target.value }, (s) => onChange({ ...content, story: s }))}
            />
            <textarea
              className={input}
              placeholder="What happened"
              rows={2}
              value={it.text}
              onChange={(e) => updateAt(story, i, { text: e.target.value }, (s) => onChange({ ...content, story: s }))}
            />
          </div>
        ))}
        <button
          onClick={() =>
            onChange({ ...content, story: [...story, { date: "", title: "", text: "" }] })
          }
          className="w-full rounded-lg border border-dashed border-primary/40 py-2 text-xs text-primary hover:bg-primary/5"
        >
          + Add milestone
        </button>
      </section>

      {/* Reasons */}
      <section className="space-y-2">
        <h2 className={heading}>Reasons I love you</h2>
        {reasons.map((r, i) => (
          <div key={i} className="flex gap-2">
            <input
              className={input}
              placeholder={`Reason ${i + 1}`}
              value={r}
              onChange={(e) => {
                const next = [...reasons];
                next[i] = e.target.value;
                onChange({ ...content, reasons: next });
              }}
            />
            <button
              onClick={() => onChange({ ...content, reasons: reasons.filter((_, j) => j !== i) })}
              className="rounded-lg bg-neutral-100 px-2 text-xs text-red-500"
              aria-label="Remove reason"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          onClick={() => onChange({ ...content, reasons: [...reasons, ""] })}
          className="w-full rounded-lg border border-dashed border-primary/40 py-2 text-xs text-primary hover:bg-primary/5"
        >
          + Add reason
        </button>
      </section>

      {/* Letter */}
      <section className="space-y-2">
        <h2 className={heading}>Love letter</h2>
        <input
          className={input}
          placeholder="Letter title (e.g. To my love)"
          value={content.letter?.title ?? ""}
          onChange={(e) =>
            onChange({ ...content, letter: { ...content.letter, title: e.target.value } })
          }
        />
        <textarea
          className={input}
          placeholder="Write your letter…"
          rows={5}
          value={content.letter?.body ?? ""}
          onChange={(e) =>
            onChange({ ...content, letter: { ...content.letter, body: e.target.value } })
          }
        />
        <input
          className={input}
          placeholder="Signature (e.g. Yours, Arya)"
          value={content.letter?.signature ?? ""}
          onChange={(e) =>
            onChange({ ...content, letter: { ...content.letter, signature: e.target.value } })
          }
        />
      </section>

      {/* Finale */}
      <section className="space-y-2">
        <h2 className={heading}>Finale (closing)</h2>
        <input
          className={input}
          placeholder="Closing line (e.g. Here's to forever)"
          value={content.finale?.message ?? ""}
          onChange={(e) =>
            onChange({ ...content, finale: { ...content.finale, message: e.target.value } })
          }
        />
        <input
          className={input}
          placeholder="Date / note (optional)"
          value={content.finale?.date ?? ""}
          onChange={(e) =>
            onChange({ ...content, finale: { ...content.finale, date: e.target.value } })
          }
        />
        {content.finale && (
          <button
            onClick={() => onChange({ ...content, finale: undefined })}
            className="text-xs text-neutral-500 hover:underline"
          >
            Remove finale
          </button>
        )}
      </section>
    </>
  );
}

function updateAt(
  arr: StoryItem[],
  i: number,
  patch: Partial<StoryItem>,
  commit: (next: StoryItem[]) => void,
) {
  const next = [...arr];
  next[i] = { ...next[i], ...patch };
  commit(next);
}
