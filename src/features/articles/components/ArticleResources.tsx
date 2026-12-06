import { ArrowUpRight, BookOpenText, FileText, Link2 } from "lucide-react";
import { Link } from "react-router-dom";

import type { ArticleResource } from "../types/articles.types";

const icons = {
  ARTICLE: BookOpenText,
  LINK: Link2,
  DOCUMENT: FileText,
} as const;

const labels = {
  ARTICLE: "Article HERITIA",
  LINK: "Lien externe",
  DOCUMENT: "Document PDF",
} as const;

export function ArticleResources({ resources }: { resources: ArticleResource[] }) {
  if (!resources.length) return null;

  return (
    <section aria-labelledby="article-resources-title" className="mt-16 border-t border-slate-200 pt-9">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
        Pour aller plus loin
      </p>
      <h2 id="article-resources-title" className="mt-3 text-2xl font-bold tracking-tight text-[var(--heritia-blue)]">
        Ressources liées
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
        Consultez les articles, liens et documents sélectionnés par l’équipe éditoriale pour approfondir ce trésor.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {resources.map((resource) => {
          const Icon = icons[resource.kind];
          const content = (
            <>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-800">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {labels[resource.kind]}
                </span>
                <span className="mt-1 block text-sm font-bold leading-5 text-slate-900">
                  {resource.title}
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-slate-400 transition-colors group-hover:text-emerald-700" aria-hidden="true" />
            </>
          );
          const className = "group flex min-h-24 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-emerald-200 hover:bg-emerald-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600";

          return resource.kind === "ARTICLE" && resource.url.startsWith("/") ? (
            <li key={resource.id}>
              <Link to={resource.url} className={className}>{content}</Link>
            </li>
          ) : (
            <li key={resource.id}>
              <a href={resource.url} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
