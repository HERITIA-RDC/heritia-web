import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { chronologyFallbackMedia, periodMedia } from "../data/chronology-media";
import type { HistoricalPeriod } from "../types/chronology.types";

interface ChronologyTimelineProps {
  periods: HistoricalPeriod[];
  activeId?: string;
}

export function ChronologyTimeline({
  periods,
  activeId,
}: ChronologyTimelineProps) {
  return (
    <section
      aria-labelledby="chronology-timeline-title"
      className="border-y border-slate-200 bg-[var(--heritia-editorial-surface)]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.3fr_0.7fr] lg:gap-14 lg:px-12">
        <div className="lg:sticky lg:top-[calc(var(--heritia-navbar-height)+2rem)] lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--chronicle-accent)]">
            Parcourir le temps
          </p>
          <h2
            id="chronology-timeline-title"
            className="mt-4 text-3xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-4xl"
          >
            Une mémoire en mouvement.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
            Suivez les grands repères du parcours HERITIA. Chaque période ouvre
            un contexte sans quitter la Chronologie.
          </p>
          <p className="mt-6 max-w-sm border-l-2 border-[var(--chronicle-accent)] pl-4 text-xs leading-6 text-slate-600">
            La suite numérote le parcours, sans classer l’importance historique.
            Les dates et événements attendent des sources validées.
          </p>
          <div
            aria-hidden="true"
            className="mt-10 hidden items-center gap-1.5 lg:flex"
          >
            {periods.map((period) => (
              <span
                key={period.id}
                className={`h-1.5 flex-1 rounded-full ${period.id === activeId ? "bg-[var(--chronicle-accent)]" : "bg-[var(--chronicle-line)]"}`}
              />
            ))}
          </div>
        </div>
        <ol className="relative min-w-0 border-l-2 border-[var(--chronicle-line)] pl-4 sm:pl-8">
          {periods.map((period, index) => {
            const active = period.id === activeId;
            const media = periodMedia[period.id] ?? chronologyFallbackMedia;
            return (
              <li key={period.id} className="relative pb-5 last:pb-0 sm:pb-7">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[23px] top-7 h-3 w-3 rounded-full border-[3px] border-[var(--heritia-editorial-surface)] sm:-left-[39px] ${active ? "bg-[var(--chronicle-accent)] ring-2 ring-[var(--chronicle-accent)]" : "bg-[var(--chronicle-line)]"}`}
                />
                <Link
                  to={`/chronologie/${period.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`group grid min-w-0 grid-cols-[4.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl border bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--chronicle-accent)] sm:grid-cols-[7.5rem_minmax(0,1fr)] ${active ? "border-[var(--chronicle-accent)] shadow-sm" : "border-slate-200 hover:border-[var(--chronicle-line)]"}`}
                >
                  <div className="relative min-h-32 overflow-hidden bg-stone-100 sm:min-h-36">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: media.position }}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/45 to-transparent p-2 text-xs font-bold tabular-nums text-white sm:p-3">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="flex min-w-0 flex-col justify-center p-3 sm:p-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--chronicle-accent)] sm:text-xs">
                      Période {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 flex items-start justify-between gap-2 text-base font-bold leading-5 text-slate-900 sm:text-lg sm:leading-6">
                      {period.title}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--chronicle-accent)]"
                      />
                    </span>
                    <span className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm">
                      {period.description}
                    </span>
                    {period.dates.start && (
                      <span className="mt-2 text-xs font-bold tabular-nums text-[var(--chronicle-accent)]">
                        {period.dates.start}
                      </span>
                    )}
                  </span>
                </Link>
                {index < periods.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[21px] bottom-1 flex h-3 w-2 flex-col justify-center gap-0.5 bg-[var(--heritia-editorial-surface)] sm:-left-[37px]"
                  >
                    <span className="h-px w-full bg-[var(--chronicle-accent)]" />
                    <span className="h-px w-full bg-[var(--chronicle-accent)]" />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
