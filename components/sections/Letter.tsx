"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * A love letter shown as a sealed envelope.
 * - Idle: the wax seal breathes gently.
 * - Hover (closed): the flap peeks open, the seal lifts, the envelope rises.
 * - Click: a 3D timeline pops the seal, swings the flap, and the letter
 *   unfolds with its lines fading in one by one.
 */
export function Letter({
  title,
  body,
  signature,
}: {
  title?: string;
  body: string;
  signature?: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const flap = useRef<HTMLSpanElement>(null);
  const seal = useRef<HTMLSpanElement>(null);
  const envelope = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const canHover = useRef(false);

  // Split the body into lines so they can stagger in.
  const lines = body.split("\n");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      canHover.current =
        !reduce && window.matchMedia("(hover: hover)").matches;
      const d = reduce ? 0 : 1;

      gsap.set(card.current, { rotateX: -92, autoAlpha: 0, transformOrigin: "50% 0%" });
      gsap.set(flap.current, { transformOrigin: "50% 0%" });
      gsap.set(".letter-line", { autoAlpha: 0, y: 14 });

      tl.current = gsap
        .timeline({ paused: true })
        .to(seal.current, { scale: 0, y: -34, rotate: -20, autoAlpha: 0, duration: 0.35 * d, ease: "power2.in" }, 0)
        .to(flap.current, { rotateX: 178, duration: 0.62 * d, ease: "power3.inOut" }, 0)
        .to(envelope.current, { autoAlpha: 0, duration: 0.3 * d }, 0.42 * d)
        .to(card.current, { rotateX: 0, autoAlpha: 1, duration: 0.72 * d, ease: "expo.out" }, 0.38 * d)
        .to(".letter-line", { autoAlpha: 1, y: 0, stagger: 0.07 * d, duration: 0.55 * d, ease: "power2.out" }, 0.72 * d);

      // Idle breathing of the wax seal.
      if (!reduce) {
        gsap.to(seal.current, {
          scale: 1.06,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) t.play();
    else t.reverse();
  }, [open]);

  const hoverIn = () => {
    if (open || !canHover.current) return;
    gsap.to(seal.current, { y: -6, duration: 0.45, ease: "expo.out" });
    gsap.to(envelope.current, { scale: 1.025, y: -6, duration: 0.5, ease: "expo.out" });
  };
  const hoverOut = () => {
    if (open || !canHover.current) return;
    gsap.to(seal.current, { y: 0, duration: 0.45, ease: "expo.out" });
    gsap.to(envelope.current, { scale: 1, y: 0, duration: 0.5, ease: "expo.out" });
  };

  return (
    <section className="px-6 py-16 sm:py-24">
      <header className="mb-10 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-secondary/70">
          In my own words
        </span>
        <h2 className="mt-2 font-serif text-3xl text-primary sm:text-4xl">A letter</h2>
      </header>

      <div
        ref={root}
        className="relative mx-auto w-[min(92vw,34rem)]"
        style={{ perspective: "1400px" }}
      >
        {/* Letter (reserves space; unfolds on open) */}
        <div
          ref={card}
          className="relative overflow-hidden rounded-3xl border border-primary/10 p-7 shadow-xl shadow-black/5 sm:p-10"
          style={{ background: "color-mix(in oklch, var(--bg) 55%, white)" }}
        >
          <span
            className="absolute inset-x-0 top-0 h-1.5"
            style={{ background: "var(--primary)" }}
            aria-hidden
          />
          {title && (
            <h3 className="letter-line mb-5 font-serif text-2xl text-primary sm:text-3xl">
              {title}
            </h3>
          )}
          <div className="text-[1.02rem] leading-loose text-secondary sm:text-[1.05rem]">
            {lines.map((ln, i) => (
              <p key={i} className="letter-line min-h-[1.2em]">
                {ln}
              </p>
            ))}
          </div>
          {signature && (
            <p className="letter-line mt-7 text-right font-serif text-xl italic text-primary">
              {signature}
            </p>
          )}
        </div>

        {/* Envelope overlay (covers the letter while closed) */}
        <button
          ref={envelope}
          onClick={() => setOpen((o) => !o)}
          onMouseEnter={hoverIn}
          onMouseLeave={hoverOut}
          aria-expanded={open}
          aria-label="Open the letter"
          className="absolute inset-0 cursor-pointer rounded-3xl shadow-2xl shadow-primary/20 [transform-style:preserve-3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          style={{ background: "color-mix(in oklch, var(--primary) 14%, white)" }}
        >
          {/* liner (revealed when the flap lifts) */}
          <span
            className="absolute inset-x-0 top-0 h-1/2 rounded-t-3xl"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, color-mix(in oklch, var(--primary) 16%, white) 0 10px, color-mix(in oklch, var(--primary) 22%, white) 10px 20px)",
            }}
            aria-hidden
          />
          {/* body pocket */}
          <span
            className="absolute inset-x-0 bottom-0 top-1/2 rounded-b-3xl"
            style={{
              background: "color-mix(in oklch, var(--primary) 22%, white)",
              clipPath: "polygon(0 18%, 50% 0, 100% 18%, 100% 100%, 0 100%)",
            }}
            aria-hidden
          />
          {/* postage stamp */}
          <span
            className="absolute right-4 top-4 flex h-12 w-10 flex-col items-center justify-center rounded-[3px] text-[8px] font-semibold uppercase leading-tight text-white"
            style={{
              background: "var(--primary)",
              outline: "2px dashed color-mix(in oklch, var(--bg) 70%, white)",
              outlineOffset: "-3px",
            }}
            aria-hidden
          >
            <span className="text-sm">♥</span>
            <span className="opacity-80">forever</span>
          </span>
          {/* flap */}
          <span
            ref={flap}
            className="absolute inset-x-0 top-0 block h-1/2 [backface-visibility:hidden]"
            style={{
              background: "color-mix(in oklch, var(--primary) 30%, white)",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              borderRadius: "1.5rem 1.5rem 0 0",
            }}
            aria-hidden
          />
          {/* wax seal */}
          <span
            ref={seal}
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-2xl text-white"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, color-mix(in oklch, var(--primary) 70%, white), var(--primary))",
              boxShadow:
                "inset 0 2px 6px rgba(255,255,255,.4), inset 0 -3px 8px rgba(0,0,0,.25), 0 4px 10px rgba(0,0,0,.2)",
            }}
            aria-hidden
          >
            ♥
          </span>
          <span className="absolute inset-x-0 bottom-5 text-center text-xs uppercase tracking-[0.25em] text-primary/70">
            Tap to open
          </span>
        </button>
      </div>
    </section>
  );
}
