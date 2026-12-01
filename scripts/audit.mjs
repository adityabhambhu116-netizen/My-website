/**
 * Layout and accessibility audit across the breakpoints the site claims to
 * support. Renders every route in a real browser and reports horizontal
 * overflow, touch targets under 44px, images without alt text, and any
 * heading that runs off its container.
 *
 *   node scripts/audit.mjs [baseUrl]
 */
import { chromium } from "playwright";

// The dev server takes whatever port it is assigned, so pass the URL in
// (or set PORT) rather than assuming one.
const BASE = process.argv[2] || `http://localhost:${process.env.PORT || 3000}`;
const ROUTES = ["/", "/menus", "/trophy-room", "/private-events", "/gallery", "/visit"];
const WIDTHS = [375, 768, 1024, 1440];

const browser = await chromium.launch();
const problems = [];

for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(250);

    const found = await page.evaluate((w) => {
      const out = [];
      const de = document.documentElement;
      if (de.scrollWidth > w + 1) out.push(`page scrolls horizontally (${de.scrollWidth} > ${w})`);

      for (const el of document.querySelectorAll("*")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const cs = getComputedStyle(el);
        if (cs.position === "fixed") continue;
        // Anything sticking out past the right edge that is not deliberately clipped.
        if (r.right > w + 2) {
          let clipped = false;
          for (let p = el.parentElement; p; p = p.parentElement) {
            const pcs = getComputedStyle(p);
            if (pcs.overflowX === "hidden" || pcs.overflowX === "auto" || pcs.overflowX === "scroll") { clipped = true; break; }
          }
          if (!clipped) out.push(`overflows right: <${el.tagName.toLowerCase()}> ${(el.textContent || "").trim().slice(0, 40)}`);
        }
      }

      for (const el of document.querySelectorAll("a, button, [role=button]")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (el.classList.contains("sr-only")) continue;
        if (getComputedStyle(el).position === "fixed" && r.top < 0) continue;
        if (r.height < 44 || r.width < 24) {
          out.push(`target ${Math.round(r.width)}x${Math.round(r.height)}: ${(el.textContent || el.getAttribute("aria-label") || "?").trim().slice(0, 32)}`);
        }
      }

      for (const img of document.querySelectorAll("img")) {
        if (!img.hasAttribute("alt")) out.push(`img without alt: ${img.currentSrc || img.src}`);
      }

      if (!document.querySelector("h1")) out.push("no h1");
      return [...new Set(out)];
    }, width);

    for (const f of found) problems.push(`${width}px ${route} — ${f}`);
  }
  await page.close();
}

await browser.close();

if (!problems.length) {
  console.log("clean across", WIDTHS.join(", "), "px");
} else {
  console.log(`${problems.length} finding(s):\n`);
  console.log(problems.join("\n"));
}
