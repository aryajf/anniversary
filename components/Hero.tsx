"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { BackgroundFX } from "@/components/BackgroundFX";

export function Hero({
  title,
  message,
  videoUrl,
}: {
  title: string;
  message: string;
  videoUrl?: string;
}) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hero-kicker", { y: 24, opacity: 0, duration: 1 })
          .from(".hero-word", { yPercent: 120, opacity: 0, stagger: 0.08, duration: 1.2 }, "-=0.7")
          .from(".hero-msg", { y: 20, opacity: 0, duration: 1 }, "-=0.7")
          .from(".hero-cue", { opacity: 0, duration: 1 }, "-=0.4");
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <BackgroundFX videoUrl={videoUrl} />

      <p className="hero-kicker relative z-10 mb-6 text-xs uppercase tracking-[0.42em] text-secondary">
        For you, always
      </p>

      <h1 className="relative z-10 max-w-4xl font-serif text-[clamp(2.75rem,9vw,6.5rem)] font-semibold leading-[1.04] text-primary">
        {title.split(" ").map((word, i) => (
          // pb on the mask keeps descenders (g, y, p) from being clipped.
          <span key={i} className="inline-block overflow-hidden px-[0.06em] pb-[0.18em] align-bottom">
            <span className="hero-word inline-block">{word}</span>
          </span>
        ))}
      </h1>

      <p className="hero-msg relative z-10 mt-7 max-w-md text-balance text-lg leading-relaxed text-secondary">
        {message}
      </p>
    </section>
  );
}
