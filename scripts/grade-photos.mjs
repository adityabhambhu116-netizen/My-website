/**
 * Grades the photography into the site's palette.
 *
 * Untreated stock will not sit next to a champagne engraving on an ivory
 * ground — it reads as a different website. Every photo is therefore pulled
 * most of the way to monochrome and then split-toned: a warm cream multiplied
 * into the highlights, a deep warm brown screened into the shadows. Multiply
 * moves the lights and barely touches the darks; screen does the opposite, so
 * together they tint each end of the range independently.
 *
 * Wren photos are graded up into the ivory morning, Wolf photos down into the
 * charcoal evening, using the same colours the palette itself is built from.
 * A little film grain on top ties them to the hatching in the engravings.
 *
 *   node scripts/grade-photos.mjs
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { PHOTOS } from "../lib/photos.ts";

const SRC = "assets/photos";
const OUT = "public/photos";
const WIDTHS = [1600, 800];

const GRADE = {
  // saturation: how much real colour survives.
  // lift/gain: black level and contrast.
  // highlight: multiplied in.  shadow: screened in.
  //
  // The Wolf grade is warm and desaturated but still properly exposed. Sinking
  // these into the page reads well for a small accent and disappears entirely
  // in the gallery, where the photographs are the content.
  wren: { saturation: 0.5, gain: 1.04, lift: 2, highlight: "#fcf9f0", shadow: "#2b2419", grain: 0.05 },
  wolf: { saturation: 0.36, gain: 1.0, lift: 8, highlight: "#f3ead6", shadow: "#1b1710", grain: 0.07 },
};

const solid = (hex, w, h) =>
  sharp({ create: { width: w, height: h, channels: 3, background: hex } }).png().toBuffer();

const grain = async (w, h, strength) =>
  sharp({ create: { width: w, height: h, channels: 3, background: "#808080", noise: { type: "gaussian", mean: 128, sigma: 26 } } })
    .ensureAlpha(strength)
    .png()
    .toBuffer();

await mkdir(OUT, { recursive: true });

for (const p of PHOTOS) {
  const g = GRADE[p.house];
  const [rw, rh] = p.ratio;

  for (const w of WIDTHS) {
    const h = Math.round((w * rh) / rw);

    // Desaturate and set the contrast before anything is tinted, so the
    // split-tone lands on a predictable tonal range.
    const graded = await sharp(`${SRC}/${p.id}.jpg`)
      .resize(w, h, { fit: "cover", position: "attention" })
      .modulate({ saturation: g.saturation })
      .linear(g.gain, g.lift)
      .toColourspace("srgb")
      .toBuffer();

    await sharp(graded)
      .composite([
        { input: await solid(g.highlight, w, h), blend: "multiply" },
        { input: await solid(g.shadow, w, h), blend: "screen" },
        { input: await grain(w, h, g.grain), blend: "overlay" },
      ])
      .webp({ quality: 82, effort: 5 })
      .toFile(`${OUT}/${p.id}-${w}.webp`);
  }
  console.log(`${p.id.padEnd(14)} ${p.house.padEnd(5)} ${p.ratio.join(":")}`);
}
console.log(`\n${PHOTOS.length} photos × ${WIDTHS.length} sizes → ${OUT}/`);
