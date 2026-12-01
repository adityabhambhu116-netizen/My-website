/**
 * Wren & Wolf ship their brand art as combined plates. The site animates the
 * wolf and the wren independently, so this splits the plate into separate
 * assets and trims every mark to its own ink. Run once; re-run if the source
 * art in assets/brand/ is ever replaced.
 *
 *   node scripts/split-brand-art.mjs
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "assets/brand";
const OUT = "public/brand";
const ALPHA = 110;

async function alphaMap(file) {
  const img = sharp(file).ensureAlpha();
  const { width, height } = await img.metadata();
  const raw = await img.raw().toBuffer();
  return { width, height, at: (x, y) => raw[(y * width + x) * 4 + 3] > ALPHA };
}

/**
 * Bounding box of the real artwork. The plates carry a few stray specks near
 * their edges, so a row or column only counts as ink once it holds MIN_INK
 * pixels — otherwise the box stretches to the full canvas.
 */
const DEFAULT_MIN_INK = 4;

function bbox({ width, height, at }, region = {}) {
  const { x0 = 0, y0 = 0, x1 = width, y1 = height, skip, minInk = DEFAULT_MIN_INK } = region;
  const cols = new Int32Array(width);
  const rows = new Int32Array(height);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      if (!at(x, y)) continue;
      if (skip && skip(x, y)) continue;
      cols[x]++;
      rows[y]++;
    }
  }
  const span = (counts, from, to) => {
    let lo = -1, hi = -1;
    for (let i = from; i < to; i++) if (counts[i] >= minInk) { lo = i; break; }
    for (let i = to - 1; i >= from; i--) if (counts[i] >= minInk) { hi = i; break; }
    return [lo, hi];
  };
  const [left, right] = span(cols, x0, x1);
  const [top, bottom] = span(rows, y0, y1);
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

const write = (file, box, out) =>
  sharp(file).extract(box).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/${out}.webp`);

await mkdir(OUT, { recursive: true });

// ── characters: a wren in flight above a running wolf ──────────────────────
const chars = `${SRC}/characters.png`;
const cm = await alphaMap(chars);

// The bird sits alone in the upper-middle. Find the clear row between its
// lowest feather and the wolf's back by scanning the column band that only
// the bird occupies — the wolf's ears reach left of x=620, its tail right of
// x=1000, so 620..1000 sees the bird and nothing else until the back appears.
let gap = 0;
let sawBird = false;
for (let y = 0; y < 420; y++) {
  let ink = 0;
  for (let x = 620; x < 1000; x++) if (cm.at(x, y)) ink++;
  if (ink > 0) sawBird = true;
  else if (sawBird) { gap = y; break; }
}
if (!gap) throw new Error("could not separate the wren from the wolf");

const wren = bbox(cm, { x0: 500, x1: 1000, y1: gap });

// Everything the bird occupies, with a little air, so the wolf never inherits
// a stray wingtip. A higher ink threshold keeps the plate's edge specks from
// stretching the wolf's box to the full canvas.
const PAD = 8;
const birdZone = {
  left: wren.left - PAD,
  top: 0,
  right: wren.left + wren.width + PAD,
  bottom: gap + PAD,
};
const inBird = (x, y) =>
  x >= birdZone.left && x <= birdZone.right && y >= birdZone.top && y <= birdZone.bottom;

const wolf = bbox(cm, { skip: inBird, minInk: 12 });

await write(chars, wren, "wren");

// Extracting the wolf's box re-includes the bird's lower half, so punch it
// back out with a dest-out composite in the box's own coordinates.
const cut = {
  left: Math.max(0, birdZone.left - wolf.left),
  top: Math.max(0, birdZone.top - wolf.top),
};
const cutW = Math.min(birdZone.right - birdZone.left + 1, wolf.width - cut.left);
const cutH = Math.min(birdZone.bottom - birdZone.top + 1 - wolf.top, wolf.height - cut.top);

await sharp(chars)
  .extract(wolf)
  .composite(
    cutW > 0 && cutH > 0
      ? [{
          input: {
            create: { width: cutW, height: cutH, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 1 } },
          },
          left: cut.left,
          top: cut.top,
          blend: "dest-out",
        }]
      : [],
  )
  .webp({ quality: 92, alphaQuality: 100 })
  .toFile(`${OUT}/wolf.webp`);

// ── icons: oyster · sun · martini · moon, in one strip ─────────────────────
const icons = `${SRC}/icons.png`;
const im = await alphaMap(icons);
const columns = [];
let run = null;
for (let x = 0; x < im.width; x++) {
  let ink = false;
  for (let y = 0; y < im.height; y++) if (im.at(x, y)) { ink = true; break; }
  if (ink) run = run ? [run[0], x] : [x, x];
  else if (run) { if (run[1] - run[0] > 20) columns.push(run); run = null; }
}
if (run && run[1] - run[0] > 20) columns.push(run);

const NAMES = ["oyster", "sun", "martini", "moon"];
if (columns.length !== NAMES.length) {
  throw new Error(`expected ${NAMES.length} icons, found ${columns.length}`);
}
for (const [i, [a, b]] of columns.entries()) {
  await write(icons, bbox(im, { x0: a, x1: b + 1 }), NAMES[i]);
}

// ── monogram and crest, trimmed to their own ink ───────────────────────────
for (const [file, out] of [["monogram.png", "monogram"], ["wordmark.png", "wordmark"]]) {
  const m = await alphaMap(`${SRC}/${file}`);
  await write(`${SRC}/${file}`, bbox(m), out);
}

const report = await Promise.all(
  ["wren", "wolf", "oyster", "sun", "martini", "moon", "monogram", "wordmark"].map(async (n) => {
    const { width, height } = await sharp(`${OUT}/${n}.webp`).metadata();
    return `${n.padEnd(10)} ${width}x${height}  (${(width / height).toFixed(3)})`;
  }),
);
console.log(report.join("\n"));
