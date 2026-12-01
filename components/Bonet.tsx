"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitLine from "@/components/SplitLine";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * The showpiece. A 3lb roasted bone marrow their own menu calls
 * "it belongs in a museum" — so the section is built like a vitrine:
 * pinned, lit from below, the label read out one line at a time.
 */
export default function Bonet() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const split = new SplitText("[data-bonet-title]", {
        type: "chars",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=170%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      tl.from("[data-bonet-case]", { scaleY: 0.2, opacity: 0, duration: 0.8, ease: "expo.out" }, 0)
        .from(split.chars, { yPercent: 120, opacity: 0, stagger: 0.028, duration: 0.9, ease: "expo.out" }, 0.25)
        .from("[data-bonet-say]", { opacity: 0, y: 24, duration: 0.6 }, 0.9)
        .from("[data-bonet-note]", { opacity: 0, y: 24, duration: 0.6 }, 1.05)
        .from("[data-bonet-price]", { opacity: 0, scale: 0.85, duration: 0.6 }, 1.2)
        .to("[data-bonet-museum]", { opacity: 1, duration: 0.9 }, 1.35)
        .to("[data-bonet-glow]", { opacity: 1, scale: 1.25, duration: 1.6, ease: "none" }, 0.4)
        .to({}, { duration: 0.7 });

      return () => split.revert();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    // ScrollTrigger's pin wraps its target in a .pin-spacer, reparenting it.
    // If that target were React's outermost node here, React would try to
    // remove it from a parent it no longer belongs to and throw NotFoundError
    // on every client-side navigation away. This outer element is never
    // touched by GSAP, so React always has a node it can genuinely remove.
    <div id="bonet">
      <div ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden px-[var(--shell)]">
        <div
          data-bonet-glow
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-30%] h-[80%] opacity-0"
          style={{
            background: "radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--accent) 30%, transparent), transparent 68%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-[1600px]">
          <div
            data-bonet-case
            aria-hidden="true"
            className="absolute inset-x-[-2vw] inset-y-[-12%] origin-bottom border"
            style={{ borderColor: "color-mix(in srgb, var(--accent) 32%, transparent)" }}
          />

          <div className="relative py-[clamp(3rem,8vh,7rem)] text-center">
            <p className="u-label mb-8 flex items-center justify-center gap-3">
              <span aria-hidden="true" className="glyph glyph-oyster inline-block w-6" />
              The showpiece
            </p>

            <SplitLine
              as="h2"
              data-bonet-title
              className="u-display text-[clamp(3.5rem,15vw,14rem)] leading-[0.94]"
              html="The&nbsp;&ldquo;Bonet&rdquo;"
            />

            <p
              data-bonet-say
              className="mt-6 font-[family-name:var(--font-serif)] text-[clamp(1.125rem,2vw,1.75rem)] italic"
              style={{ color: "var(--accent)" }}
            >
              pronounced bo&nbsp;·&nbsp;nay
            </p>

            <p data-bonet-note className="u-prose mx-auto mt-10 !max-w-[38ch] text-center">
              Three pounds of roasted bone marrow, brought to the table whole. It arrives with noble
              toast and chimichurri, and it does not arrive quietly.
            </p>

            <p
              data-bonet-museum
              className="u-display mx-auto mt-12 max-w-[20ch] text-[clamp(1.5rem,3.4vw,2.75rem)] leading-[1.14] opacity-0"
            >
              “It belongs in a museum.”
            </p>

            <div data-bonet-price className="mt-12 inline-flex flex-col items-center gap-2">
              <span className="u-label !text-[0.625rem]">On the dinner menu</span>
              <span className="u-display text-[clamp(2rem,4vw,3.5rem)]" style={{ color: "var(--accent)" }}>
                $48
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
