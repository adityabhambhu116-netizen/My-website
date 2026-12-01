import Link from "next/link";
import { HOURS, NAV, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t px-[var(--shell)] pb-12 pt-24"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <span
            className="mark mark-monogram mb-6 block h-16 w-16"
          />
          <p className="u-prose !text-base">
            A craft cocktail bar and a chef driven kitchen, sharing one address in Downtown Phoenix.
            Wren by day. Wolf by night.
          </p>
        </div>

        <div>
          <h2 className="u-label mb-5" style={{ color: "var(--accent)" }}>Find us</h2>
          <address className="not-italic leading-relaxed text-[var(--muted)]">
            <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="link-draw block py-2 text-[var(--ink)]">
              {SITE.address1}
              <br />
              {SITE.address2}
            </a>
            <span className="mt-3 block text-sm">{SITE.addressNote}</span>
            <a href={SITE.phoneHref} className="tap link-draw mt-2 text-[var(--ink)]">{SITE.phone}</a>
          </address>
        </div>

        <div>
          <h2 className="u-label mb-5" style={{ color: "var(--accent)" }}>Hours</h2>
          <dl className="space-y-3 text-sm">
            {HOURS.map((h, i) => (
              <div key={i}>
                <dt className="u-label !tracking-[0.14em] text-[var(--ink)]">{h.label}</dt>
                <dd className="text-[var(--muted)]">
                  {h.when} · {h.time}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="u-label mb-5" style={{ color: "var(--accent)" }}>Elsewhere</h2>
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="tap link-draw text-sm text-[var(--ink)]">{item.label}</Link>
              </li>
            ))}
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="tap link-draw text-sm text-[var(--ink)]">
                Instagram {SITE.instagramHandle}
              </a>
            </li>
            <li>
              <a href={SITE.order} target="_blank" rel="noopener noreferrer" className="tap link-draw text-sm text-[var(--ink)]">
                Order coffee & lunch
              </a>
            </li>
            <li>
              <a href={SITE.groupDining} target="_blank" rel="noopener noreferrer" className="tap link-draw text-sm text-[var(--ink)]">
                Group dining enquiries
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        className="mx-auto mt-20 flex max-w-[1600px] flex-col gap-3 border-t pt-8 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between"
        style={{ borderColor: "var(--line)" }}
      >
        <p>© {new Date().getFullYear()} Wren &amp; Wolf · Culture Shock Hospitality</p>
        <p className="u-label !text-[0.625rem]">Phoenix, Arizona</p>
      </div>
    </footer>
  );
}
