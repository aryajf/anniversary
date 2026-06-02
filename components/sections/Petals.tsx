"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

// Deterministic petal layout (stable between SSR + client).
const PETALS = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 137) % 100,
  size: 10 + ((i * 53) % 16),
  delay: (i % 7) * 0.45,
  dur: 7 + ((i * 31) % 50) / 10,
  drift: ((i % 5) - 2) * 22,
}));

/** Soft petals drifting down — ambient celebration for the finale. */
export function Petals() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.utils.toArray<HTMLElement>(".petal").forEach((el, i) => {
          const p = PETALS[i];
          gsap.fromTo(
            el,
            { yPercent: -20, opacity: 0, rotate: 0 },
            {
              yPercent: 820,
              xPercent: p.drift,
              opacity: 0.8,
              rotate: 220,
              duration: p.dur,
              delay: p.delay,
              repeat: -1,
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top 80%" },
            },
          );
        });
      },
      root.current,
    );
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            borderRadius: "60% 0 60% 0",
            background: "color-mix(in oklch, var(--primary) 55%, white)",
          }}
        />
      ))}
    </div>
  );
}
