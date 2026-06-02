"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

// Fixed (non-random) bokeh layout so SSR and client markup match.
const BOKEH = [
  { left: "12%", top: "22%", size: 120, drift: 28, delay: 0 },
  { left: "78%", top: "16%", size: 90, drift: 22, delay: 1.2 },
  { left: "64%", top: "62%", size: 160, drift: 34, delay: 0.6 },
  { left: "28%", top: "70%", size: 70, drift: 18, delay: 1.8 },
  { left: "46%", top: "38%", size: 110, drift: 26, delay: 0.3 },
];

/**
 * Full-bleed romantic backdrop for the hero: a slow OKLCH aurora, drifting
 * soft-focus light, and an optional looping background video with a tint that
 * keeps text legible. Falls back to the aurora if the video fails to load.
 */
export function BackgroundFX({ videoUrl }: { videoUrl?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [videoOk, setVideoOk] = useState(Boolean(videoUrl));

  useLayoutEffect(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".bokeh").forEach((el, i) => {
        const d = BOKEH[i].drift;
        gsap.to(el, {
          x: `+=${d}`,
          y: `-=${d * 1.3}`,
          duration: 9 + i * 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: BOKEH[i].delay,
        });
        gsap.to(el, {
          opacity: 0.65,
          duration: 5 + i,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    });
    return () => mm.revert();
  }, []);

  const hasVideo = Boolean(videoUrl) && videoOk;

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {videoUrl && videoOk && (
        <video
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoOk(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Aurora: full strength on its own, gentler over video */}
      <div className={`aurora absolute inset-0 ${hasVideo ? "opacity-50 mix-blend-screen" : ""}`} />

      {/* Soft bokeh lights */}
      {BOKEH.map((b, i) => (
        <span
          key={i}
          className="bokeh absolute rounded-full opacity-40 blur-2xl"
          style={{
            left: b.left,
            top: b.top,
            width: b.size,
            height: b.size,
            background:
              "radial-gradient(circle, color-mix(in oklch, var(--primary) 70%, white) 0%, transparent 70%)",
          }}
        />
      ))}

      {/* Legibility tint: stronger when a video is behind the text */}
      <div
        className="absolute inset-0"
        style={{
          background: hasVideo
            ? "linear-gradient(to bottom, color-mix(in oklch, var(--bg) 35%, transparent), color-mix(in oklch, var(--bg) 80%, transparent))"
            : "radial-gradient(120% 90% at 50% 0%, transparent 40%, color-mix(in oklch, var(--bg) 70%, transparent) 100%)",
        }}
      />
    </div>
  );
}
