import { photo } from "@/lib/photos";

type Props = {
  /** Slot id from lib/photos.ts. */
  id: string;
  /** Show the label and caption beneath. */
  caption?: boolean;
  /** Override the catalogue caption. */
  note?: string;
  /** Parallax drift in px, positive or negative. */
  drift?: number;
  /** Load eagerly — set on anything above the fold. */
  priority?: boolean;
  className?: string;
};

/**
 * A graded photograph. The ratio comes from the catalogue rather than the
 * caller, so the reserved space always matches the file on disk and swapping
 * in real photography can never shift the layout.
 */
export default function Photo({ id, caption = true, note, drift, priority, className = "" }: Props) {
  const p = photo(id);
  const [rw, rh] = p.ratio;
  const width = 1600;
  const height = Math.round((width * rh) / rw);

  return (
    <figure
      data-reveal
      data-drift={drift ? String(drift) : undefined}
      className={`group relative ${className}`}
    >
      <div
        className="relative overflow-hidden border"
        style={{ aspectRatio: `${rw} / ${rh}`, borderColor: "var(--line)" }}
      >
        <img
          data-reveal="scale"
          src={`/photos/${p.id}-${width}.webp`}
          srcSet={`/photos/${p.id}-800.webp 800w, /photos/${p.id}-${width}.webp ${width}w`}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw"
          alt={p.alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
        />
      </div>

      {caption && (
        <figcaption className="mt-4">
          <p className="u-display text-lg leading-[1.25]">{p.label}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">{note ?? p.caption}</p>
        </figcaption>
      )}
    </figure>
  );
}
