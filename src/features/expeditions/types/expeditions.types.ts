import type { SourceReference } from "@/features/explorer/types/explorer.types";

export type ExpeditionSectionSlug =
  "lieux-historiques" | "patrimoine-naturel" | "defis" | "badges";

export type ExpeditionStatus = "locked" | "available" | "active" | "completed";

export interface ExpeditionSection {
  id: string;
  slug: ExpeditionSectionSlug;
  label: string;
  description: string;
  emptyMessage: string;
}

export interface ExpeditionRelation {
  id: string;
  type: "explorer" | "chronology" | "museum" | "article" | "passport";
  title: string;
  label: string;
  href: string;
}

export interface ExpeditionStep {
  id: string;
  title: string;
  description: string;
  content?: string;
  task?: string;
  quiz?: string;
  checkpoint?: string;
  kind: "orientation" | "reading" | "exploration" | "reflection";
  relation?: ExpeditionRelation;
  attachments?: Array<{
    id: string;
    kind: "BOOK" | "VIDEO" | "LINK" | "IMAGE";
    title: string;
    url: string;
  }>;
}

export interface ExpeditionBadge {
  id: string;
  name: string;
  description: string;
  expeditionId?: string;
}

export interface Expedition {
  id: string;
  slug: string;
  title: string;
  theme: string;
  summary: string;
  objective: string;
  image?: string;
  images?: string[];
  imageAlt: string;
  section: ExpeditionSectionSlug;
  featured?: boolean;
  prerequisiteId?: string;
  badgeId: string;
  fragmentId: string;
  steps: ExpeditionStep[];
  relations: ExpeditionRelation[];
  sources: SourceReference[];
  isDemonstration: boolean;
}

export interface ExpeditionsSnapshot {
  expeditions: Expedition[];
  sections: ExpeditionSection[];
  badges: ExpeditionBadge[];
}

export type ExpeditionsResource =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty"; data: ExpeditionsSnapshot }
  | { status: "ready"; data: ExpeditionsSnapshot };
