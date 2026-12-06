import { articlesMockSnapshot } from "../data/articles.data";
import { articleCategories } from "../data/articles.data";
import {
  getPublishedContributions,
  getPublishedResources,
  getPublishedWeeklyTreasures,
  usesCentralContentApi,
  type PublicContribution,
  type PublicResourceRecord,
  type PublicWeeklyTreasure,
} from "@/services/public-content.api";
import { currentWeekStart, formatTreasureDate, weeklyTreasureSlot } from "@/services/weekly-treasure-rotation";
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

let cachedArticles = publicArticles(articlesMockSnapshot.articles);

function categoryFor(item: Pick<PublicContribution, "category" | "type">) {
  const normalized = `${item.category} ${item.type}`.toLocaleLowerCase("fr");
  const slug = normalized.includes("histoire") || normalized.includes("research")
    ? "histoire"
    : normalized.includes("patrimoine") || normalized.includes("museum")
      ? "patrimoine"
      : normalized.includes("témoign") || normalized.includes("story")
        ? "temoignages"
        : normalized.includes("actualité") || normalized.includes("event")
          ? "actualites"
          : normalized.includes("dossier") || normalized.includes("archive")
            ? "dossiers"
            : "culture-societe";
  return articleCategories.find((category) => category.slug === slug)
    ?? articleCategories.find((category) => category.slug === "culture-societe")!;
}

function relationType(value: string): Article["relations"][number]["type"] | undefined {
  const types: Record<string, Article["relations"][number]["type"]> = {
    EXPLORER: "explorer",
    CHRONOLOGY: "chronology",
    MUSEUM: "museum",
    GUARDIAN: "guardian",
  };
  return types[value];
}

function toArticle(item: PublicContribution): Article {
  const image = item.media.find((media) => media.type === "IMAGE" && media.previewUrl);
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    subtitle: item.subtitle,
    excerpt: item.shortDescription,
    category: categoryFor(item),
    ...(image?.previewUrl
      ? { coverImage: { src: image.previewUrl, alt: image.name } }
      : {}),
    authors: [{ id: item.contributorId, name: item.contributorName, role: item.institution }],
    contributors: [],
    publishedAt: item.officialPublication.publishedAt,
    updatedAt: item.updatedAt,
    readingTimeMinutes: Math.max(1, Math.ceil(item.fullDescription.split(/\s+/).length / 220)),
    status: "published",
    tags: item.tags,
    content: item.fullDescription
      .split(/\n{2,}/)
      .filter(Boolean)
      .map((text, index) => ({ id: `${item.id}-paragraph-${index}`, type: "paragraph" as const, text })),
    gallery: [],
    sources: [...item.sources, ...item.references].map((title, index) => ({
      id: `${item.id}-source-${index}`,
      title,
    })),
    relations: item.relations.flatMap((value, index) => {
      const type = relationType(value);
      return type ? [{
        id: `${item.id}-relation-${index}`,
        type,
        label: value,
        title: `Continuer dans ${value.toLocaleLowerCase("fr")}`,
      }] : [];
    }),
  };
}

function slugify(value: string): string {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function resourceToArticle(item: PublicResourceRecord): Article {
  const category = categoryFor({ category: item.category, type: "ARTICLE" });
  return {
    id: item.id,
    slug: slugify(item.title) || item.id,
    title: item.title,
    excerpt: item.detail,
    category,
    authors: [{ id: "heritia", name: "HERITIA" }],
    contributors: [],
    publishedAt: item.publishedAt,
    updatedAt: item.updatedAt,
    readingTimeMinutes: Math.max(
      1,
      Math.ceil(item.detail.split(/\s+/).length / 220),
    ),
    status: "published",
    tags: [item.category],
    content: item.detail
      .split(/\n{2,}/)
      .filter(Boolean)
      .map((text, index) => ({
        id: `${item.id}-paragraph-${index}`,
        type: "paragraph" as const,
        text,
      })),
    gallery: [],
    sources: [],
    relations: [],
  };
}

function treasureToArticle(item: PublicWeeklyTreasure): Article {
  const sourceDate = formatTreasureDate(item.sourceDate);
  const resources = [...(item.linkedResources ?? [])];
  if (item.linkedArticleSlug && !resources.some((resource) => resource.kind === "ARTICLE")) {
    resources.push({
      id: `${item.id}-legacy-article`,
      kind: "ARTICLE",
      title: "Approfondir cette histoire",
      url: `/articles/lire/${item.linkedArticleSlug}`,
    });
  }
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    subtitle: `${sourceDate} · ${item.sourcePlace}`,
    excerpt: item.description,
    category: categoryFor({ category: "Histoire", type: "STORY" }),
    coverImage: { src: item.imageUrl, alt: `Illustration de ${item.title}` },
    authors: [{ id: item.authorId, name: item.authorName, role: item.workspaceName }],
    contributors: [],
    publishedAt: item.publishedAt,
    updatedAt: item.publishedAt,
    readingTimeMinutes: Math.max(1, Math.ceil(item.story.split(/\s+/).length / 220)),
    status: "published",
    tags: ["Trésor de la semaine", item.sourcePlace],
    content: item.story.split(/\n{2,}/).filter(Boolean).map((text, index) => ({
      id: `${item.id}-paragraph-${index}`,
      type: "paragraph" as const,
      text,
    })),
    gallery: [],
    sources: [{
      id: `${item.id}-source`,
      title: item.sourceReference,
      reference: `${sourceDate} · ${item.sourcePlace}`,
      ...(/^https?:\/\//.test(item.sourceReference) ? { url: item.sourceReference } : {}),
    }],
    resources,
    relations: resources.filter((resource) => resource.kind === "ARTICLE").map((resource) => ({
      id: `${item.id}-linked-${resource.id}`,
      type: "article",
      label: "Article lié",
      title: resource.title,
      href: resource.url,
    })),
  };
}

async function centralArticles(): Promise<{ articles: Article[]; featuredTreasureId?: string }> {
  const results = await Promise.allSettled([
    getPublishedContributions(),
    getPublishedResources("articles"),
    getPublishedWeeklyTreasures(),
  ]);
  const contributionResult = results[0];
  const resourceResult = results[1];
  const treasureResult = results[2];
  if (contributionResult.status === "rejected" && resourceResult.status === "rejected" && treasureResult.status === "rejected") {
    throw contributionResult.reason;
  }

  const contributions = contributionResult.status === "fulfilled"
    ? contributionResult.value
        .filter((item) =>
          [
            "ARTICLE",
            "STORY",
            "RESEARCH",
            "EDUCATIONAL_RESOURCE",
            "MULTIMEDIA_REPORT",
          ].includes(item.type),
        )
        .map(toArticle)
    : [];
  const resources = resourceResult.status === "fulfilled"
    ? resourceResult.value.map(resourceToArticle)
    : [];
  const publishedTreasures = treasureResult.status === "fulfilled" ? treasureResult.value : [];
  const currentTreasures = publishedTreasures.filter((item) => item.weekStart === currentWeekStart());
  const featuredTreasure = currentTreasures.length
    ? currentTreasures[weeklyTreasureSlot() % currentTreasures.length]
    : undefined;
  return {
    articles: Array.from(new Map([...contributions, ...resources, ...publishedTreasures.map(treasureToArticle)]
      .map((item) => [item.id, item])).values()),
    featuredTreasureId: featuredTreasure?.id,
  };
}

/** Frontière de données du module Articles. */
export const articlesService = {
  async snapshot(): Promise<ArticlesSnapshot> {
    if (usesCentralContentApi()) {
      const result = await centralArticles();
      cachedArticles = result.articles;
      return {
        articles: cachedArticles,
        categories: articleCategories,
        ...(cachedArticles[0]
          ? { featuredPlacement: { articleId: result.featuredTreasureId ?? cachedArticles[0].id, label: "Publication HERITIA" } }
          : {}),
      };
    }
    cachedArticles = publicArticles(articlesMockSnapshot.articles);
    return {
      ...articlesMockSnapshot,
      articles: cachedArticles,
    };
  },

  search(query: string): ArticleSearchResult[] {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    return cachedArticles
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
