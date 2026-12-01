/**
 * The day→night palette.
 *
 * Wren & Wolf's monogram carries a sun above it and a crescent moon below —
 * the brand already says "one address, two houses." The site says it back by
 * moving through the day as you scroll.
 *
 * The important constraint: a light theme cannot be *interpolated* into a dark
 * one. Halfway between ivory and near-black, the background and the text meet
 * at the same mid grey and the copy disappears. So the journey is two separate
 * light-safe and dark-safe runs with a hard switch between them, and the
 * switch itself is covered by a blackout — the room's lights going down, which
 * is exactly what that moment on the page is about.
 *
 * t < 0.5  → Wren. Ivory drifting to warm sand; dark ink throughout.
 * t >= 0.5 → Wolf. Charcoal drifting to near-black; cream ink throughout.
 *
 * Every stop below is checked at 4.5:1 or better for muted body copy and for
 * the accent, which carries prices and small caps.
 */
export type Stop = {
  at: number;
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  mark: string;
};

/** The instant the room changes hands. */
export const CUT = 0.5;

/** Half-width, in journey units, of the blackout that hides the switch. */
const CUT_BAND = 0.03;

export const STOPS: Stop[] = [
  {
    at: 0, // 7am. Light through the Central Ave glass.
    bg: "#f7f4ec",
    surface: "#fffdf7",
    ink: "#1a1815",
    muted: "#6f6757",
    line: "#ded7c4",
    accent: "#8b6a35",
    mark: "#c9c0a4",
  },
  {
    at: CUT - 0.0001, // Late afternoon. Warmer, lower, but still daylight.
    bg: "#ece5d4",
    surface: "#f5efe1",
    ink: "#221e18",
    muted: "#6b6250",
    line: "#d3cab4",
    accent: "#7d5f2e",
    mark: "#bdb193",
  },
  {
    at: CUT, // The lights come down.
    bg: "#14120f",
    surface: "#1b1815",
    ink: "#efe9da",
    muted: "#a39b89",
    line: "#2e2a24",
    accent: "#c39a5c",
    mark: "#6b6049",
  },
  {
    at: 1, // Last seating, eleven on a Saturday.
    bg: "#08080a",
    surface: "#101012",
    ink: "#f2ede0",
    muted: "#9c9484",
    line: "#262320",
    accent: "#b58f58",
    mark: "#6f6449",
  },
];

const hex = (c: string): [number, number, number] => [
  parseInt(c.slice(1, 3), 16),
  parseInt(c.slice(3, 5), 16),
  parseInt(c.slice(5, 7), 16),
];

const toHex = (n: number) => Math.round(n).toString(16).padStart(2, "0");

function mix(a: string, b: string, t: number) {
  const [r1, g1, b1] = hex(a);
  const [r2, g2, b2] = hex(b);
  return `#${toHex(r1 + (r2 - r1) * t)}${toHex(g1 + (g2 - g1) * t)}${toHex(b1 + (b2 - b1) * t)}`;
}

const KEYS = ["bg", "surface", "ink", "muted", "line", "accent", "mark"] as const;

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Resolve the palette at a point in the journey (0 = morning, 1 = night). */
export function paletteAt(t: number): Record<string, string> {
  const p = clamp01(t);
  // Never blend across the cut: pick the run this point belongs to first.
  const run = p < CUT ? STOPS.slice(0, 2) : STOPS.slice(2);
  const [lo, hi] = run;
  const k = clamp01((p - lo.at) / (hi.at - lo.at || 1));
  const out: Record<string, string> = {};
  for (const key of KEYS) out[key] = mix(lo[key], hi[key], k);
  return out;
}

/**
 * Opacity of the blackout that covers the switch, 0 either side of the cut and
 * 1 at it. Nothing needs to stay legible while this is up.
 */
export function cutAt(t: number) {
  return clamp01(1 - Math.abs(clamp01(t) - CUT) / CUT_BAND);
}

/** How lit the room is after dark — drives the ember glow. 0 by day. */
export function veilAt(t: number) {
  return clamp01((clamp01(t) - CUT) / (1 - CUT));
}

/**
 * Map a page's own scroll (0→1) onto the journey, placing the cut at a chosen
 * point in the page. Pages that never cross the cut just interpolate.
 */
export function journeyAt(q: number, from: number, to: number, flipAt?: number) {
  const p = clamp01(q);
  const crosses = (from < CUT) !== (to < CUT);
  if (!crosses || flipAt === undefined || flipAt <= 0 || flipAt >= 1) {
    return from + (to - from) * p;
  }
  return p < flipAt
    ? from + (CUT - from) * (p / flipAt)
    : CUT + (to - CUT) * ((p - flipAt) / (1 - flipAt));
}
