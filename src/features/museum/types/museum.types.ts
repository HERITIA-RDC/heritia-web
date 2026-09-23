export type MuseumSectionId =
  | "collections"
  | "objets"
  | "institutions"
  | "expositions"
  | "visites"
  | "archives"
  | "arts"
  | "evenements"
  | "actualites"
  | "bibliotheque";

export type MuseumDataOrigin = "heritia-documentation" | "museum-partner";
export type MuseumPartnershipStatus = "none" | "verified";

export interface MuseumSource {
  origin: MuseumDataOrigin;
  title: string;
  reference?: string;
  rights?: string;
  license?: string;
}

export interface MuseumInstitution {
  id: string;
  name: string;
  location?: string;
  description?: string;
  partnershipStatus: MuseumPartnershipStatus;
  source: MuseumSource;
}

export interface MuseumCollection {
  id: string;
  title: string;
  description?: string;
  periodIds: string[];
  territoryIds: string[];
  institutionId?: string;
  objectIds: string[];
  source: MuseumSource;
}

export interface MuseumObject3DAsset {
  status: "unavailable" | "ready" | "unsupported";
  modelUrl?: string;
  thumbnailUrl?: string;
  format?: "glb" | "gltf" | "usdz";
  annotations?: { id: string; label: string; description?: string }[];
  credits?: string;
  source?: string;
  license?: string;
}

export interface MuseumObject {
  id: string;
  /** Identifiant partagé avec Explorer pour éviter une seconde base d'œuvres. */
  explorerEntityId?: string;
  title: string;
  type?: string;
  date?: string;
  creator?: string;
  origin?: string;
  territoryId?: string;
  periodId?: string;
  peopleIds?: string[];
  eventIds?: string[];
  institutionId?: string;
  collectionId?: string;
  description?: string;
  imageUrl?: string;
  asset3d?: MuseumObject3DAsset;
  source: MuseumSource;
}

export interface MuseumNotificationPreference {
  userId: string;
  institutionIds: string[];
  collectionIds: string[];
  topics: Array<"exhibition" | "event" | "collection-update" | "news">;
  enabled: boolean;
}

export interface MuseumArchiveRecord {
  id: string;
  title: string;
  type?:
    | "document"
    | "photograph"
    | "correspondence"
    | "manuscript"
    | "map"
    | "testimony"
    | "media";
  date?: string;
  creator?: string;
  institutionId?: string;
  collectionId?: string;
  source: MuseumSource;
}

export interface MuseumTimedContent {
  id: string;
  title: string;
  institutionId?: string;
  startsAt?: string;
  endsAt?: string;
  source: MuseumSource;
}

export interface MuseumGuidedTour {
  id: string;
  title: string;
  roomIds: string[];
  objectIds: string[];
  source: MuseumSource;
}

export interface MuseumSnapshot {
  institutions: MuseumInstitution[];
  collections: MuseumCollection[];
  objects: MuseumObject[];
  archives: MuseumArchiveRecord[];
  exhibitions: MuseumTimedContent[];
  events: MuseumTimedContent[];
  news: MuseumTimedContent[];
  tours: MuseumGuidedTour[];
}

export type MuseumResource<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty"; data: T }
  | { status: "ready"; data: T };

export interface GuardianMuseumContext {
  environment: "museum";
  topicId: string;
  topicTitle: string;
  source: MuseumSource;
  content?: {
    id: string;
    title: string;
    kind: "orientation";
    text: string;
  };
}
