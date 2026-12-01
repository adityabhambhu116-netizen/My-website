"use client";

import { useEffect, useState } from "react";
import { MENUS } from "@/lib/site";

export default function MenuNav() {
  const [active, setActive] = useState(MENUS[0].id);

  useEffect(() => {
    const sections = MENUS.map((m) => document.getElementById(m.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.1, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className="sticky top-[72px] z-30 border-y px-[var(--shell)] backdrop-blur-md"
      style={{ borderColor: "var(--line)", backgroundColor: "color-mix(in srgb, var(--bg) 88%, transparent)" }}
    >
      <nav aria-label="Menus" className="mx-auto flex max-w-[1600px] gap-5 overflow-x-auto sm:gap-8">
        {MENUS.map((m) => (
          <a
            key={m.id}
            href={`#${m.id}`}
            aria-current={active === m.id ? "true" : undefined}
            className="tap u-label link-draw whitespace-nowrap !tracking-[0.14em] transition-colors duration-300 sm:!tracking-[0.22em]"
            style={{ color: active === m.id ? "var(--accent)" : "var(--muted)" }}
          >
            {m.title}
          </a>
        ))}
        <a href="#drinks" className="tap u-label link-draw whitespace-nowrap !tracking-[0.14em] sm:!tracking-[0.22em]" style={{ color: "var(--muted)" }}>
          Drinks
        </a>
      </nav>
    </div>
  );
}
