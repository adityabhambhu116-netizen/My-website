"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SplitText } from "gsap/SplitText";
import SplitLine from "@/components/SplitLine";
import { SITE } from "@/lib/site";
import rig from "@/lib/wolf-rig.json";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, SplitText);

/** Where the legs hinge on the plate — the skew origin. */
const SEAM = `50% ${(rig.seam * 100).toFixed(2)}%`;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const [body] = q("[data-wolf-body]");
      const [fore] = q("[data-wolf-fore]");
      const [hind] = q("[data-wolf-hind]");

      if (reduced) {
        gsap.set(q("[data-wolf], [data-wren], [data-sun]"), { opacity: 1 });
        return;
      }

      gsap.set([fore, hind], { transformOrigin: SEAM });

      // ── the gait ──────────────────────────────────────────────────────
      // One phase drives everything, so the legs and the body can never
      // drift out of step, and both the speed and the reach can be tweened
      // independently as the wolf comes to a halt.
      const gait = { phase: 0, reach: 10, bob: 2.1 };
      const stride = gsap.to(gait, {
        phase: Math.PI * 2,
        duration: 0.8,
        ease: "none",
        repeat: -1,
        onUpdate: () => {
          const swing = Math.sin(gait.phase);
          // Fore and hind swing in opposition — that is what reads as a run
          // rather than a shuffle.
          gsap.set(fore, { skewX: -gait.reach * swing });
          gsap.set(hind, { skewX: gait.reach * swing });
          // The body lifts twice per stride, on each push-off.
          gsap.set(body, { yPercent: -Math.abs(Math.cos(gait.phase)) * gait.bob });
        },
      });
      stride.timeScale(1.9);

      const split = new SplitText("[data-hero-line]", {
        type: "lines,words,chars",
        linesClass: "overflow-hidden pb-[0.16em]",
      });

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // The sun is already up; it just brightens.
      tl.fromTo(
        "[data-sun]",
        { opacity: 0, scale: 0.7, rotate: -25 },
        { opacity: 1, scale: 1, rotate: 0, duration: 2.4 },
        0,
      )
        // Both animals face left, so left is forward. The wolf runs in from
        // off the right edge and decelerates to a halt.
        .fromTo(
          "[data-wolf]",
          { xPercent: 128, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 2.6, ease: "power3.out" },
          0.1,
        )
        // Arriving: the gallop eases down into a lope it holds indefinitely,
        // so the hero keeps a pulse rather than freezing into a still.
        .to(stride, { timeScale: 0.72, duration: 1.8, ease: "power2.out" }, 1.4)
        .to(gait, { reach: 6.6, bob: 1.4, duration: 1.8, ease: "power2.out" }, 1.4)
        // The wren comes in over the wolf's back, from the same direction.
        .fromTo("[data-wren]", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.6)
        .fromTo(
          "[data-wren]",
          { xPercent: 360, yPercent: -190 },
          {
            duration: 2.8,
            ease: "power2.out",
            motionPath: {
              path: [
                { xPercent: 360, yPercent: -190 },
                { xPercent: 150, yPercent: 40 },
                { xPercent: 0, yPercent: 0 },
              ],
              curviness: 1.4,
            },
          },
          0.6,
        )
        .fromTo("[data-wren-face]", { rotate: 14 }, { rotate: 0, duration: 2.8 }, 0.6)
        .from(split.chars, { yPercent: 118, duration: 1.5, stagger: 0.022 }, 0.75)
        .from("[data-hero-eyebrow]", { opacity: 0, y: 14, duration: 1.2 }, 0.5)
        .from("[data-hero-sub]", { opacity: 0, y: 20, duration: 1.3 }, 1.25)
        .from("[data-hero-cta] > *", { opacity: 0, y: 18, duration: 1.1, stagger: 0.1 }, 1.45)
        .fromTo("[data-hero-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.8 }, 1.1)
        .from("[data-hero-scroll]", { opacity: 0, duration: 1 }, 2);

      // ── wingbeats ─────────────────────────────────────────────────────
      const wing = gsap.to("[data-wren-wing]", {
        scaleY: 0.76,
        duration: 0.17,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        transformOrigin: "50% 68%",
      });

      // ── the wren's round trip ─────────────────────────────────────────
      // Out across the page and back to the wolf. It is drawn facing left,
      // so the outbound leg needs no flip and the return leg is mirrored.
      const journey = gsap.timeline({ repeat: -1, repeatDelay: 2.2, delay: 4.4 });
      journey
        .to(wing, { timeScale: 1.75, duration: 0.5 }, 0)
        .to("[data-wren]", { x: "-74vw", duration: 3.6, ease: "power1.inOut" }, 0)
        .to("[data-wren]", { y: "-11vh", duration: 1.8, ease: "sine.out" }, 0)
        .to("[data-wren]", { y: "1vh", duration: 1.8, ease: "sine.in" }, 1.8)
        .to("[data-wren-face]", { rotate: -9, duration: 1.4, ease: "sine.inOut" }, 0)
        .to("[data-wren-face]", { rotate: 7, duration: 1.6, ease: "sine.inOut" }, 1.9)
        // Bank around and head home.
        .to("[data-wren-face]", { scaleX: -1, rotate: 0, duration: 0.55, ease: "power2.inOut" }, 3.6)
        .to("[data-wren]", { x: 0, duration: 3.4, ease: "power1.inOut" }, 4.15)
        .to("[data-wren]", { y: "-8vh", duration: 1.7, ease: "sine.out" }, 4.15)
        .to("[data-wren]", { y: 0, duration: 1.7, ease: "sine.in" }, 5.85)
        .to("[data-wren-face]", { rotate: 8, duration: 1.5, ease: "sine.inOut" }, 4.3)
        .to("[data-wren-face]", { rotate: 0, duration: 1.5, ease: "sine.inOut" }, 6.05)
        .to("[data-wren-face]", { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 7.55)
        .to(wing, { timeScale: 0.6, duration: 0.8 }, 7.4);

      // Nothing needs to keep ticking once the hero is off screen.
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) => {
          for (const anim of [stride, wing, journey]) {
            isActive ? anim.resume() : anim.pause();
          }
        },
      });

      // Leaving: the pack carries on the way it came, and the sun sets.
      const out = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 },
      });
      out
        .to("[data-wolf]", { xPercent: -46, opacity: 0.25, ease: "none" }, 0)
        .to("[data-wren-drift]", { xPercent: -170, yPercent: -150, opacity: 0, ease: "none" }, 0)
        .to("[data-sun]", { yPercent: 90, opacity: 0.35, rotate: 40, ease: "none" }, 0)
        .to("[data-hero-type]", { y: -70, opacity: 0, ease: "none" }, 0);

      return () => split.revert();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-[var(--shell)] pb-16 pt-28"
      aria-label="Wren & Wolf"
    >
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-y-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-x-10">
        {/* ── the words ────────────────────────────────────── */}
        <div data-hero-type className="relative z-10 order-2 lg:order-1">
          <p data-hero-eyebrow className="u-label mb-6">
            2 N Central Avenue · Downtown Phoenix
          </p>

          <SplitLine
            as="h1"
            data-hero-line
            className="u-display text-[clamp(2.75rem,7vw,7rem)]"
            html="Gather your pack."
          />

          <div data-hero-rule className="u-rule my-9 max-w-[420px]" style={{ background: "var(--accent)" }} />

          <p data-hero-sub className="u-prose !max-w-[42ch]">
            A craft cocktail bar and a chef driven kitchen sharing one address.
            <em className="not-italic" style={{ color: "var(--accent)" }}> Wren</em> pours the coffee.
            <em className="not-italic" style={{ color: "var(--accent)" }}> Wolf</em> keeps the lights low.
          </p>

          <div data-hero-cta className="mt-10 flex flex-wrap gap-4">
            <a href={SITE.reservations} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Reserve a table
            </a>
            <a href="/menus" className="btn">See the menus</a>
          </div>

          <div data-hero-scroll className="mt-12 flex items-center gap-4">
            <span className="u-label !text-[0.625rem]">Scroll into the evening</span>
            <span className="relative block h-px w-16 overflow-hidden" style={{ background: "var(--line)" }}>
              <span
                className="absolute inset-y-0 left-0 w-1/3 animate-[trace_2.6s_linear_infinite]"
                style={{ background: "var(--accent)" }}
              />
            </span>
          </div>
        </div>

        {/* ── the scene ────────────────────────────────────── */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative order-1 aspect-[5/4] w-full max-lg:-mb-6 max-lg:opacity-90 lg:order-2 lg:aspect-[4/3]"
        >
          {/* The sun is up. It sets when you scroll. */}
          <div data-sun className="absolute right-[2%] top-[-2%] w-[20%] opacity-0">
            <div className="glyph glyph-sun w-full" />
            <div
              className="absolute inset-[-160%] -z-10 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in srgb, var(--accent) 15%, transparent), transparent 62%)",
              }}
            />
          </div>

          {/* The wren: arrives with the wolf, then flies the page and comes back. */}
          <div data-wren-drift className="absolute left-[34%] top-[5%] w-[16%]">
            <div data-wren className="opacity-0">
              <div data-wren-face>
                <div data-wren-wing className="plate plate-wren w-full" />
              </div>
            </div>
          </div>

          {/* The wolf, at a run. Three layers so the legs actually move. */}
          <div className="absolute bottom-[4%] left-[1%] w-[113%]">
            <div data-wolf className="wolf-rig opacity-0">
              <div data-wolf-hind className="plate plate-wolf-hind" />
              <div data-wolf-fore className="plate plate-wolf-fore" />
              <div data-wolf-body className="plate plate-wolf-body" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
