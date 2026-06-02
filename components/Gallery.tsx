"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type GalleryItem = {
  id: string;
  url: string;
  media_type: "image" | "video";
  caption?: string | null;
};

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add(
      {
        animate: "(prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const cards = gsap.utils.toArray<HTMLElement>(".polaroid");
        if (ctx.conditions?.reduce) {
          gsap.set(cards, { opacity: 1, y: 0, rotate: 0 });
          return;
        }
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 80, rotate: i % 2 ? 6 : -6, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              rotate: i % 2 ? 3 : -3,
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            },
          );
          gsap.to(card, {
            y: "+=10",
            duration: 2 + (i % 3) * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.15,
          });
        });
      },
    );
    return () => mm.revert();
  }, [items]);

  return (
    <>
      <div
        ref={root}
        className="grid grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3"
      >
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setIndex(i)}
            className="polaroid group block w-full rounded-sm bg-white p-3 pb-12 text-left shadow-xl shadow-black/10 ring-1 ring-black/5 transition-transform duration-300 hover:rotate-0! hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="relative aspect-square overflow-hidden rounded-sm bg-neutral-100">
              {item.media_type === "video" ? (
                <video
                  src={item.url}
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.caption ?? ""}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}
            </div>
            <p className="mt-3 text-center font-[cursive] text-sm text-secondary">
              {item.caption ?? ""}
            </p>
          </button>
        ))}
      </div>

      {index !== null && (
        <Lightbox
          items={items}
          index={index}
          onClose={() => setIndex(null)}
          onNavigate={(i) => setIndex((i + items.length) % items.length)}
        />
      )}
    </>
  );
}

/** Zoom modal with prev/next + keyboard navigation. */
function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const overlay = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const item = items[index];
  const many = items.length > 1;

  // Entrance + keyboard nav (bound once).
  useLayoutEffect(() => {
    gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") onNavigate(index + 1);
      if (many && e.key === "ArrowLeft") onNavigate(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, many, onClose, onNavigate]);

  // Animate the figure whenever the shown item changes.
  useLayoutEffect(() => {
    gsap.fromTo(
      figure.current,
      { scale: 0.92, opacity: 0, y: 16 },
      { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "expo.out" },
    );
  }, [index]);

  return (
    <div
      ref={overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      {many && (
        <NavButton side="left" onClick={(e) => { e.stopPropagation(); onNavigate(index - 1); }} />
      )}

      <div
        ref={figure}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] max-w-3xl overflow-hidden rounded-lg bg-white p-3 shadow-2xl"
      >
        {item.media_type === "video" ? (
          <video src={item.url} controls autoPlay className="max-h-[78vh] rounded" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.url}
            alt={item.caption ?? ""}
            className="max-h-[78vh] rounded object-contain"
          />
        )}
        <div className="mt-2 flex items-center justify-between gap-3 text-sm text-secondary">
          <span>{item.caption ?? ""}</span>
          {many && (
            <span className="shrink-0 text-xs text-secondary/60">
              {index + 1} / {items.length}
            </span>
          )}
        </div>
      </div>

      {many && (
        <NavButton side="right" onClick={(e) => { e.stopPropagation(); onNavigate(index + 1); }} />
      )}

      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
      >
        ✕
      </button>
    </div>
  );
}

function NavButton({
  side,
  onClick,
}: {
  side: "left" | "right";
  onClick: (e: React.MouseEvent) => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={side === "left" ? "Previous" : "Next"}
      className={`absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl text-white hover:bg-white/25 ${
        side === "left" ? "left-3 sm:left-6" : "right-3 sm:right-6"
      }`}
    >
      {side === "left" ? "‹" : "›"}
    </button>
  );
}
