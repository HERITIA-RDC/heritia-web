import {
  getPublishedContributions,
  getPublishedResources,
  usesCentralContentApi,
  type PublicContribution,
  type PublicResourceRecord,
} from "@/services/public-content.api";
import type {
  MuseumArchiveRecord,
  MuseumInstitution,
  MuseumObject,
  MuseumSnapshot,
  MuseumSource,
  MuseumTimedContent,
} from "../types/museum.types";

const emptySnapshot: MuseumSnapshot = {
  institutions: [],
  collections: [],
  objects: [],
  archives: [],
  exhibitions: [],
  events: [],
  news: [],
  tours: [],
};

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr");
}

function source(title: string, reference?: string): MuseumSource {
  return {
    origin: "heritia-documentation",
    title,
    ...(reference ? { reference } : {}),
  };
}

function institutionId(value: string): string {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function contributionObject(item: PublicContribution): MuseumObject {
  const image = item.media.find(
    (media) => media.type === "IMAGE" && media.previewUrl,
  );
  const institution = item.institution.trim();
  return {
    id: item.id,
    title: item.title,
    type: item.subcategory || item.category,
    date: item.contentDate,
    creator: item.contributorName,
    origin: item.location,
    ...(institution ? { institutionId: institutionId(institution) } : {}),
    description: item.fullDescription || item.shortDescription,
    ...(image?.previewUrl ? { imageUrl: image.previewUrl } : {}),
    source: source(
      `Publication HERITIA · ${item.institution}`,
      [...item.sources, ...item.references].join(" · ") || undefined,
    ),
  };
}

function contributionArchive(item: PublicContribution): MuseumArchiveRecord {
  return {
    id: item.id,
    title: item.title,
    type: "document",
    date: item.contentDate,
    creator: item.contributorName,
    ...(item.institution
      ? { institutionId: institutionId(item.institution) }
      : {}),
    source: source(
      `Publication HERITIA · ${item.institution}`,
      [...item.sources, ...item.references].join(" · ") || undefined,
    ),
  };
}

function contributionTimed(item: PublicContribution): MuseumTimedContent {
  return {
    id: item.id,
    title: item.title,
    ...(item.institution
      ? { institutionId: institutionId(item.institution) }
      : {}),
    startsAt: item.contentDate,
    source: source(`Publication HERITIA · ${item.institution}`),
  };
}

function resourceKind(item: PublicResourceRecord) {
  const category = normalize(item.category);
  if (category.includes("institution") || category.includes("musee")) {
    return "institution";
  }
  if (category.includes("collection")) return "collection";
  if (category.includes("archive")) return "archive";
  if (category.includes("exposition")) return "exhibition";
  if (category.includes("evenement")) return "event";
  if (category.includes("actualite") || category.includes("news")) return "news";
  return "object";
}

function resourcesSnapshot(resources: PublicResourceRecord[]): MuseumSnapshot {
  const snapshot = structuredClone(emptySnapshot);
  resources.forEach((item) => {
    const itemSource = source("HERITIA Docs", item.publishedAt);
    switch (resourceKind(item)) {
      case "institution":
        snapshot.institutions.push({
          id: item.id,
          name: item.title,
          description: item.detail,
          partnershipStatus: "verified",
          source: itemSource,
        });
        break;
      case "collection":
        snapshot.collections.push({
          id: item.id,
          title: item.title,
          description: item.detail,
          periodIds: [],
          territoryIds: [],
          objectIds: [],
          source: itemSource,
        });
        break;
      case "archive":
        snapshot.archives.push({
          id: item.id,
          title: item.title,
          type: "document",
          source: itemSource,
        });
        break;
      case "exhibition":
        snapshot.exhibitions.push({ id: item.id, title: item.title, source: itemSource });
        break;
      case "event":
        snapshot.events.push({ id: item.id, title: item.title, source: itemSource });
        break;
      case "news":
        snapshot.news.push({ id: item.id, title: item.title, source: itemSource });
        break;
      default:
        snapshot.objects.push({
          id: item.id,
          title: item.title,
          type: item.category,
          description: item.detail,
          source: itemSource,
        });
    }
  });
  return snapshot;
}

function mergeContributions(
  snapshot: MuseumSnapshot,
  contributions: PublicContribution[],
): MuseumSnapshot {
  const institutions = new Map<string, MuseumInstitution>(
    snapshot.institutions.map((item) => [item.id, item]),
  );
  contributions.forEach((item) => {
    if (item.institution) {
      const id = institutionId(item.institution);
      if (!institutions.has(id)) {
        institutions.set(id, {
          id,
          name: item.institution,
          partnershipStatus: "verified",
          source: source("Publication HERITIA"),
        });
      }
    }
    if (["MUSEUM_OBJECT", "HERITAGE_RECORD"].includes(item.type)) {
      snapshot.objects.push(contributionObject(item));
    } else if (item.type === "ARCHIVE") {
      snapshot.archives.push(contributionArchive(item));
    } else if (item.type === "EVENT") {
      snapshot.events.push(contributionTimed(item));
    }
  });
  snapshot.institutions = [...institutions.values()];
  return snapshot;
}

export const museumService = {
  async snapshot(): Promise<MuseumSnapshot> {
    if (!usesCentralContentApi()) return structuredClone(emptySnapshot);
    const results = await Promise.allSettled([
      getPublishedResources("museum"),
      getPublishedContributions(),
    ]);
    const resourceResult = results[0];
    const contributionResult = results[1];
    if (resourceResult.status === "rejected" && contributionResult.status === "rejected") {
      throw resourceResult.reason;
    }
    const snapshot = resourcesSnapshot(
      resourceResult.status === "fulfilled" ? resourceResult.value : [],
    );
    return mergeContributions(
      snapshot,
      contributionResult.status === "fulfilled" ? contributionResult.value : [],
    );
  },
};
