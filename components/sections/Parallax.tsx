"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/** Full-bleed photo with a slow parallax drift as it scrolls through view. */
export function Parallax({
  imageUrl,
  caption,
}: {
  imageUrl: string;
  caption?: string;
}) {
  const section = useRef<HTMLElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        img.current,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.from(captionRef.current, {
        autoAlpha: 0,
        y: 40,
        scale: 0.96,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: section.current, start: "top 65%" },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      className="relative flex h-[85vh] items-center justify-center overflow-hidden"
    >
      {/* Oversized image so the parallax shift never reveals an edge */}
      <div
        ref={img}
        className="absolute inset-x-0 -top-[15%] h-[130%] bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      {/* Legibility tint from the theme background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in oklch, var(--bg) 20%, transparent), color-mix(in oklch, var(--bg) 55%, transparent))",
        }}
      />
      {caption && (
        <p
          ref={captionRef}
          className="relative z-10 max-w-2xl px-6 text-center font-serif text-3xl leading-snug text-primary sm:text-5xl"
        >
          {caption}
        </p>
      )}
    </section>
  );
}
