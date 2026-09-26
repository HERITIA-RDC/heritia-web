import { ArrowUpRight, Clock3, ImageOff } from "lucide-react";
import { Link } from "react-router-dom";

import { SafeImage } from "@/shared/components/media/SafeImage";
import { cn } from "@/shared/utils/cn";

import type {
  ArticleCardVariant,
  ArticleSummary,
} from "../types/articles.types";
import {
  formatArticleDate,
  formatAuthors,
  formatReadingTime,
} from "../utils/article-format";

interface ArticleCardProps {
  article: ArticleSummary;
  variant?: ArticleCardVariant;
  priority?: boolean;
  className?: string;
  compactMedia?: boolean;
  catalog?: boolean;
}

const imageRatios: Record<ArticleCardVariant, string> = {
  featured: "aspect-[16/10] sm:aspect-[16/9]",
  large: "aspect-[16/10]",
  standard: "aspect-[4/3]",
  compact: "aspect-[16/8] lg:aspect-[16/7]",
};

export function ArticleCard({
  article,
  variant = "standard",
  priority = false,
  className,
  compactMedia = false,
  catalog = false,
}: ArticleCardProps) {
  const date = formatArticleDate(article.publishedAt);
  const readingTime = formatReadingTime(article.readingTimeMinutes);
  const authors = formatAuthors(article.authors);
  const showExcerpt = variant !== "compact";
  const showAuthors = variant === "featured" || variant === "large";

  return (
    <article
      className={cn(
        "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_rgba(15,23,42,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_18px_45px_rgba(6,78,59,0.12)]",
        catalog && "lg:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-emerald-950",
          compactMedia
            ? "aspect-[16/7] sm:aspect-[16/6]"
            : imageRatios[variant],
          catalog && "lg:aspect-auto lg:min-h-64 lg:w-[42%] lg:shrink-0",
        )}
      >
        {article.coverImage ? (
          <SafeImage
            src={article.coverImage.src}
            alt={article.coverImage.alt}
            width={900}
            height={640}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className={cn(
              "h-full w-full object-cover transition-transform duration-700 motion-reduce:transition-none group-hover:scale-[1.025]",
              article.coverImage.focalPoint === "top" && "object-top",
              article.coverImage.focalPoint === "bottom" && "object-bottom",
            )}
          />
        ) : (
          <div className="flex h-full min-h-36 items-center justify-center bg-[radial-gradient(circle_at_top_left,rgba(52,211,153,0.24),transparent_45%),linear-gradient(135deg,#064e3b,#022c22)] p-6 text-emerald-100">
            <ImageOff className="h-7 w-7" aria-hidden="true" />
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/92 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-900 backdrop-blur">
          {article.category.label}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col",
          variant === "compact" || catalog ? "p-4 sm:p-5" : "p-5 sm:p-6",
          variant === "featured" && "lg:p-8",
        )}
      >
        {article.isDemonstration && (
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Démonstration éditoriale
          </p>
        )}

        <h3
          className={cn(
            "text-balance font-bold tracking-tight text-slate-950 transition-colors group-hover:text-emerald-800",
            variant === "featured" && "text-2xl sm:text-3xl",
            variant === "large" && "text-xl sm:text-2xl",
            variant === "standard" && "text-lg sm:text-xl",
            variant === "compact" && "line-clamp-3 text-base sm:text-lg",
          )}
        >
          <Link
            to={`/articles/lire/${article.slug}`}
            className="focus-visible:outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-emerald-600"
          >
            {article.title}
          </Link>
        </h3>

        {showExcerpt && (
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
            {article.excerpt}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-5 text-xs text-slate-500">
          {date && <time dateTime={article.publishedAt}>{date}</time>}
          {readingTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              {readingTime}
            </span>
          )}
          {showAuthors && authors && <span>Par {authors}</span>}
          <ArrowUpRight
            className="ml-auto h-4 w-4 text-emerald-700"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
}
