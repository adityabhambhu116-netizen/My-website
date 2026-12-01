import type { Metadata } from "next";
import Atmosphere from "@/components/Atmosphere";
import { Display, Eyebrow, PageHead, Prose, Rule, Section } from "@/components/ui";
import { HOURS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Wren & Wolf, 2 N Central Ave Suite 101, Phoenix AZ 85004. Hours, parking validation, and how to find us on the corner of 1st Ave and Washington.",
};

export default function VisitPage() {
  const wren = HOURS.filter((h) => h.house === "wren");
  const wolf = HOURS.filter((h) => h.house === "wolf");

  return (
    <>
      {/* The blackout lands on "Reserve", not on "Getting here". This is the
          page someone opens when they are trying to find the door — the
          address, the directions and the map stay lit, and the lights go down
          on the closing invitation instead. */}
      <Atmosphere from={0.1} to={0.92} flipAt={0.84} />

      <PageHead
        eyebrow="Downtown Phoenix"
        title="Find us on the corner."
        intro="Ground floor of Renaissance Square, facing the intersection of 1st Avenue and Washington. Steps from the AZ Federal Theater and PHX Arena."
        glyph="sun"
      />

      <Section label="Hours">
        <div className="grid gap-x-24 gap-y-16 lg:grid-cols-2">
          <div>
            <Eyebrow glyph="sun">Wren · the morning half</Eyebrow>
            <dl>
              {wren.map((h, i) => (
                <div key={i} data-reveal className="dish">
                  <dt className="dish-name">{h.label}</dt>
                  <dd className="dish-price">{h.time}</dd>
                  <dd className="dish-note">{h.when}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <Eyebrow glyph="moon">Wolf · the evening half</Eyebrow>
            <dl>
              {wolf.map((h, i) => (
                <div key={i} data-reveal className="dish">
                  <dt className="dish-name">{h.label}</dt>
                  <dd className="dish-price">{h.time}</dd>
                  <dd className="dish-note">
                    {h.when}
                    {"note" in h && h.note ? ` · ${h.note}` : ""}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section label="Getting here">
        <div className="grid gap-x-24 gap-y-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Display size="md" className="max-w-[12ch]">
              2 N Central Avenue
            </Display>
            <Rule className="my-10 max-w-[300px]" accent />
            <address className="not-italic">
              <p className="u-prose mb-6">
                Suite 101, Phoenix, AZ 85004. {SITE.addressNote}.
              </p>
              <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                Get directions
              </a>
            </address>

            <div
              data-reveal
              className="mt-14 overflow-hidden border"
              style={{ borderColor: "var(--line)" }}
            >
              <iframe
                title="Map showing Wren & Wolf on North Central Avenue at Washington Street, Downtown Phoenix"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-112.0790%2C33.4455%2C-112.0694%2C33.4516&layer=mapnik&marker=33.44857%2C-112.07422"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-embed block h-[340px] w-full border-0 sm:h-[420px]"
              />
            </div>
          </div>

          <dl className="space-y-10">
            <div data-reveal>
              <dt className="u-label mb-3" style={{ color: "var(--accent)" }}>Parking</dt>
              <dd className="u-prose !text-base">{SITE.parking}</dd>
            </div>
            <div data-reveal>
              <dt className="u-label mb-3" style={{ color: "var(--accent)" }}>Nearby</dt>
              <dd className="u-prose !text-base">
                AZ Federal Theater and PHX Arena are both a short walk. Valley Metro Rail stops at
                Washington / Central, directly outside.
              </dd>
            </div>
            <div data-reveal>
              <dt className="u-label mb-3" style={{ color: "var(--accent)" }}>Reach us</dt>
              <dd className="u-prose !text-base">
                <a href={SITE.phoneHref} className="tap link-draw text-[var(--ink)]">{SITE.phone}</a>
                <br />
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="tap link-draw text-[var(--ink)]">
                  {SITE.instagramHandle}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section label="Reserve">
        <div className="text-center">
          <span
            aria-hidden="true"
            data-reveal="scale"
            className="mark mark-monogram mx-auto mb-12 block h-28 w-28"
          />
          <Display size="lg" className="mx-auto max-w-[12ch]">
            We&apos;ll leave the light on.
          </Display>
          <div className="mt-14 flex flex-wrap justify-center gap-4">
            <a href={SITE.reservations} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Reserve a table
            </a>
            <a href={SITE.order} target="_blank" rel="noopener noreferrer" className="btn">
              Order coffee &amp; lunch
            </a>
            <a href={SITE.groupDining} target="_blank" rel="noopener noreferrer" className="btn">
              Group dining
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
