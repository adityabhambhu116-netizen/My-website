type Props = {
  label: string;
  caption: string;
  ratio: string;
  glyph?: "sun" | "moon" | "martini" | "oyster";
  drift?: number;
};

/**
 * An empty photography slot, for the one dish no stand-in exists for. Most
 * slots are filled by Photo; this states plainly what belongs here and holds
 * the ratio so the drop-in costs no layout change.
 */
export default function Frame({ label, caption, ratio, glyph = "moon", drift }: Props) {
  return (
    <figure data-reveal className="group relative" data-drift={drift ? String(drift) : undefined}>
      <div
        className="relative flex w-full items-center justify-center overflow-hidden border transition-colors duration-500"
        style={{
          aspectRatio: ratio,
          borderColor: "var(--line)",
          backgroundColor: "color-mix(in srgb, var(--surface) 60%, transparent)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, transparent 0 11px, color-mix(in srgb, var(--line) 55%, transparent) 11px 12px)",
          }}
        />
        <span
          aria-hidden="true"
          className={`glyph glyph-${glyph} relative w-10 opacity-60 transition-transform duration-700 group-hover:scale-110`}
        />
        <span className="u-label absolute bottom-4 left-4 !text-[0.5625rem] !tracking-[0.28em]">
          Photography
        </span>
      </div>
      <figcaption className="mt-4">
        <p className="u-display text-lg leading-[1.25]">{label}</p>
        <p className="mt-1 text-sm text-[var(--muted)]">{caption}</p>
      </figcaption>
    </figure>
  );
}
