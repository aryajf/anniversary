"use client";

import { useRef } from "react";
import { useReveal } from "@/components/sections/reveal";

export function Reasons({ reasons }: { reasons: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <section ref={root} className="px-6 py-20">
      <header className="reveal mb-12 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-secondary/70">
          A short list, of many
        </span>
        <h2 className="mt-2 font-serif text-3xl text-primary sm:text-4xl">
          Reasons I love you
        </h2>
      </header>

      <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        {reasons.map((r, i) => (
          <li
            key={i}
            className="reveal flex gap-4 rounded-2xl border border-primary/10 p-5"
            style={{ background: "color-mix(in oklch, var(--primary) 4%, transparent)" }}
          >
            <span className="font-serif text-2xl leading-none text-primary/60">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="leading-relaxed text-secondary">{r}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
