# Wren & Wolf — Design System (Master)

Global source of truth. Page-specific overrides, if any, live in `pages/<page>.md`
and win over anything here.

The database search that seeded this file returned generic restaurant/marketplace
defaults that did not fit the brief; what follows is the system as actually built and
verified against the codebase.

---

## 1. The organising idea

The monogram carries a **sun above** and a **crescent moon below**. Wren is the daytime
house (coffee bar, breakfast, lunch); Wolf is the evening house (steakhouse, cocktails,
taxidermy). Every design decision serves that duality:

> **The page moves through the day as you scroll.**

Restraint is borrowed from Cafe Monarch — quiet full-bleed compositions, thin
letterspaced caps, long fades, generous whitespace. Voice is Wren & Wolf's own, which is
dry and funny, and is kept intact.

---

## 2. Colour — the day→night journey

Defined in `lib/palette.ts`. Two runs, never blended across the midpoint.

### Wren (t 0 → 0.4999)

| Token | Dawn `t=0` | Late afternoon `t≈0.5` |
| --- | --- | --- |
| `--bg` | `#f7f4ec` | `#ece5d4` |
| `--surface` | `#fffdf7` | `#f5efe1` |
| `--ink` | `#1a1815` | `#221e18` |
| `--muted` | `#6f6757` | `#6b6250` |
| `--line` | `#ded7c4` | `#d3cab4` |
| `--accent` | `#8b6a35` | `#7d5f2e` |
| `--mark` | `#c9c0a4` | `#bdb193` |

### Wolf (t 0.5 → 1)

| Token | Lights down `t=0.5` | Last seating `t=1` |
| --- | --- | --- |
| `--bg` | `#14120f` | `#08080a` |
| `--surface` | `#1b1815` | `#101012` |
| `--ink` | `#efe9da` | `#f2ede0` |
| `--muted` | `#a39b89` | `#9c9484` |
| `--line` | `#2e2a24` | `#262320` |
| `--accent` | `#c39a5c` | `#b58f58` |
| `--mark` | `#6b6049` | `#6f6449` |

**Rule: never interpolate a light palette into a dark one.** Midway, background and text
converge on the same mid grey and the copy vanishes. The palette *switches* at `t = 0.5`;
a full-screen blackout (`--cut`, `.cut-veil`) covers the switch so it reads as the room's
lights going down.

Worst measured contrast across 1001 samples of the journey: **ink 13.2:1, muted 4.79:1,
accent 4.51:1.** Enforced by `npm run check:contrast` — run it after touching the palette.

`--mark` tints the engraved brand art. `--veil` (0 by day, 1 at night) drives the ember glow.

---

## 3. Typography

| Role | Family | Usage |
| --- | --- | --- |
| Display | **Bodoni Moda** | Headlines, dish names, prices in display, the crest moments |
| Editorial | **Cormorant Garamond** | Body prose ≥18px, menu descriptions, pull quotes |
| Interface | **Jost** | Nav, eyebrows, labels, prices, buttons, small body |

Bodoni's high contrast is what makes the page feel expensive; it is also why it needs
size-dependent leading. Never use one leading value across all display sizes:

| Size | Clamp | Leading |
| --- | --- | --- |
| `sm` | `clamp(1.75rem, 3.2vw, 2.75rem)` | `1.16` |
| `md` | `clamp(2.25rem, 5vw, 4rem)` | `1.08` |
| `lg` | `clamp(2.75rem, 7vw, 6rem)` | `1.00` |
| `xl` | `clamp(3.5rem, 12vw, 11rem)` | `0.94` |

`.u-label` — Jost, 11px, `0.22em` tracking, uppercase. Tighten to `0.14em` under `sm`
where five items must share a row.

`.u-prose` — Cormorant, `clamp(1.125rem, 1.5vw, 1.375rem)`, `1.62`, max `62ch`.

Cormorant is too light below ~18px; anything smaller uses Jost.

---

## 4. Space

Spacious. `--shell: clamp(1.25rem, 5vw, 6rem)` is the page gutter.

| Use | Value |
| --- | --- |
| Section (standard) | `clamp(6rem, 16vh, 12rem)` vertical |
| Section (tight) | `clamp(4rem, 9vh, 7rem)` vertical |
| Page head | `clamp(9rem, 22vh, 15rem)` top |
| Max content width | `1600px` |
| Menu columns gap | `6rem` |

---

## 5. Motion

Easing is `expo.out` / `cubic-bezier(0.16, 1, 0.3, 1)` almost everywhere. Slow and
decelerating, never bouncy — luxury reads as patience.

| Moment | Behaviour |
| --- | --- |
| Reveal | opacity + 34px rise, 1.1s `expo.out`, `once: true`, trigger at `top 88%` |
| Hairlines | `scaleX` 0→1 over 1.4s from the left |
| Hero | wolf runs in from `-118%` over 2.4s and decelerates; wren arcs in on a motion path with a wingbeat squash; headline splits to lines/words/chars and rises |
| Ribbon | hours track scrubs horizontally; sun sets and moon rises in the same slot |
| Bonet | pinned for `+=170%`, vitrine frame opens, label reads out line by line |
| Palette | no scrub — tracks scroll exactly, so the blackout stays on top of the switch it covers |
| Hover | 300–420ms; buttons wipe a fill upward, links draw an underline left-to-right |

**Split text to `lines,words,chars`, never `lines,chars`** — char-only splitting makes every
character an inline-block and the browser breaks words mid-word.

`prefers-reduced-motion` disables the hero timeline, all reveals, the pin and the blackout.
The palette still follows the scroll.

---

## 6. Brand art

Four source plates in `assets/brand/`; `npm run brand:split` produces the individual
assets. Every mark renders as a **CSS mask over `var(--mark)`** so it recolours with the
hour — never as an `<img>`.

| Class | Asset | Ratio |
| --- | --- | --- |
| `.plate-wolf` | `wolf.webp` | 1638 / 697 |
| `.plate-wren` | `wren.webp` | 320 / 295 |
| `.glyph-sun` | `sun.webp` | 265 / 257 |
| `.glyph-moon` | `moon.webp` | 197 / 202 |
| `.glyph-oyster` | `oyster.webp` | 401 / 182 |
| `.glyph-martini` | `martini.webp` | 162 / 303 |
| `.mark-monogram` | `monogram.webp` | 1152 / 1243 |
| `.mark-crest` | `wordmark.webp` | 1227 / 1295 |

No emoji, and no third-party icon set — the four house glyphs are the icon language.

---

## 7. Photography

All placeholder, all CC0, none of it theirs. Graded into the palette rather than used raw —
untreated stock reads as a different website next to the engravings.

| | Wren | Wolf |
| --- | --- | --- |
| Saturation | `0.50` | `0.36` |
| Gain / lift | `1.04` / `+2` | `1.00` / `+8` |
| Highlight (multiply) | `#fcf9f0` | `#f3ead6` |
| Shadow (screen) | `#2b2419` | `#1b1710` |
| Grain | `0.05` | `0.07` |

Rules:

- Never place an ungraded photograph. Run it through `npm run photos:grade`.
- Ratios live in `lib/photos.ts`, not at the call site, so a swap cannot move the layout.
- Wolf photos stay **properly exposed**. Sinking them into the page looks right for a single
  accent and makes a gallery unreadable.
- Every photo carries real alt text describing what is in it, not what it is for.
- Nothing is captioned in a way that claims it is Wren & Wolf's own food.

## 8. Where the lights go down

Each page names its own `flipAt` — the point in its scroll where the day→night
cut lands. It is a scene change, so it belongs on a section boundary and on
content that gains from the drama, never mid-paragraph and never on anything
practical.

| Page | Lands on |
| --- | --- |
| Home | Wolf — evenings |
| Menus | Dinner |
| Gallery | Wolf |
| Private events | Occasions |
| Visit | Reserve |
| Trophy Room | never — it opens at night |

Visit is the instructive one. The cut originally landed on "Getting here" and
dimmed the address, the directions button and the map — on the page someone
opens when they are trying to find the door. It now lands on the closing
invitation instead, and everything practical stays lit.

After changing any page's length, re-check where its cut falls.

## 9. GSAP and React: the two DOM traps

GSAP mutates the DOM underneath React. Two of its features move nodes React
believes it owns, and both throw `NotFoundError: Failed to execute 'removeChild'`
on the visitor's **first client-side navigation** — never on a fresh page load,
which is why this class of bug survives a page-by-page check.

**ScrollTrigger `pin`** wraps its target in a `.pin-spacer`, reparenting it.
Never pin a component's outermost element — give it a plain wrapper that GSAP
never touches, so React always has a node it can genuinely remove.

**SplitText** replaces the element's innerHTML, destroying the text node React
created. Reverting does not help: revert writes innerHTML again and produces a
*new* node React has never seen. Render any split text through
`components/SplitLine.tsx`, which hands it over as innerHTML so React creates
no child fiber for it.

Neither is fixable from `useEffect` cleanup — React runs DOM deletion before
passive effect cleanup, so the unwinding always loses the race. The fix has to
be structural.

`npm run verify` walks the site by clicking, not by loading, and covers both.

## 10. Non-negotiables

- Every interactive element is at least **44px tall**. Small text links get `.tap`.
- Contrast holds at **every point** of the journey, not only at the stops.
- No horizontal page scroll at 375 / 768 / 1024 / 1440. Wide things (the hours ribbon,
  the menu tabs) scroll inside their own clipped container.
- Focus rings stay visible: `2px solid var(--accent)`, `3px` offset.
- Photography is graded into the palette before it is placed, never dropped in raw.
- Prices carry a `$`, set in Jost with tabular numerals, in `--accent`.
- Menu content lives only in `lib/site.ts`.

Verify with `node scripts/audit.mjs` and `npm run check:contrast`.
