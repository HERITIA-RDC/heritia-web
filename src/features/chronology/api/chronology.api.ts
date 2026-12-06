import {
  getPublishedContributions,
  getPublishedResources,
  usesCentralContentApi,
  type PublicContribution,
  type PublicResourceRecord,
} from "@/services/public-content.api";
import { chronologyMock } from "../data/chronology.mock";
import type {
  ChronologyDataset,
  ChronologyReference,
  HistoricalEvent,
  HistoricalPeriod,
} from "../types/chronology.types";

export interface ChronologyApi {
  getDataset(): Promise<ChronologyDataset>;
}

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr");
}

function slugify(value: string): string {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function resourceSource(id: string) {
  return {
    title: "HERITIA Docs",
    section: "Chronologie",
    nature: "contenu" as const,
    documentId: id,
  };
}

function isReference(category: string): boolean {
  const value = normalize(category);
  return ["repere", "reference", "carte", "territoire", "parcours"].some(
    (term) => value.includes(term),
  );
}

function isEvent(category: string): boolean {
  const value = normalize(category);
  return value.includes("evenement") || value.includes("event");
}

function resourcePeriod(item: PublicResourceRecord): HistoricalPeriod {
  return {
    id: item.id,
    slug: slugify(item.title) || item.id,
    title: item.title,
    description: item.detail,
    question: `Que nous apprend cette période : ${item.title} ?`,
    dates: { precision: "à documenter" },
    relatedExplorerTopicIds: [],
    source: resourceSource(item.id),
  };
}

function resourceReference(item: PublicResourceRecord): ChronologyReference {
  return {
    id: item.id,
    slug: slugify(item.title) || item.id,
    title: item.title,
    description: item.detail,
    source: resourceSource(item.id),
  };
}

function resourceEvent(item: PublicResourceRecord): HistoricalEvent {
  return {
    id: item.id,
    title: item.title,
    description: item.detail,
    dates: { precision: "à documenter" },
    periodIds: [],
    relatedEntityIds: [],
    source: resourceSource(item.id),
  };
}

function contributionSource(item: PublicContribution) {
  return {
    title: item.institution || "Publication HERITIA",
    section: item.category,
    nature: "contenu" as const,
    documentId: item.id,
    originalSources: [...item.sources, ...item.references].map((title, index) => ({
      id: `${item.id}-source-${index}`,
      title,
    })),
  };
}

function contributionPeriod(item: PublicContribution): HistoricalPeriod {
  return {
    id: item.id,
    slug: item.slug || slugify(item.title) || item.id,
    title: item.title,
    description: item.fullDescription || item.shortDescription,
    question: item.subtitle || item.shortDescription,
    dates: {
      ...(item.contentDate ? { start: item.contentDate } : {}),
      precision: item.contentDate ? "exacte" : "à documenter",
    },
    relatedExplorerTopicIds: [],
    source: contributionSource(item),
  };
}

function contributionEvent(item: PublicContribution): HistoricalEvent {
  return {
    id: item.id,
    title: item.title,
    description: item.fullDescription || item.shortDescription,
    dates: {
      ...(item.contentDate ? { start: item.contentDate } : {}),
      precision: item.contentDate ? "exacte" : "à documenter",
    },
    periodIds: [],
    relatedEntityIds: [],
    source: contributionSource(item),
  };
}

async function centralDataset(): Promise<ChronologyDataset> {
  const results = await Promise.allSettled([
    getPublishedResources("chronology"),
    getPublishedContributions(),
  ]);
  const resourceResult = results[0];
  const contributionResult = results[1];
  if (resourceResult.status === "rejected" && contributionResult.status === "rejected") {
    throw resourceResult.reason;
  }

  const resources = resourceResult.status === "fulfilled"
    ? resourceResult.value
    : [];
  const contributions = contributionResult.status === "fulfilled"
    ? contributionResult.value.filter((item) =>
        item.relations.includes("CHRONOLOGY") ||
        item.type === "EVENT" ||
        normalize(`${item.category} ${item.period ?? ""}`).includes("histo"),
      )
    : [];
  const periods = [
    ...resources.filter((item) => !isReference(item.category) && !isEvent(item.category)).map(resourcePeriod),
    ...contributions.filter((item) => item.type !== "EVENT").map(contributionPeriod),
  ];
  const references = resources.filter((item) => isReference(item.category)).map(resourceReference);
  const events = [
    ...resources.filter((item) => isEvent(item.category)).map(resourceEvent),
    ...contributions.filter((item) => item.type === "EVENT").map(contributionEvent),
  ];
  return {
    periods: Array.from(new Map(periods.map((item) => [item.id, item])).values()),
    references,
    events,
    transitions: [],
  };
}

export const chronologyApi: ChronologyApi = {
  async getDataset() {
    return usesCentralContentApi() ? centralDataset() : chronologyMock;
  },
};
