import { Link } from "react-router-dom";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import type { ChronologyReference as Reference } from "../types/chronology.types";

interface ChronologyReferenceProps {
  reference: Reference;
  references: Reference[];
}

export function ChronologyReference({
  reference,
  references,
}: ChronologyReferenceProps) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        <section aria-labelledby="reference-context-title">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            Repère historique
          </p>
          <h2
            id="reference-context-title"
            className="mt-4 text-3xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-4xl"
          >
            {reference.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
            {reference.description}
          </p>
          <p className="mt-6 text-xs leading-6 text-slate-500">
            Catégorie définie dans {reference.source.title}. Les données
            précises attendent des références historiques vérifiées.
          </p>
          {reference.id === "territories-through-time" && (
            <div className="mt-6">
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--chronicle-accent)]">
                <span>Temps</span><span className="h-px min-w-3 flex-1 bg-[var(--chronicle-line)]" aria-hidden="true" /><span>Territoires</span><span className="h-px min-w-3 flex-1 bg-[var(--chronicle-line)]" aria-hidden="true" /><span>Sources</span>
              </div>
              <p className="text-xs leading-6 text-slate-600">Les changements territoriaux seront reliés aux périodes lorsque les cartes et leurs sources seront disponibles.</p>
            <Link
              to="/explorer/geographie"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              Explorer la géographie →
            </Link>
            </div>
          )}
        </section>
        <EmptyState
          compact
          eyebrow="Repères en préparation"
          title={`Contenus à documenter : ${reference.title}`}
          description="Les sources, dates et relations seront publiées ici après vérification."
        />
      </div>
      <nav
        aria-label="Autres repères historiques"
        className="mt-14 flex flex-wrap gap-2 border-t border-slate-200 pt-8"
      >
        {references
          .filter((item) => item.id !== reference.id)
          .map((item) => (
            <Link
              key={item.id}
              to={`/chronologie/${item.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-emerald-700 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              {item.title} →
            </Link>
          ))}
      </nav>
    </div>
  );
}
