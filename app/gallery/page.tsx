import type { Metadata } from "next";
import Atmosphere from "@/components/Atmosphere";
import Frame from "@/components/Frame";
import Photo from "@/components/Photo";
import { Display, Eyebrow, PageHead, Prose, Rule, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Inside Wren & Wolf — the coffee bar, the dining room, the Trophy Room, and the taxidermy.",
};

export default function GalleryPage() {
  return (
    <>
      <Atmosphere from={0.06} to={0.98} flipAt={0.41} />

      <PageHead
        eyebrow="Inside both houses"
        title="The rooms."
        intro="Wren opens onto the corner of 1st Avenue and Washington and fills with daylight. Wolf closes the blinds on it. Same floor, same walls, two entirely different evenings."
        glyph="moon"
      />

      <Section label="Wren" tight>
        <Eyebrow glyph="sun">Wren · the morning half</Eyebrow>
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Photo id="pastry" drift={26} priority />
          </div>
          <div className="lg:col-span-7">
            <Photo id="coffee-bar" priority />
          </div>
          <div className="lg:col-span-7">
            <Photo id="breakfast" />
          </div>
          <div className="lg:col-span-5">
            <Photo id="avocado-toast" drift={-22} />
          </div>
        </div>
      </Section>

      <Section label="Wolf" tight>
        <Eyebrow glyph="moon">Wolf · the evening half</Eyebrow>
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Photo id="dining-room" />
          </div>
          <div className="lg:col-span-5">
            <Photo id="oysters" drift={30} />
          </div>
          <div className="lg:col-span-5">
            <Photo id="pasta" drift={-18} />
          </div>
          <div className="lg:col-span-7">
            <Photo id="entree" />
          </div>
          <div className="lg:col-span-5">
            <Photo id="backbar" drift={22} />
          </div>
          <div className="lg:col-span-7">
            <Photo id="bar" />
          </div>
        </div>
      </Section>

      {/* The one dish with no photograph — fittingly, the one in the vitrine. */}
      <Section label="The Bonet" tight>
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Frame
              glyph="oyster"
              ratio="1/1"
              label='The "Bonet"'
              caption="Three pounds of roasted bone marrow. It belongs in a museum — and so far, only in one."
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
            <Prose>
              Everything above is placeholder photography, standing in until the room is shot
              properly. The Bonet has no stand-in at all: nothing else looks like it.
            </Prose>
          </div>
        </div>
      </Section>

      <Section label="Instagram">
        <div className="mx-auto max-w-[46ch] text-center">
          <Display size="md">Everything current lives on Instagram.</Display>
          <Rule className="mx-auto my-12 max-w-[240px]" accent />
          <Prose className="mx-auto text-center">
            The kitchen changes the menu often enough that the feed is the honest record. New dishes,
            new cocktails, and whatever the chef made once and never again.
          </Prose>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              {SITE.instagramHandle}
            </a>
            <a href={SITE.reservations} target="_blank" rel="noopener noreferrer" className="btn">
              Reserve a table
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
