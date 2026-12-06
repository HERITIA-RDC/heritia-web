import type { InstitutionSummary } from "@/shared/auth/auth.types";

export interface InstitutionAnnouncement {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
}

export interface InstitutionResource {
  id: string;
  title: string;
  summary: string;
  type: "PUBLICATION" | "QUIZ" | "EXPEDITION" | "EVENT" | "ACTIVITY";
  path?: string;
  startsAt?: string;
  endsAt?: string;
}

export interface PlayerInstitutionSpace {
  institution: InstitutionSummary & {
    logoUrl?: string;
    description?: string;
  };
  affiliationStatus: "DECLARED" | "VERIFIED";
  announcements: readonly InstitutionAnnouncement[];
  resources: readonly InstitutionResource[];
}
