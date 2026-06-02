"use client";

import { useRef } from "react";
import { useReveal } from "@/components/sections/reveal";
import type { StoryItem } from "@/lib/pages";

export function Timeline({ items }: { items: StoryItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <section ref={root} className="px-6 py-20">
      <header className="reveal mb-14 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-secondary/70">
          How it happened
        </span>
        <h2 className="mt-2 font-serif text-3xl text-primary sm:text-4xl">
          Our story
        </h2>
      </header>

      <ol className="relative mx-auto max-w-2xl">
        {/* center spine */}
        <span
          aria-hidden
          className="absolute left-4 top-2 h-full w-px sm:left-1/2"
          style={{ background: "color-mix(in oklch, var(--primary) 30%, transparent)" }}
        />
        {items.map((it, i) => (
          <li
            key={i}
            className={`reveal relative mb-12 pl-12 sm:w-1/2 sm:pl-0 ${
              i % 2 ? "sm:ml-auto sm:pl-10" : "sm:pr-10 sm:text-right"
            }`}
          >
            <span
              aria-hidden
              className={`absolute top-1.5 h-3 w-3 rounded-full ring-4 left-2.5 sm:left-auto ${
                i % 2 ? "sm:-left-1.5" : "sm:-right-1.5"
              }`}
              style={{ background: "var(--primary)", ["--tw-ring-color" as string]: "var(--bg)" }}
            />
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              {it.date}
            </p>
            <h3 className="mt-1 font-serif text-xl text-primary">{it.title}</h3>
            <p className="mt-1 leading-relaxed text-secondary">{it.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
