import type { ArticleSummary } from "../types/articles.types";
import { createEditorialArticleGroups } from "../utils/article-grid";
import { ArticleCard } from "./ArticleCard";

interface ArticleGridProps {
  articles: ArticleSummary[];
  layout?: "editorial" | "catalog";
}

export function ArticleGrid({
  articles,
  layout = "editorial",
}: ArticleGridProps) {
  if (layout === "catalog") {
    return (
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {articles.map((article, index) => (
          <ArticleCard
            key={article.id}
            article={article}
            priority={index === 0}
            compactMedia
            catalog
          />
        ))}
      </div>
    );
  }

  const { lead, side, rest } = createEditorialArticleGroups(articles);

  if (!lead) return null;

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <ArticleCard
          article={lead}
          variant={articles.length >= 3 ? "large" : "featured"}
          priority
          className={articles.length >= 3 ? "lg:col-span-8" : "lg:col-span-12"}
        />

        {side.length > 0 && (
          <div
            className={
              articles.length >= 3
                ? "grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
                : "grid gap-6 sm:grid-cols-2 lg:col-span-12"
            }
          >
            {side.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                variant="compact"
              />
            ))}
          </div>
        )}
      </div>

      {rest.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {rest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
