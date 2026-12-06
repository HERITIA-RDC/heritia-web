import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { chronologyFallbackMedia, referenceMedia } from "../data/chronology-media";
import type { ChronologyReference } from "../types/chronology.types";

export function ChronologyReferenceIndex({
  references,
}: {
  references: ChronologyReference[];
}) {
  return (
    <section
      aria-labelledby="chronology-reference-index-title"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--chronicle-accent)]">
          Comprendre autrement
        </p>
        <h2
          id="chronology-reference-index-title"
          className="mt-3 text-3xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-4xl"
        >
          Des repères pour relier les époques.
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          Les périodes situent le parcours dans le temps. Ces entrées ouvrent
          d’autres façons de le lire : dates, territoires et traversées
          thématiques.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {references.map((reference, index) => {
          const media = referenceMedia[reference.id] ?? chronologyFallbackMedia;
          return (
            <Link
              key={reference.id}
              to={`/chronologie/${reference.slug}`}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-colors hover:border-[var(--chronicle-line)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--chronicle-accent)]"
            >
              <div
                className={`relative overflow-hidden bg-stone-100 ${index === 1 ? "h-36 md:h-48" : "h-48 md:h-40"}`}
              >
                <img
                  src={media.src}
                  alt={media.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: media.position }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="mb-4 flex items-center gap-2"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--chronicle-accent)]" />
                  <span className="h-px flex-1 bg-[var(--chronicle-line)]" />
                </div>
                <h3 className="flex items-start justify-between gap-2 text-xl font-bold tracking-tight text-[var(--heritia-blue)]">
                  {reference.title}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--chronicle-accent)]"
                  />
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {reference.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
