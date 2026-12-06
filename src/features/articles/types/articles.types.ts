export type ArticleSectionSlug =
  | "a-la-une"
  | "histoire"
  | "culture-societe"
  | "patrimoine"
  | "dossiers"
  | "temoignages"
  | "actualites";

export type ArticleStatus =
  "draft" | "review" | "scheduled" | "published" | "archived";

export interface ArticleCategory {
  id: string;
  slug: ArticleSectionSlug;
  label: string;
  description: string;
  emptyMessage: string;
}

export interface ArticleAuthor {
  id: string;
  name: string;
  role?: string;
}

export interface ArticleImage {
  src: string;
  alt: string;
  caption?: string;
  focalPoint?: "center" | "top" | "bottom";
}

export interface ArticleSource {
  id: string;
  title: string;
  reference?: string;
  url?: string;
}

export interface ArticleResource {
  id: string;
  kind: "ARTICLE" | "LINK" | "DOCUMENT";
  title: string;
  url: string;
}

export type ArticleRelationType =
  | "explorer"
  | "chronology"
  | "museum"
  | "guardian"
  | "article"
  | "person"
  | "place";

export interface ArticleRelation {
  id: string;
  type: ArticleRelationType;
  label: string;
  title: string;
  href?: string;
}

export type ArticleContentBlock =
  | { id: string; type: "heading"; text: string }
  | { id: string; type: "paragraph"; text: string }
  | { id: string; type: "quote"; text: string; attribution?: string };

export interface ArticleSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  coverImage?: ArticleImage;
  authors: ArticleAuthor[];
  publishedAt?: string;
  updatedAt?: string;
  readingTimeMinutes?: number;
  status: ArticleStatus;
  tags: string[];
  isDemonstration?: boolean;
}

export interface Article extends ArticleSummary {
  subtitle?: string;
  content: ArticleContentBlock[];
  contributors: ArticleAuthor[];
  gallery: ArticleImage[];
  sources: ArticleSource[];
  resources?: ArticleResource[];
  relations: ArticleRelation[];
}

/**
 * Sélection éditoriale résolue par la future API.
 * Les composants ne calculent jamais eux-mêmes la période de mise en avant.
 */
export interface FeaturedArticlePlacement {
  articleId: string;
  label: string;
  featuredFrom?: string;
  featuredUntil?: string;
}

export interface ArticlesSnapshot {
  articles: Article[];
  categories: ArticleCategory[];
  featuredPlacement?: FeaturedArticlePlacement;
}

export interface ArticleSearchResult {
  id: string;
  title: string;
  description: string;
  typeLabel: string;
  href: string;
}

export type ArticlesResource =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty"; data: ArticlesSnapshot }
  | { status: "ready"; data: ArticlesSnapshot };

export type ArticleCardVariant = "featured" | "large" | "standard" | "compact";
