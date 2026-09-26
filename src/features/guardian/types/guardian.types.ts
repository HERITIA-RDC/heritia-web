import type {
  ExplorerDomainId,
  SourceReference,
  ExplorerContentKind,
  ExplorerNarrativeKind,
} from "@/features/explorer/types/explorer.types";
import type { DateRange } from "@/features/chronology/types/chronology.types";
import type {
  MuseumCollection,
  MuseumInstitution,
  MuseumObject,
  MuseumSource,
} from "@/features/museum/types/museum.types";

export type GuardianAppearance =
  | { type: "icon"; icon: "compass" }
  | { type: "image" | "illustration"; asset: string }
  | { type: "model-3d"; model3D: string; thumbnail?: string };
export interface GuardianProfile {
  id: string;
  name: string;
  description: string;
  appearance: GuardianAppearance;
  availability: "available" | "planned";
  culturalReference?: SourceReference;
}
export interface GuardianIdentity {
  name: string;
  profileId: string;
}
export interface GuardianCapabilities {
  conversation: "unavailable" | "ready";
  narration: boolean;
  connections: boolean;
}
export interface GuardianPreferences {
  profileId: string;
  suggestions: boolean;
  learningPrompts: boolean;
  recommendations: boolean;
  narration: boolean;
}
export interface GuardianEntity {
  id: string;
  title: string;
  href?: string;
}
export interface GuardianSource {
  reference: SourceReference | MuseumSource;
  uncertainty?: "incomplete" | "disputed" | "oral-tradition" | "interpretation";
  note?: string;
}
export interface GuardianConnection {
  entity: GuardianEntity;
  relation: string;
  nature: "editorial" | "documented";
  source?: GuardianSource;
}
export interface GuardianReading extends GuardianEntity {
  text: string;
  kind: ExplorerContentKind;
  narrativeKind?: ExplorerNarrativeKind;
}
export interface GuardianContext {
  currentModule:
    | "Explorer"
    | "Chronologie"
    | "Musée"
    | "Articles"
    | "HERITIA"
    | "Passeport"
    | "Expéditions"
    | "Communautés"
    | "Profil";
  currentDomain?: ExplorerDomainId | string;
  currentEntity?: GuardianEntity;
  currentArticle?: GuardianEntity;
  currentCategory?: GuardianEntity;
  currentPeriod?: GuardianEntity & { dates?: DateRange };
  currentTerritory?: GuardianEntity;
  currentMuseum?: MuseumInstitution;
  currentCollection?: MuseumCollection;
  currentObject?: MuseumObject;
  currentStory?: GuardianEntity;
  currentReading?: GuardianReading;
  currentExpedition?: GuardianEntity;
  currentStep?: GuardianEntity;
  currentCommunity?: GuardianEntity;
  currentDiscussion?: GuardianEntity;
  currentContribution?: GuardianEntity;
  relatedEntities: GuardianConnection[];
  sourceReferences: GuardianSource[];
  questions?: string[];
}
export type GuardianNarrationState =
  "idle" | "preparing" | "reading" | "paused" | "completed" | "error";
export interface GuardianMessage {
  id: string;
  role: "user" | "guardian";
  content: string;
  context: GuardianContext;
  sources: GuardianSource[];
  status?: "unavailable" | "documented" | "error";
}
export interface GuardianConversation {
  messages: GuardianMessage[];
}
