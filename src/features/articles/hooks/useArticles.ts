import { useContext, useMemo } from "react";

import { ArticlesContext } from "../context/articles-context";
import type { ArticleSectionSlug } from "../types/articles.types";

function useArticlesContext() {
  const context = useContext(ArticlesContext);
  if (!context) throw new Error("ArticlesProvider est requis.");
  return context;
}

export function useArticles() {
  return useArticlesContext();
}

export function useFeaturedArticle() {
  const { resource } = useArticlesContext();

  return useMemo(() => {
    if (resource.status !== "ready" && resource.status !== "empty") {
      return undefined;
    }

    const featuredId = resource.data.featuredPlacement?.articleId;
    return resource.data.articles.find((article) => article.id === featuredId);
  }, [resource]);
}

export function useArticle(slug?: string) {
  const { resource } = useArticlesContext();

  return useMemo(() => {
    if (!slug || (resource.status !== "ready" && resource.status !== "empty")) {
      return undefined;
    }

    return resource.data.articles.find((article) => article.slug === slug);
  }, [resource, slug]);
}

export function useArticlesSection(section?: ArticleSectionSlug) {
  const { resource } = useArticlesContext();

  return useMemo(() => {
    if (resource.status !== "ready" && resource.status !== "empty") {
      return [];
    }

    if (!section) return resource.data.articles;

    if (section === "a-la-une") {
      const featuredId = resource.data.featuredPlacement?.articleId;
      return resource.data.articles.filter(
        (article) => article.id === featuredId,
      );
    }

    return resource.data.articles.filter(
      (article) => article.category.slug === section,
    );
  }, [resource, section]);
}
