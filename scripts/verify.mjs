/**
 * Full-site verification. Everything the audit does not cover: runtime errors,
 * failed requests, link targets, heading order, focus visibility, motion
 * preferences, client-side navigation, and whether every off-site link still
 * resolves.
 *
 *   node scripts/verify.mjs [baseUrl]
 */
import { chromium } from "playwright";

const BASE = process.argv[2] || `http://localhost:${process.env.PORT || 3000}`;
const ROUTES = ["/", "/menus", "/trophy-room", "/private-events", "/gallery", "/visit"];

const fail = [];
const warn = [];
const browser = await chromium.launch();

// ── per route: console, network, structure ────────────────────────────────
const external = new Set();

for (const route of ROUTES) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  const bad = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(`uncaught: ${e.message}`));
  page.on("requestfailed", (r) => bad.push(`${r.url()} — ${r.failure()?.errorText}`));
  page.on("response", (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`));

  const res = await page.goto(BASE + route, { waitUntil: "networkidle" });
  if (!res || res.status() !== 200) fail.push(`${route}: HTTP ${res?.status()}`);
  await page.waitForTimeout(1500);
  // Scroll the whole page so lazy images and scroll-triggered work actually run.
  await page.evaluate(async () => {
    document.documentElement.style.setProperty("scroll-behavior", "auto", "important");
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);

  for (const e of errors) fail.push(`${route}: console — ${e}`);
  for (const b of bad) fail.push(`${route}: request — ${b}`);

  const info = await page.evaluate(() => {
    const out = { headings: [], links: [], imgs: [], title: document.title, h1: 0, lang: document.documentElement.lang };
    for (const h of document.querySelectorAll("h1,h2,h3,h4")) {
      if (h.offsetParent === null && getComputedStyle(h).position !== "fixed") continue;
      out.headings.push({ level: +h.tagName[1], text: (h.innerText || "").trim().slice(0, 40) });
    }
    out.h1 = document.querySelectorAll("h1").length;
    for (const a of document.querySelectorAll("a[href]")) {
      out.links.push({
        href: a.href,
        text: (a.innerText || a.getAttribute("aria-label") || "").trim().slice(0, 40),
        target: a.getAttribute("target"),
        rel: a.getAttribute("rel"),
      });
    }
    for (const i of document.querySelectorAll("img")) {
      out.imgs.push({ src: i.currentSrc || i.src, alt: i.getAttribute("alt"), complete: i.complete, w: i.naturalWidth });
    }
    return out;
  });

  if (info.h1 !== 1) fail.push(`${route}: ${info.h1} <h1> elements (expected 1)`);
  if (!info.lang) fail.push(`${route}: <html> has no lang`);
  if (!info.title || info.title.length < 10) fail.push(`${route}: weak <title> "${info.title}"`);

  let prev = 0;
  for (const h of info.headings) {
    if (prev && h.level > prev + 1) warn.push(`${route}: heading jumps h${prev}→h${h.level} at "${h.text}"`);
    prev = h.level;
  }

  for (const img of info.imgs) {
    if (img.alt === null) fail.push(`${route}: <img> with no alt — ${img.src}`);
    if (!img.complete || img.w === 0) fail.push(`${route}: image failed to load — ${img.src}`);
  }

  for (const l of info.links) {
    if (!l.text) fail.push(`${route}: link with no accessible name — ${l.href}`);
    const isExternal = !l.href.startsWith(BASE) && !l.href.startsWith("tel:") && !l.href.startsWith("mailto:") && !l.href.startsWith("#");
    if (isExternal) {
      external.add(l.href);
      if (l.target === "_blank" && !(l.rel || "").includes("noopener")) {
        fail.push(`${route}: target=_blank without rel=noopener — ${l.href}`);
      }
    }
    if (l.href.startsWith(BASE)) {
      const path = new URL(l.href).pathname;
      if (path !== "/" && !ROUTES.includes(path)) fail.push(`${route}: internal link to unknown route ${path}`);
    }
  }

  // Focus ring must be visible on the first interactive element.
  await page.keyboard.press("Tab");
  const focus = await page.evaluate(() => {
    const a = document.activeElement;
    if (!a || a === document.body) return null;
    const s = getComputedStyle(a);
    return { tag: a.tagName, outline: s.outlineStyle, width: s.outlineWidth, shadow: s.boxShadow };
  });
  if (!focus) fail.push(`${route}: Tab does not move focus`);
  else if (focus.outline === "none" && focus.shadow === "none") {
    fail.push(`${route}: no visible focus ring on first tab stop (${focus.tag})`);
  }

  await page.close();
}

// ── client-side navigation ────────────────────────────────────────────────
// Loading each route on its own never exercises unmount. GSAP mutates the DOM
// underneath React — SplitText rewrites innerHTML, ScrollTrigger's pin
// reparents its target — and a mismatch only surfaces when React tears the
// old page down. Every real visitor hits this on their first click.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const seen = [];
  page.on("pageerror", (e) => seen.push(e.message.split("\n")[0]));
  page.on("console", (m) => m.type() === "error" && seen.push(m.text().split("\n")[0]));

  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);

  const hops = ["Menus", "Trophy Room", "Gallery", "Private Events", "Visit"];
  for (const label of hops) {
    const before = seen.length;
    // Scroll first, so pinned and split sections are live before we leave them.
    await page.evaluate(() => {
      document.documentElement.style.setProperty("scroll-behavior", "auto", "important");
      window.scrollTo(0, 1500);
    });
    await page.waitForTimeout(500);
    await page.click(`header nav a:has-text("${label}")`).catch(() => {
      fail.push(`navigation: could not click "${label}" — the previous page may have crashed`);
    });
    await page.waitForTimeout(1400);
    for (const e of seen.slice(before)) fail.push(`navigating to "${label}": ${e}`);
  }

  // Home again (the pinned section lives there), then browser back.
  const before = seen.length;
  await page.click('header a[aria-label*="home"]').catch(() => {});
  await page.waitForTimeout(1600);
  await page.goBack({ waitUntil: "networkidle" }).catch(() => {});
  await page.waitForTimeout(1400);
  for (const e of seen.slice(before)) fail.push(`navigating home / back: ${e}`);

  await page.close();
}

// ── reduced motion: everything must still be visible ──────────────────────
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll("[data-reveal], [data-wolf], [data-wren], [data-sun]")]
      .filter((e) => +getComputedStyle(e).opacity < 0.9)
      .map((e) => e.tagName + "." + String(e.className).slice(0, 30)),
  );
  for (const h of hidden) fail.push(`reduced-motion: still hidden — ${h}`);
  await page.close();
}

// ── every off-site link still resolves ────────────────────────────────────
for (const url of external) {
  try {
    let r = await fetch(url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(15000) });
    if (r.status === 405 || r.status === 403) {
      r = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(15000) });
    }
    if (r.status >= 400) warn.push(`external ${r.status} — ${url}`);
  } catch (e) {
    warn.push(`external unreachable — ${url} (${e.message})`);
  }
}

await browser.close();

const label = (n) => `${n} ${n === 1 ? "issue" : "issues"}`;
if (warn.length) {
  console.log(`\nwarnings (${warn.length})`);
  for (const w of warn) console.log(`  · ${w}`);
}
if (fail.length) {
  console.log(`\nFAILURES (${label(fail.length)})`);
  for (const f of fail) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`\nverified ${ROUTES.length} routes · ${external.size} external links · no failures`);
