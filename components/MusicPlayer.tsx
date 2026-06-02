"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Floating background-song control.
 * Tries to autoplay with sound on load; browsers usually block that until the
 * visitor interacts, so we arm a one-time gesture listener (pointer/key/scroll/
 * touch) that starts it the instant they touch the page. The button mutes/unmutes.
 */
export function MusicPlayer({ url, title }: { url: string; title?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;

    const startWithSound = () => {
      a.muted = false;
      return a
        .play()
        .then(() => setMuted(false))
        .catch(() => false);
    };

    let armed = false;
    const onGesture = () => {
      if (armed) return;
      armed = true;
      startWithSound();
      remove();
    };
    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
    const remove = () =>
      events.forEach((e) => window.removeEventListener(e, onGesture));

    // Attempt immediate sound autoplay; if rejected, wait for the first gesture.
    startWithSound().then((ok) => {
      if (ok === false) {
        events.forEach((e) =>
          window.addEventListener(e, onGesture, { once: false, passive: true }),
        );
      }
    });

    return remove;
  }, []);

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    const next = !muted;
    setMuted(next);
    a.muted = next;
    if (!next) a.play().catch(() => {});
  }

  return (
    <>
      <audio ref={audioRef} src={url} loop autoPlay preload="auto" />
      <button
        onClick={toggle}
        aria-pressed={!muted}
        aria-label={muted ? "Unmute song" : "Mute song"}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-primary py-2.5 pl-3 pr-4 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
      >
        {muted ? (
          <span className="text-base leading-none" aria-hidden>
            🔇
          </span>
        ) : (
          <span className="flex h-5 items-end gap-0.75" aria-hidden>
            <span className="eq-bar w-0.75 bg-white" style={{ animationDelay: "0ms" }} />
            <span className="eq-bar w-0.75 bg-white" style={{ animationDelay: "160ms" }} />
            <span className="eq-bar w-0.75 bg-white" style={{ animationDelay: "320ms" }} />
          </span>
        )}
        <span className="text-xs font-medium">
          {muted ? title || "Play our song" : "Now playing"}
        </span>
      </button>
    </>
  );
}
