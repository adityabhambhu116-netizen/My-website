/**
 * Cuts the running wolf engraving into an animatable rig so the hero can
 * actually run instead of sliding.
 *
 * Why this particular set of cuts: the plate is hatched line work, and its
 * legs stay fused to the belly all the way down, so per-limb cutouts tear at
 * the joints. Two facts about the artwork make a clean rig possible instead:
 *
 *   1. Below y=470 there is a column of empty space at x 873..929 separating
 *      the forequarters from the hindquarters. Splitting there cuts through
 *      no artwork at all.
 *   2. The legs are driven with skewX, not rotation. skewX offsets x in
 *      proportion to the distance from the transform origin and never moves a
 *      pixel vertically — so with the origin on the horizontal cut, the seam
 *      is stationary by construction. No gap is possible.
 *
 * Every piece is emitted at full plate size with the rest transparent, so the
 * three layers stack with no positioning maths and cannot drift out of
 * register.
 *
 *   node scripts/rig-wolf.mjs
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const SRC = "public/brand/wolf.webp";
const OUT = "public/brand";

const SEAM = 470;   // horizontal cut: body above, legs below
const SPLIT = 900;  // vertical cut through the empty corridor at x 873..929
/**
 * The pieces overlap across the seam. Butt-jointed, each mask antialiases its
 * own edge and the two half-covered rows sum to less than one, which shows as
 * a hairline straight across the wolf. Overlapping costs nothing — both
 * layers paint the same flat colour — and the body is drawn last, so it hides
 * the join outright.
 */
const OVERLAP = 10;

const base = sharp(SRC).ensureAlpha();
const { width: W, height: H } = await base.metadata();
const raw = await base.raw().toBuffer();

// Refuse to run if the corridor the split depends on is not actually empty —
// this is the one assumption that would fail silently if the art changed.
for (let y = SEAM; y < H; y++) {
  for (let x = SPLIT - 12; x <= SPLIT + 12; x++) {
    if (raw[(y * W + x) * 4 + 3] > 90) {
      throw new Error(`the split corridor is not clear at (${x},${y}) — re-run the probe before changing SPLIT`);
    }
  }
}

const piece = async (name, keep) => {
  const buf = Buffer.from(raw);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) if (!keep(x, y)) buf[(y * W + x) * 4 + 3] = 0;
  }
  await sharp(buf, { raw: { width: W, height: H, channels: 4 } })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(`${OUT}/${name}.webp`);
};

await piece("wolf-body", (_x, y) => y < SEAM + OVERLAP);
await piece("wolf-fore", (x, y) => y >= SEAM - OVERLAP && x < SPLIT);
await piece("wolf-hind", (x, y) => y >= SEAM - OVERLAP && x >= SPLIT);

const rig = {
  plate: { w: W, h: H },
  /** Where the legs hinge, as a fraction of the plate — the skew origin. */
  seam: +(SEAM / H).toFixed(4),
  split: +(SPLIT / W).toFixed(4),
};
await writeFile("lib/wolf-rig.json", JSON.stringify(rig, null, 2) + "\n");
console.log(`plate ${W}x${H}  seam ${(rig.seam * 100).toFixed(2)}%  split ${(rig.split * 100).toFixed(2)}%`);
