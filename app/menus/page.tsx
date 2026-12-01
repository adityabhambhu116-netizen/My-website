import type { Metadata } from "next";
import Atmosphere from "@/components/Atmosphere";
import MenuNav from "@/components/MenuNav";
import Photo from "@/components/Photo";
import { Course, Dish, Display, Eyebrow, PageHead, Prose, Rule, Section } from "@/components/ui";
import { BEER, COCKTAILS, DISCLAIMER, MENUS, SITE, WINE, balanceCourses } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menus",
  description:
    "Breakfast, lunch, brunch and dinner at Wren & Wolf in Downtown Phoenix — plus the Trophy Room cocktail list, wine by the glass and local beer.",
};

/** One dish from each service, to break up four long lists. */
const MENU_PHOTO: Record<string, string> = {
  breakfast: "pastry",
  lunch: "avocado-toast",
  brunch: "breakfast",
  dinner: "oysters",
};

export default function MenusPage() {
  return (
    <>
      <Atmosphere from={0.04} to={1} flipAt={0.62} />

      <PageHead
        eyebrow="Wren by day · Wolf by night"
        title="The menus"
        intro="Four services, one kitchen. Everything below is current at time of writing — this is a chef driven concept and the menu changes often, which is the whole point."
        glyph="sun"
      />

      <div className="relative">
        <MenuNav />

        {MENUS.map((menu) => (
        <Section key={menu.id} id={menu.id} label={`${menu.title} menu`}>
          <div className="mb-20 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <div>
              <Eyebrow glyph={menu.house === "wren" ? "sun" : "moon"}>
                {menu.house === "wren" ? "Wren" : "Wolf"} · {menu.when}
              </Eyebrow>
              <Display size="xl">{menu.title}</Display>
            </div>
            <div className="lg:pt-16">
              <Prose>{menu.blurb}</Prose>
              {MENU_PHOTO[menu.id] && (
                // Capped: at full column width a portrait photo runs taller
                // than the title beside it and opens a hole in the header.
                <Photo id={MENU_PHOTO[menu.id]} caption={false} className="mt-12 max-w-[420px]" drift={16} />
              )}
            </div>
          </div>

          <Rule className="mb-20" accent />

          <div className="grid gap-x-24 lg:grid-cols-2">
            {balanceCourses(menu.courses).map((column, index) => (
              <div key={index}>
                {column.map((course) => (
                  <Course key={course.title} title={course.title} kicker={course.kicker}>
                    {course.items.map((d) => (
                      <Dish key={d.name + d.price} {...d} />
                    ))}
                  </Course>
                ))}
              </div>
            ))}
          </div>
          </Section>
        ))}
      </div>

      {/* ── Drinks ─────────────────────────────────────────────── */}
      <Section id="drinks" label="Drinks">
        <Eyebrow glyph="martini">Trophy Room · the bar within the bar</Eyebrow>
        <Display size="xl">Drinks</Display>
        <Rule className="my-14" accent />

        <div className="grid gap-x-24 lg:grid-cols-2">
          <div>
            <Course title={COCKTAILS.light.title} kicker={`All ${COCKTAILS.light.price}`}>
              {COCKTAILS.light.items.map((c) => (
                <Dish key={c.name} name={c.name} note={c.note} price={COCKTAILS.light.price} />
              ))}
            </Course>
            <Course title="Beer" kicker="Arizona, mostly">
              {BEER.map((b, i) => (
                <Dish key={b.name + i} name={b.name} note={b.note} price={b.price} />
              ))}
            </Course>
          </div>
          <div>
            <Course title={COCKTAILS.serious.title} kicker={`All ${COCKTAILS.serious.price}`}>
              {COCKTAILS.serious.items.map((c) => (
                <Dish key={c.name} name={c.name} note={c.note} price={COCKTAILS.serious.price} />
              ))}
            </Course>
            <Course title="Wine by the glass" kicker="Glass / bottle">
              {WINE.map((w, i) => (
                <Dish key={w.name + i} name={w.name} note={w.note} price={w.price} />
              ))}
            </Course>
          </div>
        </div>

        <div className="mt-20 grid gap-x-24 gap-y-10 lg:grid-cols-[0.9fr_1fr] lg:items-end">
          <Photo id="backbar" caption={false} drift={18} />
          <p className="max-w-[70ch] text-xs leading-relaxed text-[var(--muted)]">{DISCLAIMER}</p>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <a href={SITE.reservations} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Reserve a table
          </a>
          <a href={SITE.order} target="_blank" rel="noopener noreferrer" className="btn">
            Order coffee &amp; lunch
          </a>
        </div>
      </Section>
    </>
  );
}
