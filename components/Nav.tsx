"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";

export default function Nav() {
  const pathname = usePathname();
  const [lifted, setLifted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-[var(--ink)]"
      >
        Skip to content
      </a>

      <header
        className="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500"
        style={{
          backgroundColor: lifted ? "color-mix(in srgb, var(--bg) 82%, transparent)" : "transparent",
          borderBottom: `1px solid ${lifted ? "var(--line)" : "transparent"}`,
          backdropFilter: lifted ? "blur(14px) saturate(1.2)" : "none",
        }}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-[var(--shell)]">
          <Link href="/" aria-label={`${SITE.name} — home`} className="tap group gap-3">
            <span
              className="mark mark-monogram block h-9 w-9 transition-transform duration-700 group-hover:rotate-[8deg]"
            />
            <span className="u-label hidden !tracking-[0.3em] text-[var(--ink)] sm:block">
              Wren <span style={{ color: "var(--accent)" }}>&amp;</span> Wolf
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="tap link-draw u-label text-[var(--ink)] transition-colors duration-300 hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
            <a href={SITE.reservations} target="_blank" rel="noopener noreferrer" className="btn !px-6">
              Reserve
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 cursor-pointer items-center justify-center lg:hidden"
          >
            <span className="relative block h-[10px] w-6">
              <span
                className="absolute left-0 block h-px w-full transition-transform duration-500"
                style={{
                  backgroundColor: "var(--ink)",
                  transform: open ? "translateY(5px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="absolute bottom-0 left-0 block h-px w-full transition-transform duration-500"
                style={{
                  backgroundColor: "var(--ink)",
                  transform: open ? "translateY(-5px) rotate(-45deg)" : "none",
                }}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-center px-[var(--shell)] lg:hidden"
        style={{ backgroundColor: "var(--bg)" }}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="u-display border-b py-4 text-[clamp(2rem,10vw,3.25rem)] leading-[1.1] text-[var(--ink)]"
              style={{
                borderColor: "var(--line)",
                animation: open ? `menuIn 700ms ${100 + i * 70}ms both cubic-bezier(0.16,1,0.3,1)` : undefined,
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={SITE.reservations}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solid mt-10 w-full"
          style={{ animation: open ? "menuIn 700ms 480ms both cubic-bezier(0.16,1,0.3,1)" : undefined }}
        >
          Reserve a table
        </a>
        <a href={SITE.phoneHref} className="tap u-label mt-8 justify-center text-[var(--muted)]">
          {SITE.phone}
        </a>
      </div>
    </>
  );
}
