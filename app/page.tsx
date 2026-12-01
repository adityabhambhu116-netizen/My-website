import Link from "next/link";
import Photo from "@/components/Photo";
import Atmosphere from "@/components/Atmosphere";
import Hero from "@/components/Hero";
import Bonet from "@/components/Bonet";
import HoursRibbon from "@/components/HoursRibbon";
import { Display, Eyebrow, Prose, Rule, Section } from "@/components/ui";
import { COCKTAILS, SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Atmosphere from={0} to={1} flipAt={0.44} />

      <Hero />

      {/* ── Two houses ─────────────────────────────────────────── */}
      <Section id="about" label="About Wren & Wolf">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span
              data-reveal="scale"
              className="mark mark-crest block w-full max-w-[440px]"
              role="img"
              aria-label="Wren & Wolf crest — a wolf's head beneath a wren in flight, flanked by a sun and a moon"
            />
          </div>

          <div>
            <Eyebrow>Two houses. One address.</Eyebrow>
            <Display size="lg" className="max-w-[13ch]">
              The room changes hands at four.
            </Display>
            <Rule className="my-12 max-w-[380px]" accent />

            <Prose className="mb-8">
              Welcome to the Downtown Phoenix hotspot blending a craft cocktail bar and a chef driven
              kitchen into one distinct dining experience. At night, gather your pack and join us at{" "}
              <strong className="font-normal" style={{ color: "var(--accent)" }}>Wolf</strong> — a vibrant
              dinner setting full of striking design, rich materials and taxidermy. We are steps from the
              AZ Federal Theater and PHX Arena, which makes us the right answer before a show and the
              better answer after one.
            </Prose>

            <Prose>
              For the early birds, make your morning coffee and a fresh baked pastry at{" "}
              <strong className="font-normal" style={{ color: "var(--accent)" }}>Wren</strong> part of the
              daily ritual, or join the Valley&apos;s other movers and shakers for a power meeting over
              breakfast. From inventive steakhouse fare to thoughtfully elevated comfort food, Wren &amp;
              Wolf is redefining dining in Downtown Phoenix.
            </Prose>

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <div data-reveal>
                <span aria-hidden="true" className="glyph glyph-sun mb-4 block w-8" />
                <h3 className="u-display mb-3 text-2xl leading-[1.2]">Wren, 7am</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  Coffee bar, pastries, a two egg breakfast and the best smashburger downtown. Weekdays
                  7 – 3, brunch on the weekend.
                </p>
              </div>
              <div data-reveal data-reveal-delay="0.12">
                <span aria-hidden="true" className="glyph glyph-moon mb-4 block w-6" />
                <h3 className="u-display mb-3 text-2xl leading-[1.2]">Wolf, 4pm</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  Raw bar, wild boar bolognese, a $185 Wellington and a room full of taxidermy. Last
                  seating at eleven on a Saturday.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Wren, the daylight half ─────────────────────────────── */}
      <Section id="wren" label="Wren — mornings" tight>
        <div className="grid items-end gap-x-16 gap-y-12 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <Eyebrow glyph="sun">Wren · the morning half</Eyebrow>
            <Display size="lg" className="max-w-[15ch]">
              Make it part of the ritual.
            </Display>
            <Prose className="mt-10">
              A flat white on the way in, a quiche at eleven, an avocado caesar at one. Order ahead and
              it will be waiting on the counter when you get here.
            </Prose>
            <div className="mt-12 flex flex-wrap gap-4">
              <a href={SITE.order} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                Order coffee &amp; lunch
              </a>
              <Link href="/menus#breakfast" className="btn">Breakfast menu</Link>
            </div>
          </div>
          <Photo id="coffee-bar" caption={false} drift={22} />
        </div>
      </Section>

      {/* ── The hinge: dusk ─────────────────────────────────────── */}
      <HoursRibbon />

      {/* ── Wolf, the night half ────────────────────────────────── */}
      <Section id="wolf" label="Wolf — evenings">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <Eyebrow glyph="moon">Wolf · the evening half</Eyebrow>
            <Display size="lg" className="max-w-[12ch]">
              Low light, rich materials, and something staring back.
            </Display>
            <Photo id="dining-room" caption={false} className="mt-14" drift={-18} />
          </div>
          <div className="lg:pt-24">
            <Prose className="mb-10">
              Dinner is inventive steakhouse fare with a raw bar to open it — oysters east or west,
              bluefin tartare with caviar, and a shellfish tower named for the building above us.
              Then wild boar bolognese, twelve-hour oxtail pappardelle, and a Wellington for two that
              takes long enough to order a second round.
            </Prose>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t pt-8" style={{ borderColor: "var(--line)" }}>
              {[
                ["Renaissance Tower", "$120"],
                ["Beef Wellington, for two", "$185"],
                ["Japanese A5 wagyu", "$125 / 4oz"],
                ["Lobster tagliatelle", "$58"],
              ].map(([name, price]) => (
                <div key={name} data-reveal>
                  <dt className="u-display text-xl leading-[1.2]">{name}</dt>
                  <dd className="u-label mt-1 !tracking-[0.12em]" style={{ color: "var(--accent)" }}>{price}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 flex flex-wrap gap-4">
              <Link href="/menus#dinner" className="btn btn-solid">The dinner menu</Link>
              <a href={SITE.reservations} target="_blank" rel="noopener noreferrer" className="btn">
                Reserve
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* ── The showpiece ───────────────────────────────────────── */}
      <Bonet />

      {/* ── Trophy Room ─────────────────────────────────────────── */}
      <Section id="trophy-room" label="Trophy Room">
        <Eyebrow glyph="martini">The bar within the bar</Eyebrow>
        <Display size="xl">Trophy Room</Display>
        <Rule className="my-12 max-w-[560px]" accent />

        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Prose>
              Named the best cocktail bar in Phoenix, and the cocktails are named like they know it.
              Two lists: one approachable, one serious. Nothing on either is boring.
            </Prose>
            <Photo id="bar" caption={false} className="mt-12" drift={20} />
          </div>

          <ul className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {[...COCKTAILS.serious.items.slice(0, 3), ...COCKTAILS.light.items.slice(0, 3)].map((c) => (
              <li key={c.name} data-reveal>
                <p className="u-display text-lg leading-[1.25]">{c.name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{c.note}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <Link href="/trophy-room" className="btn btn-solid">The whole list</Link>
          <a href={SITE.trophyRoom} target="_blank" rel="noopener noreferrer" className="btn">
            bestcocktailbarphoenix.com
          </a>
        </div>
      </Section>

      {/* ── Reserve ─────────────────────────────────────────────── */}
      <Section id="reserve" label="Reserve">
        <div className="text-center">
          <Eyebrow>
            <span className="mx-auto">Last seating 11pm on a Saturday</span>
          </Eyebrow>
          <Display size="xl" className="mx-auto max-w-[11ch]">
            Gather your pack.
          </Display>
          <div className="mt-14 flex flex-wrap justify-center gap-4">
            <a href={SITE.reservations} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Reserve a table
            </a>
            <a href={SITE.groupDining} target="_blank" rel="noopener noreferrer" className="btn">
              Group &amp; private dining
            </a>
            <a href={SITE.phoneHref} className="btn">{SITE.phone}</a>
          </div>
          <p className="u-label mt-14 !tracking-[0.14em]">
            {SITE.address1} · {SITE.address2}
          </p>
        </div>
      </Section>
    </>
  );
}
