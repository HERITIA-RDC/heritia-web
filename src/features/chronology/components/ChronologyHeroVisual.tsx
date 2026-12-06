import { Link } from "react-router-dom";
import { chronologyFallbackMedia, periodMedia } from "../data/chronology-media";
import { SafeImage } from "@/shared/components/media/SafeImage";
import type { HistoricalPeriod } from "../types/chronology.types";

interface ChronologyHeroVisualProps {
  period: HistoricalPeriod;
  index: number;
  total: number;
  previous?: HistoricalPeriod;
  next?: HistoricalPeriod;
}

export function ChronologyHeroVisual({
  period,
  index,
  total,
  previous,
  next,
}: ChronologyHeroVisualProps) {
  const media = periodMedia[period.id] ?? chronologyFallbackMedia;
  return (
    <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-[var(--heritia-blue)] shadow-sm">
      <div className="relative h-64 overflow-hidden bg-stone-200 sm:h-72 lg:h-80">
        <SafeImage
          src={media.src}
          alt={media.alt}
          style={{ objectPosition: media.position }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/55 via-transparent to-transparent" />
        <figcaption className="absolute bottom-4 left-5 right-5 text-xs font-medium leading-5 text-white sm:left-8">
          Visuel d’évocation associé à la rubrique, sans attribution
          d’événement.
        </figcaption>
      </div>
      <div className="relative p-5 text-white sm:p-8">
        <div
          className="absolute left-0 top-0 h-1 w-full bg-[var(--chronicle-line)]"
          aria-hidden="true"
        />
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-emerald-100">
              Position dans le parcours
            </p>
            <p className="mt-2 text-4xl font-bold tabular-nums tracking-tight sm:text-5xl">
              {String(index + 1).padStart(2, "0")}
              <span className="ml-2 text-base font-medium text-emerald-100">
                / {String(total).padStart(2, "0")}
              </span>
            </p>
          </div>
          <div
            className="flex items-center gap-1 pt-2"
            aria-label={`Période ${index + 1} sur ${total}`}
          >
            {Array.from({ length: total }, (_, position) => (
              <span
                key={position}
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${position === index ? "bg-[var(--chronicle-line)] ring-2 ring-white/80" : "bg-white/40"}`}
              />
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-2 text-xs font-semibold sm:grid-cols-2">
          {previous ? (
            <Link
              to={`/chronologie/${previous.slug}`}
              className="rounded-xl border border-white/30 px-4 py-3 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              ← {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/chronologie/${next.slug}`}
              className="rounded-xl border border-white/30 px-4 py-3 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {next.title} →
            </Link>
          )}
        </div>
      </div>
    </figure>
  );
}
