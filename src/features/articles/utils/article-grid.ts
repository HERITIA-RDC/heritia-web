import type { ArticleSummary } from "../types/articles.types";

export interface EditorialArticleGroups {
  lead?: ArticleSummary;
  side: ArticleSummary[];
  rest: ArticleSummary[];
}

/**
 * La hiérarchie reste déterministe quelle que soit la taille du catalogue.
 * Le backend fournit des données éditoriales, jamais des classes de layout.
 */
export function createEditorialArticleGroups(
  articles: ArticleSummary[],
): EditorialArticleGroups {
  return {
    lead: articles[0],
    side: articles.slice(1, 3),
    rest: articles.slice(3),
  };
}
