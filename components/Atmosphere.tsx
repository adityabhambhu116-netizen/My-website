"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CUT, cutAt, journeyAt, paletteAt, veilAt } from "@/lib/palette";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  /** Journey position at the top of the page. */
  from?: number;
  /** Journey position at the bottom. Equal to `from` pins the page to one hour. */
  to?: number;
  /**
   * Where in this page's own scroll (0-1) the room should change hands. Only
   * meaningful when the page actually crosses from day into night.
   */
  flipAt?: number;
};

/**
 * Writes the interpolated palette onto :root every frame as the page scrolls,
 * and runs the shared reveal choreography for anything marked [data-reveal].
 */
export default function Atmosphere({ from = 0, to = 1, flipAt }: Props) {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = (q: number) => {
      const p = journeyAt(q, from, to, flipAt);
      const c = paletteAt(p);
      root.style.setProperty("--bg", c.bg);
      root.style.setProperty("--surface", c.surface);
      root.style.setProperty("--ink", c.ink);
      root.style.setProperty("--muted", c.muted);
      root.style.setProperty("--line", c.line);
      root.style.setProperty("--accent", c.accent);
      root.style.setProperty("--mark", c.mark);
      root.style.setProperty("--veil", String(veilAt(p)));
      // The blackout is a flourish, not the safeguard — the tokens never
      // interpolate across the cut, so contrast holds without it. Skip the
      // full-screen luminance flash for anyone who asked for less motion.
      root.style.setProperty("--cut", String(reduced ? 0 : cutAt(p)));
      root.dataset.night = p >= CUT ? "true" : "false";
    };

    apply(0);
    document.body.classList.add("reveal-ready");

    if (process.env.NODE_ENV === "development") {
      // Handles for QA in the browser console; stripped from production builds.
      Object.assign(window, { gsap, ScrollTrigger });
    }

    const ctx = gsap.context(() => {
      if (from !== to) {
        // No scrub: the palette is computed directly from progress, so it
        // should track the scroll exactly rather than easing behind it — the
        // blackout has to stay on top of the switch it is covering.
        ScrollTrigger.create({
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => apply(self.progress),
          onRefresh: (self) => apply(self.progress),
        });
      }

      if (reduced) return;

      // One reveal grammar for the whole site: rise, unblur, settle.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal || "up";
        const delay = parseFloat(el.dataset.revealDelay || "0");
        const fromVars: gsap.TweenVars =
          kind === "fade"
            ? { opacity: 0 }
            : kind === "left"
              ? { opacity: 0, x: -32 }
              : kind === "scale"
                ? { opacity: 0, scale: 1.06 }
                : { opacity: 0, y: 34 };

        gsap.fromTo(el, fromVars, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 1.1,
          delay,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Hairlines draw themselves in rather than appearing.
      gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });

      // Slow parallax drift on anything opted in.
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const amount = parseFloat(el.dataset.drift || "60");
        gsap.fromTo(
          el,
          { y: amount },
          {
            y: -amount,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
    });

    const t = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [from, to, flipAt]);

  return null;
}
