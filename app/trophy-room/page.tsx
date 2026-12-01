import type { Metadata } from "next";
import Link from "next/link";
import Atmosphere from "@/components/Atmosphere";
import Photo from "@/components/Photo";
import { Course, Dish, Display, Eyebrow, PageHead, Prose, Rule, Section } from "@/components/ui";
import { BEER, COCKTAILS, SITE, WINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trophy Room",
  description:
    "The Trophy Room at Wren & Wolf — named the best cocktail bar in Phoenix. Two lists: approachable, and seriously boozy.",
};

export default function TrophyRoomPage() {
  return (
    <>
      <Atmosphere from={0.62} to={0.98} />

      <PageHead
        eyebrow="The bar within the bar"
        title="Trophy Room"
        intro="Named the best cocktail bar in Phoenix, and the drinks are named like they know it. Two lists — one you can order from without thinking, one you cannot."
        glyph="martini"
      />

      <Section label="Cocktails" tight>
        <div className="grid gap-x-24 gap-y-4 lg:grid-cols-2">
          <div>
            <Course title={COCKTAILS.light.title} kicker={`Every one of them $${COCKTAILS.light.price}`}>
              {COCKTAILS.light.items.map((c) => (
                <Dish key={c.name} name={c.name} note={c.note} />
              ))}
            </Course>
          </div>
          <div>
            <Course title={COCKTAILS.serious.title} kicker={`Every one of them $${COCKTAILS.serious.price}`}>
              {COCKTAILS.serious.items.map((c) => (
                <Dish key={c.name} name={c.name} note={c.note} />
              ))}
            </Course>
          </div>
        </div>
      </Section>

      {/* A quiet pull-quote to break the lists up. */}
      <Section label="On the room" tight>
        <div className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1fr_0.9fr]">
          <Photo id="backbar" caption={false} drift={-20} />
          <div>
            <span aria-hidden="true" data-reveal="scale" className="glyph glyph-martini mb-10 block w-10" />
            <Display size="md">Rich materials, low light, and something on the wall watching you order.</Display>
          </div>
        </div>
      </Section>

      <Section label="Wine and beer">
        <div className="grid gap-x-24 gap-y-4 lg:grid-cols-2">
          <div>
            <Course title="Wine by the glass" kicker="Glass / bottle">
              {WINE.map((w, i) => (
                <Dish key={w.name + i} name={w.name} note={w.note} price={w.price} />
              ))}
            </Course>
          </div>
          <div>
            <Course title="Beer" kicker="Arizona, mostly">
              {BEER.map((b, i) => (
                <Dish key={b.name + i} name={b.name} note={b.note} price={b.price} />
              ))}
            </Course>
          </div>
        </div>

        <Photo id="bar" caption={false} className="mt-20" />

        <Rule className="my-16" accent />

        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Prose>
            The full bar programme, wine dinners and takeovers live on the Trophy Room&apos;s own site.
            Walk-ins are welcome at the bar; the dining room takes reservations.
          </Prose>
          <div className="flex flex-wrap gap-4">
            <a href={SITE.reservations} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Reserve
            </a>
            <a href={SITE.trophyRoom} target="_blank" rel="noopener noreferrer" className="btn">
              Trophy Room site
            </a>
            <Link href="/menus#dinner" className="btn">Dinner menu</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
