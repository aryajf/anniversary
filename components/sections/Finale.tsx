"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Petals } from "@/components/sections/Petals";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/** Closing section: a final line + date, over drifting petals. */
export function Finale({ message, date }: { message?: string; date?: string }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".finale-line", {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.18,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
    >
      <Petals />
      <p className="finale-line relative z-10 text-xs uppercase tracking-[0.4em] text-secondary">
        And so
      </p>
      <h2 className="finale-line relative z-10 mt-5 max-w-3xl font-serif text-[clamp(2.25rem,7vw,5rem)] font-semibold leading-[1.02] text-primary">
        {message || "Here's to forever"}
      </h2>
      {date && (
        <p className="finale-line relative z-10 mt-6 text-sm tracking-wide text-secondary">
          {date}
        </p>
      )}
    </section>
  );
}
