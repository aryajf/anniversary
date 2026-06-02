"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReveal } from "@/components/sections/reveal";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/** "Days together" — counts up from 0 to the elapsed days when scrolled into view. */
export function Counter({
  sinceDate,
  label = "Days together",
}: {
  sinceDate: string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);

  const start = new Date(sinceDate);

  useLayoutEffect(() => {
    // Date.now() lives in the effect (not render) to stay pure.
    const t = new Date(sinceDate).getTime();
    const days = Number.isNaN(t)
      ? 0
      : Math.max(0, Math.floor((Date.now() - t) / 86_400_000));
    const mm = gsap.matchMedia();
    const obj = { v: 0 };
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(obj, {
        v: days,
        duration: 2,
        ease: "expo.out",
        onUpdate: () => setN(Math.floor(obj.v)),
        scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => setN(days));
    return () => mm.revert();
  }, [sinceDate]);

  useReveal(ref);

  return (
    <section ref={ref} className="px-6 py-20 text-center">
      <div className="reveal font-serif text-[clamp(3.5rem,15vw,9rem)] font-semibold leading-none text-primary tabular-nums">
        {n.toLocaleString()}
      </div>
      <p className="reveal mt-3 text-sm uppercase tracking-[0.35em] text-secondary">
        {label}
      </p>
      {!Number.isNaN(start.getTime()) && (
        <p className="reveal mt-1 text-xs text-secondary/70">
          since{" "}
          {start.toLocaleDateString(undefined, {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      )}
    </section>
  );
}
