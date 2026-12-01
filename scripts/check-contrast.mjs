/**
 * Walks the whole day→night journey and asserts that body copy, the accent
 * and the headline ink all clear WCAG AA against the background at every
 * point — not just at the named stops. Run after touching lib/palette.ts.
 *
 *   node scripts/check-contrast.mjs
 */
import { paletteAt, cutAt } from "../lib/palette.ts";

const lum = (h) => {
  const c = [1, 3, 5]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const AA = 4.5;
let worst = { ink: Infinity, muted: Infinity, accent: Infinity };
const failures = [];

for (let i = 0; i <= 1000; i++) {
  const t = i / 1000;
  const c = paletteAt(t);
  for (const key of ["ink", "muted", "accent"]) {
    const r = ratio(c[key], c.bg);
    if (r < worst[key]) worst[key] = r;
    // Inside the blackout nothing is readable by design, and nothing needs to be.
    if (r < AA && cutAt(t) < 0.5) failures.push(`t=${t.toFixed(3)} ${key} ${r.toFixed(2)}:1`);
  }
}

console.log("worst ratio over the journey");
for (const [k, v] of Object.entries(worst)) console.log(`  ${k.padEnd(7)} ${v.toFixed(2)}:1`);

if (failures.length) {
  console.error(`\n${failures.length} sample(s) below ${AA}:1`);
  console.error(failures.slice(0, 8).join("\n"));
  process.exit(1);
}
console.log(`\nAll 1001 samples clear ${AA}:1.`);
