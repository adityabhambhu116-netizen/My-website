"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOURS } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

/**
 * The hinge of the whole page. Dusk lands here: the hours run past
 * horizontally as you scroll down, the sun sets and the moon rises in
 * the same slot, and the palette hands the room over to Wolf.
 */
export default function HoursRibbon() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.to("[data-ribbon-track]", {
        xPercent: -34,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 },
      });

      gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 40%", scrub: 0.6 },
      })
        .to("[data-celestial-sun]", { yPercent: 130, opacity: 0, rotate: 60, ease: "none" }, 0)
        .fromTo("[data-celestial-moon]", { yPercent: -130, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none" }, 0.25);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} id="hours" className="relative overflow-hidden py-[clamp(4rem,12vh,9rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "var(--line)" }}
      />

      {/* Sun sets, moon rises, in the same slot. */}
      <div className="relative mx-auto mb-14 h-[clamp(64px,9vw,120px)] w-[clamp(64px,9vw,120px)] overflow-hidden">
        <span data-celestial-sun aria-hidden="true" className="glyph glyph-sun absolute inset-0 w-full" />
        <span data-celestial-moon aria-hidden="true" className="glyph glyph-moon absolute inset-x-0 top-0 w-full opacity-0" />
      </div>

      <p data-reveal="fade" className="u-label mb-6 text-center">
        Four o&apos;clock
      </p>
      <p
        data-reveal
        className="u-display mx-auto mb-16 max-w-[18ch] px-[var(--shell)] text-center text-[clamp(1.75rem,4.4vw,3.5rem)] leading-[1.1]"
      >
        Wren closes the till. Wolf turns the lights down.
      </p>

      <div className="relative w-full">
        <div data-ribbon-track className="flex w-max gap-[clamp(2rem,6vw,7rem)] pl-[clamp(2rem,10vw,12rem)]">
          {[...HOURS, ...HOURS, ...HOURS].map((h, i) => (
            <div key={i} className="flex shrink-0 items-baseline gap-4">
              <span
                aria-hidden={i >= HOURS.length}
                className="u-label !tracking-[0.2em] whitespace-nowrap"
                style={{ color: h.house === "wolf" ? "var(--accent)" : "var(--muted)" }}
              >
                {h.label}
              </span>
              <span className="u-display whitespace-nowrap text-[clamp(1.5rem,3vw,2.5rem)]">
                {h.time}
              </span>
              <span className="u-label !text-[0.625rem] whitespace-nowrap">{h.when}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{ background: "var(--line)" }}
      />
    </div>
  );
}
