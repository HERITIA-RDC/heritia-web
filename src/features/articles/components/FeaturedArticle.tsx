import { ArrowRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/shared/components/ui/Button";
import { SafeImage } from "@/shared/components/media/SafeImage";

import type { ArticleSummary } from "../types/articles.types";
import { formatAuthors, formatReadingTime } from "../utils/article-format";

export function FeaturedArticle({ article }: { article: ArticleSummary }) {
  const authors = formatAuthors(article.authors);
  const readingTime = formatReadingTime(article.readingTimeMinutes);

  return (
    <article className="grid overflow-hidden rounded-[1.75rem] border border-emerald-900/10 bg-emerald-950 text-white shadow-[0_24px_70px_rgba(6,78,59,0.18)] lg:grid-cols-[1.08fr_0.92fr]">
      <div className="relative min-h-72 overflow-hidden bg-emerald-900 sm:min-h-96 lg:min-h-125">
        {article.coverImage && (
          <SafeImage
            src={article.coverImage.src}
            alt={article.coverImage.alt}
            width={900}
            height={700}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-emerald-950/75 via-transparent to-transparent lg:bg-linear-to-r lg:from-transparent lg:via-emerald-950/15 lg:to-emerald-950/80" />
      </div>

      <div className="flex flex-col justify-center px-6 py-9 sm:px-9 lg:px-12 lg:py-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
          À la une · {article.category.label}
        </p>
        {article.isDemonstration && (
          <p className="mt-4 w-fit border-l-2 border-amber-300 pl-3 text-xs text-white/65">
            Aperçu de démonstration — aucun fait historique n’est présenté ici.
          </p>
        )}
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
          {article.title}
        </h2>
        <p className="mt-5 text-sm leading-7 text-emerald-50/75 sm:text-base">
          {article.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-emerald-100/65">
          {authors && <span>Par {authors}</span>}
          {readingTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              {readingTime}
            </span>
          )}
        </div>

        <div className="mt-8">
          <Button asChild rightIcon={<ArrowRight className="h-4 w-4" />}>
            <Link to={`/articles/lire/${article.slug}`}>
              Découvrir le récit
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
