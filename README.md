# Wren & Wolf

A site for [Wren & Wolf](https://www.wrenandwolf.com) — a craft cocktail bar and chef driven
kitchen sharing one address at 2 N Central Ave in Downtown Phoenix.

## The idea

Their monogram carries a **sun above it and a crescent moon below**. The brand already says
"two houses, one address": Wren pours the coffee from seven, Wolf takes the room at four. The
site says it back — **the page moves through the day as you scroll.** It opens in Wren's ivory
morning, and somewhere in the middle of the hours ribbon the lights go down and the rest of the
page belongs to Wolf: near-black, brass, ember.

Visual restraint follows Cafe Monarch — full-bleed quiet, 11px letterspaced caps, long slow
fades, enormous whitespace. The copy keeps Wren & Wolf's own sense of humour, because that is
the part no other steakhouse site has.

## Running it

```bash
npm install
npm run dev
```

The dev server takes whatever port is free — it prints the URL on start.

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server (port assigned at start, or set `PORT`) |
| `npm run build` | Production build into `.next-build`, so it never clobbers a running dev server |
| `npm start` | Serve the production build |
| `npm run verify -- <url>` | Runtime errors, failed requests, heading order, link targets, focus rings, reduced motion, client-side navigation, and whether every off-site link resolves |
| `npm run check:contrast` | Walks the whole day→night journey and asserts WCAG AA at every point |
| `npm run brand:split` | Regenerates `public/brand/*` from the source plates in `assets/brand/` |
| `npm run audit -- <url>` | Renders every route at 375/768/1024/1440 and reports overflow, small touch targets, missing alt text |
| `npm run photos:fetch` | Downloads the placeholder photography (pinned by `assets/photos/photos.lock.json`) |
| `npm run photos:grade` | Re-grades everything in `assets/photos/` into `public/photos/` |

## How the day→night transition works

`lib/palette.ts` is the whole model. The important constraint: **a light theme cannot be
interpolated into a dark one.** Halfway between ivory and near-black, the background and the
text meet at the same mid grey and the copy disappears. So the journey is two separate runs:

- `t < 0.5` — **Wren.** Ivory drifting to warm sand. Dark ink throughout.
- `t >= 0.5` — **Wolf.** Charcoal drifting to near-black. Cream ink throughout.

Nothing ever blends across `t = 0.5`; the palette *switches*. A full-screen blackout
(`.cut-veil`, driven by `--cut`) rides over that switch so it reads as the room's lights being
turned down rather than a jump cut. `npm run check:contrast` samples 1001 points across the
journey and fails the build if any of them drops below 4.5:1.

`components/Atmosphere.tsx` writes the resolved palette onto `:root` every frame and runs the
shared reveal choreography. Each page declares where it sits in the day:

```tsx
<Atmosphere from={0} to={1} flipAt={0.44} />
```

`from`/`to` are journey positions; `flipAt` is where in *that page's own scroll* the lights
should go down. On the homepage it is tuned to land inside the hours ribbon, right after
"Wolf turns the lights down."

Under `prefers-reduced-motion` the reveals, the hero timeline and the blackout are all skipped.
The palette still tracks the scroll — that is colour, not motion — and contrast holds because
the tokens never interpolate across the cut.

## Brand art

Wren & Wolf publish four plates (`assets/brand/`): an ornate W&W monogram, a crest, a strip of
four line icons, and one plate holding both a running wolf and a wren in flight.
`scripts/split-brand-art.mjs` separates them into individual assets, trims each to its own ink,
and — because the wolf and the bird overlap on the shared plate — punches the bird out of the
wolf so the two can animate independently.

Every mark is rendered as a **CSS mask over a flat fill** (`.mark`, `.plate`, `.glyph`), so the
engravings recolour with the time of day instead of staying a fixed beige.

## Deploying

`npm run build` writes to the standard `.next`, so Vercel builds it unchanged.
The dev server is the one that steps aside: `npm run dev` writes to
`.next-dev`, so a production build can never clobber a running dev server. If
you ever see 404s on chunk files after a build, that isolation has been
undone — restart the dev server.

**Indexing is closed by default.** `lib/deployment.ts` resolves the deployment
host, and only the real domain is allowed to be crawled — both as a `robots`
meta tag and in `app/robots.ts`. This build carries Wren & Wolf's name, menus
and branding while its photography is placeholder stock, so a crawlable preview
would compete with their own site in search results and misrepresent the
kitchen.

Vercel refuses to build a known-vulnerable Next.js, so keep the framework
patched — `npm audit --omit=dev` is the check that matters, since the noise in
a full audit is almost entirely build tooling. Do not add the Vercel CLI as a
project dependency; it pulls in twenty-odd vulnerable transitive packages for
no runtime benefit. Run it with `npx vercel` instead.

To take it live on the real domain, set:

    NEXT_PUBLIC_SITE_URL=https://www.wrenandwolf.com

Anything else — a `*.vercel.app` preview, a staging host, localhost — stays
`Disallow: /`. Verify after any deploy by fetching `/robots.txt`.

## Photography

**None of the photographs are Wren & Wolf's.** They publish no imagery of their own, so the site
runs on CC0 / public-domain stock from Openverse until the rooms and the food are shot properly.
CC0 was the only licence used: free commercially, no attribution, no share-alike — nothing has
to be credited or cleared. Exact sources are pinned in `assets/photos/photos.lock.json`.

Raw stock does not sit next to a champagne engraving on an ivory ground, so every image is
graded into the palette by `scripts/grade-photos.mjs`: pulled most of the way to monochrome,
then split-toned — a warm cream *multiplied* into the highlights, a deep warm brown *screened*
into the shadows. Multiply moves the lights and barely touches the darks; screen does the
opposite, so each end of the tonal range is tinted independently. Wren photos are graded up
into the ivory morning, Wolf photos down into the charcoal evening, using the same colours the
palette itself is built from. A little grain ties them to the hatching in the engravings.

`lib/photos.ts` is the catalogue and the only place a slot is defined — id, house, ratio, and
alt text. The ratio lives there rather than at the call site, so the reserved space always
matches the file on disk.

**To swap in real photography:** drop it over `assets/photos/<id>.jpg` at the same filename and
run `npm run photos:grade`. Nothing else changes and no layout moves. Delete that slot's entry
from the lockfile if you want the placeholder re-sourced instead.

The one exception is **the Bonet**. No CC0 photograph of roasted bone marrow exists — the search
returns medical imaging — so that slot stays an empty labelled frame (`components/Frame.tsx`).
It is the only dish on the site with no stand-in, which suits a thing their own menu says
belongs in a museum.

## Structure

```
app/
  page.tsx              home — the full day→night journey
  menus/                breakfast · lunch · brunch · dinner · drinks
  trophy-room/          the cocktail programme
  private-events/       group dining and buyouts
  gallery/              the rooms (photography slots)
  visit/                hours, address, parking
components/
  Atmosphere.tsx        palette engine + reveal choreography
  Photo.tsx             a graded photograph, ratio from the catalogue
  Frame.tsx             an empty slot, for the one dish with no stand-in
  Hero.tsx              the animated wolf-and-wren scene
  HoursRibbon.tsx       the hinge: sun sets, moon rises, lights go down
  Bonet.tsx             the pinned showpiece
  Nav.tsx  Footer.tsx  MenuNav.tsx  Frame.tsx  ui.tsx
lib/
  palette.ts            the day→night model
  photos.ts             the photography catalogue
  site.ts               all content: hours, links, every menu
  wolf-rig.json         where the wolf's legs hinge
```

## Content

`lib/site.ts` holds every dish, price, cocktail, wine and beer, transcribed from Wren & Wolf's
own current PDFs. The kitchen changes the menu often — editing that one file updates the menus
page, the homepage highlights and the Trophy Room together.

Reservations go to their existing OpenTable listing, group dining to TripleSeat, and online
ordering to Toast. Nothing is re-platformed.
