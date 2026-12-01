import type { Metadata } from "next";
import Atmosphere from "@/components/Atmosphere";
import Photo from "@/components/Photo";
import { Display, Eyebrow, PageHead, Prose, Rule, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Private Events & Group Dining",
  description:
    "Group dining, buyouts and private events at Wren & Wolf — steps from the AZ Federal Theater and PHX Arena in Downtown Phoenix.",
};

const OCCASIONS = [
  {
    title: "Before the show",
    body: "We are a few minutes' walk from the AZ Federal Theater and PHX Arena. Tell us your curtain time and the kitchen will pace the table to it — starters down fast, entrées timed, cheque settled before you stand up.",
  },
  {
    title: "The power breakfast",
    body: "Wren opens at seven. Coffee bar, a quiche, an omelette Traditionnelle, and a room quiet enough to actually talk in. Weekday mornings hold well for eight to twenty.",
  },
  {
    title: "The long dinner",
    body: "Raw bar to start, a Renaissance Tower in the middle of the table, a Wellington for two that arrives whole. This is the version people talk about afterwards.",
  },
  {
    title: "The full buyout",
    body: "Both houses, the Trophy Room included. Striking design, rich materials, taxidermy, and a bar team trained on a list nobody else in the Valley is pouring.",
  },
];

export default function PrivateEventsPage() {
  return (
    <>
      <Atmosphere from={0.14} to={0.96} flipAt={0.46} />

      <PageHead
        eyebrow="Group dining · Buyouts · Private events"
        title="Bring the whole pack."
        intro="Parties of any size, from a weekday power breakfast to taking the entire room. Tell us the date, the headcount and the occasion, and we will come back with a plan."
        glyph="moon"
      />

      <Section label="Occasions">
        <div className="mb-24 grid items-end gap-x-20 gap-y-12 lg:grid-cols-[0.85fr_1fr]">
          <Photo id="entree" caption={false} drift={-16} />
          <Prose>
            The kitchen paces a large table the way it paces a small one — starters down fast,
            entrées timed together, and nobody left holding a menu. Tell us the occasion and we
            will build the night around it.
          </Prose>
        </div>
        <div className="grid gap-x-24 gap-y-16 md:grid-cols-2">
          {OCCASIONS.map((o, i) => (
            <div key={o.title} data-reveal data-reveal-delay={String(i * 0.08)}>
              <p className="u-label mb-4" style={{ color: "var(--accent)" }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="u-display mb-5 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.14]">{o.title}</h2>
              <p className="u-prose">{o.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Enquire">
        <div className="text-center">
          <span
            aria-hidden="true"
            data-reveal="scale"
            className="mark mark-monogram mx-auto mb-12 block h-24 w-24"
          />
          <Eyebrow>
            <span className="mx-auto">We answer enquiries within one business day</span>
          </Eyebrow>
          <Display size="lg" className="mx-auto max-w-[14ch]">
            Tell us the date.
          </Display>
          <Rule className="mx-auto my-14 max-w-[320px]" accent />
          <div className="flex flex-wrap justify-center gap-4">
            <a href={SITE.groupDining} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Start an enquiry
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
