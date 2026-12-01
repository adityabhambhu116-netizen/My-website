import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
  label,
  tight,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  label?: string;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative px-[var(--shell)] ${tight ? "py-[clamp(4rem,9vh,7rem)]" : "py-[clamp(6rem,16vh,12rem)]"} ${className}`}
    >
      <div className="mx-auto max-w-[1600px]">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, glyph }: { children: ReactNode; glyph?: "sun" | "moon" | "martini" | "oyster" }) {
  return (
    <p data-reveal="fade" className="u-label mb-7 flex items-center gap-3">
      {glyph && <span aria-hidden="true" className={`glyph glyph-${glyph} inline-block w-4`} />}
      {children}
    </p>
  );
}

export function Display({
  children,
  as: Tag = "h2",
  size = "lg",
  className = "",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  // Bodoni's tight display leading only works at poster sizes; smaller
  // headings run to three or four lines and need the extra air.
  const sizes = {
    sm: "text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.16]",
    md: "text-[clamp(2.25rem,5vw,4rem)] leading-[1.08]",
    lg: "text-[clamp(2.75rem,7vw,6rem)] leading-[1.0]",
    xl: "text-[clamp(3.5rem,12vw,11rem)] leading-[0.94]",
  }[size];
  return (
    <Tag data-reveal className={`u-display ${sizes} ${className}`}>
      {children}
    </Tag>
  );
}

export function Rule({ className = "", accent }: { className?: string; accent?: boolean }) {
  return (
    <div
      data-rule
      className={`u-rule ${className}`}
      style={accent ? { background: "var(--accent)" } : undefined}
    />
  );
}

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p data-reveal className={`u-prose ${className}`}>
      {children}
    </p>
  );
}

export function Dish({ name, note, price, star }: { name: string; note?: string; price?: string; star?: boolean }) {
  return (
    <div data-reveal className="dish">
      <h3 className="dish-name" style={star ? { color: "var(--accent)" } : undefined}>
        {name}
        {star && (
          <span aria-hidden="true" className="glyph glyph-sun ml-2 inline-block w-3 translate-y-[1px] align-baseline opacity-70" />
        )}
      </h3>
      {price ? <p className="dish-price">${price}</p> : <span aria-hidden="true" />}
      {note && <p className="dish-note">{note}</p>}
    </div>
  );
}

export function Course({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-20">
      <div className="mb-6">
        <h2 data-reveal="left" className="u-label !text-xs" style={{ color: "var(--accent)" }}>
          {title}
        </h2>
        {kicker && (
          <p data-reveal="fade" className="mt-2 font-[family-name:var(--font-serif)] text-lg italic text-[var(--muted)]">
            {kicker}
          </p>
        )}
      </div>
      <Rule className="mb-2" />
      <div>{children}</div>
    </div>
  );
}

export function PageHead({
  eyebrow,
  title,
  intro,
  glyph,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  glyph?: "sun" | "moon" | "martini" | "oyster";
}) {
  return (
    <header className="relative px-[var(--shell)] pb-[clamp(3rem,7vh,6rem)] pt-[clamp(9rem,22vh,15rem)]">
      <div className="mx-auto max-w-[1600px]">
        <Eyebrow glyph={glyph}>{eyebrow}</Eyebrow>
        <Display as="h1" size="xl" className="max-w-[14ch]">
          {title}
        </Display>
        {intro && (
          <>
            <Rule className="my-10 max-w-[420px]" accent />
            <Prose className="!max-w-[54ch]">{intro}</Prose>
          </>
        )}
      </div>
    </header>
  );
}
