import { expeditionsSnapshot } from "../data/expeditions.data";
import {
  getPublishedExpeditions,
  usesCentralContentApi,
  type PublicExpedition,
} from "@/services/public-content.api";
import { expeditionSections } from "../data/expeditions.data";
import type {
  Expedition,
  ExpeditionBadge,
  ExpeditionSectionSlug,
  ExpeditionsSnapshot,
} from "../types/expeditions.types";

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

function sectionFor(item: PublicExpedition): ExpeditionSectionSlug {
  const value = normalize(`${item.category} ${item.type}`);
  if (value.includes("nature") || value.includes("parc")) {
    return "patrimoine-naturel";
  }
  if (
    value.includes("histoire") ||
    value.includes("historique") ||
    value.includes("memoire")
  ) {
    return "lieux-historiques";
  }
  return "defis";
}

function usableCover(value: string): string | undefined {
  const cover = value.trim();
  return /^(https?:\/\/|\/)/.test(cover) ? cover : undefined;
}

function toExpedition(item: PublicExpedition, index: number): Expedition {
  const badgeId = item.reward.badge ?? item.reward.title ?? `${item.id}-badge`;
  const images = (item.coverImages?.length ? item.coverImages : [item.coverName])
    .map(usableCover)
    .filter((value): value is string => Boolean(value));
  return {
    id: item.id,
    slug: slugify(item.title) || item.id,
    title: item.title,
    theme: item.category,
    summary: item.subtitle || item.description,
    objective: item.description,
    ...(images[0] ? { image: images[0] } : {}),
    images,
    imageAlt: `Illustration de l’expédition ${item.title}`,
    section: sectionFor(item),
    featured: index === 0,
    ...(item.prerequisites?.previousExpedition
      ? { prerequisiteId: item.prerequisites.previousExpedition }
      : {}),
    badgeId,
    fragmentId: item.reward.passportStamp ?? `${item.id}-fragment`,
    steps: item.steps.map((step) => ({
      id: step.id,
      title: step.title,
      description: step.description || step.content,
      content: step.content,
      task: step.task,
      quiz: step.quiz,
      checkpoint: step.checkpoint,
      kind: step.kind ?? "exploration",
      attachments: step.attachments ?? [],
    })),
    relations: [],
    sources: [],
    isDemonstration: false,
  };
}

function badgeFor(item: PublicExpedition): ExpeditionBadge | null {
  const name = item.reward.badge ?? item.reward.title;
  if (!name) return null;
  return {
    id: name,
    name,
    description:
      item.reward.unlock ?? `Distinction associée à l’expédition ${item.title}.`,
    expeditionId: item.id,
  };
}

/** Frontière remplaçable par l’API HERITIA sans modifier les pages. */
export const expeditionsService = {
  async snapshot(): Promise<ExpeditionsSnapshot> {
    if (usesCentralContentApi()) {
      const published = await getPublishedExpeditions();
      return {
        expeditions: published.map(toExpedition),
        sections: expeditionSections,
        badges: published.flatMap((item) => {
          const badge = badgeFor(item);
          return badge ? [badge] : [];
        }),
      };
    }
    return structuredClone(expeditionsSnapshot);
  },
};
