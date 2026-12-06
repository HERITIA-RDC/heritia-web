import type { ArticleAuthor } from "../types/articles.types";

export function formatArticleDate(value?: string) {
  if (!value) return undefined;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;

  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatReadingTime(minutes?: number) {
  return minutes ? `${minutes} min de lecture` : undefined;
}

export function formatAuthors(authors: ArticleAuthor[]) {
  if (authors.length === 0) return undefined;
  return new Intl.ListFormat("fr-FR", {
    style: "long",
    type: "conjunction",
  }).format(authors.map((author) => author.name));
}
