import {
  Bot,
  CalendarRange,
  Compass,
  Landmark,
  MapPin,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";

import type {
  ArticleRelation,
  ArticleRelationType,
} from "../types/articles.types";

const icons: Record<ArticleRelationType, typeof Compass> = {
  explorer: Compass,
  chronology: CalendarRange,
  museum: Landmark,
  guardian: Bot,
  article: Compass,
  person: UserRound,
  place: MapPin,
};

export function RelatedExploration({
  relations,
}: {
  relations: ArticleRelation[];
}) {
  const { setGuardianOpen } = useNavbar();

  if (relations.length === 0) return null;

  return (
    <section aria-labelledby="related-exploration-title">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
        Connexions HERITIA
      </p>
      <h2
        id="related-exploration-title"
        className="mt-3 text-3xl font-bold tracking-tight text-[var(--heritia-blue)]"
      >
        Poursuivre l’exploration
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
        Chaque lien est proposé parce qu’une relation existe dans les données du
        récit. HERITIA ne fabrique pas de destination absente.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {relations.map((relation) => {
          const Icon = icons[relation.type];
          const content = (
            <>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 transition-colors group-hover:bg-emerald-100">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="mt-5 block text-sm font-bold text-[var(--heritia-blue)]">
                {relation.title}
              </span>
              <span className="mt-2 block text-xs leading-5 text-slate-500">
                {relation.label}
              </span>
            </>
          );
          const className =
            "group min-h-44 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600";

          if (relation.type === "guardian") {
            return (
              <button
                key={relation.id}
                type="button"
                onClick={() => setGuardianOpen(true)}
                className={className}
              >
                {content}
              </button>
            );
          }

          return relation.href ? (
            <Link key={relation.id} to={relation.href} className={className}>
              {content}
            </Link>
          ) : null;
        })}
      </div>
    </section>
  );
}
