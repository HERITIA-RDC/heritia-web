import { articlesMockSnapshot } from "../data/articles.data";
import type {
  Article,
  ArticleSearchResult,
  ArticlesSnapshot,
} from "../types/articles.types";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}

function publicArticles(articles: Article[]) {
  return articles.filter((article) => article.status === "published");
}

/**
 * Frontière de données du module Articles.
 * Le mock sera remplacé ici par l'API sans modifier les composants.
 */
export const articlesService = {
  async snapshot(): Promise<ArticlesSnapshot> {
    return {
      ...articlesMockSnapshot,
      articles: publicArticles(articlesMockSnapshot.articles),
    };
  },

  search(query: string): ArticleSearchResult[] {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    return publicArticles(articlesMockSnapshot.articles)
      .filter((article) =>
        normalize(
          [
            article.title,
            article.excerpt,
            article.category.label,
            ...article.tags,
          ].join(" "),
        ).includes(normalizedQuery),
      )
      .map((article) => ({
        id: `article-${article.id}`,
        title: article.title,
        description: article.excerpt,
        typeLabel: `Article · ${article.category.label}`,
        href: `/articles/lire/${article.slug}`,
      }));
  },
};
