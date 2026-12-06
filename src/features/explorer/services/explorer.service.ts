import {
  getPublishedContributions,
  getPublishedResources,
  usesCentralContentApi,
  type PublicContribution,
  type PublicResourceRecord,
} from "@/services/public-content.api";
import { explorerTopics } from "../data/explorer-catalog";
import type {
  ExplorerDomainId,
  ExplorerSearchResult,
  ExplorerTopic,
} from "../types/explorer.types";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}

function slugify(value: string): string {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function domainFor(category: string): ExplorerDomainId {
  const value = normalize(category);
  if (value.includes("royaume") || value.includes("civilisation")) return "kingdoms";
  if (value.includes("peuple") || value.includes("communaute")) return "peoples";
  if (value.includes("langue") || value.includes("lingu")) return "languages";
  if (value.includes("territoire") || value.includes("lieu") || value.includes("geo")) return "territories";
  if (value.includes("nature") || value.includes("parc") || value.includes("biodivers")) return "nature";
  if (value.includes("patrimoine") || value.includes("art") || value.includes("archive")) return "heritage";
  if (value.includes("culture") || value.includes("tradition") || value.includes("musique")) return "culture";
  return "history";
}

function resourceTopic(item: PublicResourceRecord): ExplorerTopic {
  return {
    id: item.id,
    slug: slugify(item.title) || item.id,
    title: item.title,
    description: item.detail,
    domain: domainFor(item.category),
    group: item.category,
    relatedTopicIds: [],
    questions: [`Que souhaitez-vous approfondir à propos de ${item.title} ?`],
    source: {
      title: "HERITIA Docs",
      section: item.category,
      nature: "contenu",
      documentId: item.id,
    },
    keywords: [item.category],
  };
}

function contributionTopic(item: PublicContribution): ExplorerTopic {
  return {
    id: item.id,
    slug: item.slug || slugify(item.title) || item.id,
    title: item.title,
    description: item.fullDescription || item.shortDescription,
    domain: domainFor(`${item.category} ${item.subcategory ?? ""}`),
    group: item.category,
    relatedTopicIds: [],
    questions: [item.subtitle || item.shortDescription],
    source: {
      title: item.institution || "Publication HERITIA",
      section: item.category,
      nature: "contenu",
      documentId: item.id,
      originalSources: [...item.sources, ...item.references].map((title, index) => ({
        id: `${item.id}-source-${index}`,
        title,
      })),
    },
    keywords: item.tags,
  };
}

let cachedTopics = explorerTopics;

async function centralTopics(): Promise<ExplorerTopic[]> {
  const results = await Promise.allSettled([
    getPublishedResources("explorer"),
    getPublishedContributions(),
  ]);
  const resourceResult = results[0];
  const contributionResult = results[1];
  if (resourceResult.status === "rejected" && contributionResult.status === "rejected") {
    throw resourceResult.reason;
  }
  const resources = resourceResult.status === "fulfilled"
    ? resourceResult.value.map(resourceTopic)
    : [];
  const contributions = contributionResult.status === "fulfilled"
    ? contributionResult.value
        .filter((item) => item.relations.includes("EXPLORER"))
        .map(contributionTopic)
    : [];
  return Array.from(
    new Map([...explorerTopics, ...resources, ...contributions].map((item) => [item.id, item])).values(),
  );
}

export const explorerService = {
  async listTopics(): Promise<ExplorerTopic[]> {
    cachedTopics = usesCentralContentApi() ? await centralTopics() : explorerTopics;
    return cachedTopics;
  },

  findTopic(slug: string): ExplorerTopic | undefined {
    return cachedTopics.find((topic) => topic.slug === slug);
  },

  findTopicById(id: string): ExplorerTopic | undefined {
    return cachedTopics.find((topic) => topic.id === id);
  },

  search(query: string): ExplorerSearchResult[] {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    return cachedTopics
      .filter((topic) =>
        normalize(
          [
            topic.title,
            topic.description,
            topic.group,
            ...(topic.keywords ?? []),
          ].join(" "),
        ).includes(normalizedQuery),
      )
      .map((topic) => ({
        id: topic.id,
        title: topic.title,
        description: topic.description,
        typeLabel: topic.group,
        href: `/explorer/${topic.slug}`,
      }));
  },
};
