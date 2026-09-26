import type { GuardianContext } from "@/features/guardian";

import type { Article } from "../types/articles.types";

export function articleGuardianContext(article: Article): GuardianContext {
  return {
    currentModule: "Articles",
    currentDomain: article.category.label,
    currentEntity: {
      id: article.id,
      title: article.title,
      href: `/articles/lire/${article.slug}`,
    },
    currentArticle: {
      id: article.id,
      title: article.title,
      href: `/articles/lire/${article.slug}`,
    },
    currentCategory: {
      id: article.category.id,
      title: article.category.label,
      href: `/articles/${article.category.slug}`,
    },
    currentReading: {
      id: article.id,
      title: article.title,
      text: [
        article.title,
        article.subtitle,
        ...article.content.map((block) => block.text),
      ]
        .filter(Boolean)
        .join("\n\n"),
      kind: "article",
    },
    relatedEntities: article.relations
      .filter((relation) => relation.type !== "guardian")
      .map((relation) => ({
        entity: {
          id: relation.id,
          title: relation.title,
          href: relation.href,
        },
        relation: relation.label,
        nature: "editorial" as const,
      })),
    sourceReferences: article.sources.map((source) => ({
      reference: {
        title: source.title,
        section: source.reference ?? "Référence éditoriale",
        nature: "contenu" as const,
        originalSources: source.url
          ? [{ id: source.id, title: source.title, url: source.url }]
          : undefined,
      },
    })),
    questions: [
      "Peux-tu m’expliquer cette partie ?",
      "Quelles connexions HERITIA sont disponibles ?",
      "Quelles sources accompagnent ce récit ?",
    ],
  };
}
