export type PublicContentDomain =
  | "articles"
  | "museum"
  | "parks"
  | "explorer"
  | "chronology";

export interface PublicMedia {
  id: string;
  name: string;
  type: "IMAGE" | "DOCUMENT" | "PDF" | "VIDEO" | "AUDIO";
  mimeType?: string;
  previewUrl?: string;
}

export interface PublicContribution {
  id: string;
  title: string;
  subtitle?: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  type: string;
  category: string;
  subcategory?: string;
  contributorId: string;
  contributorName: string;
  institution: string;
  location?: string;
  period?: string;
  contentDate?: string;
  language: string;
  tags: string[];
  references: string[];
  sources: string[];
  relations: string[];
  links?: Array<{ id: string; label: string; url: string }>;
  media: PublicMedia[];
  status: "PUBLISHED";
  updatedAt: string;
  officialPublication: {
    publishedAt: string;
    visibleOnWeb: true;
  };
}

export interface PublicExpeditionStep {
  id: string;
  kind?: "orientation" | "reading" | "exploration" | "reflection";
  title: string;
  description: string;
  content: string;
  task: string;
  quiz?: string;
  checkpoint: string;
  location?: string;
  media?: string;
  reward?: string;
  attachments?: Array<{
    id: string;
    kind: "BOOK" | "VIDEO" | "LINK" | "IMAGE";
    title: string;
    url: string;
  }>;
}

export interface PublicExpedition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coverName: string;
  coverImages?: string[];
  category: string;
  type: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  estimatedDuration: string;
  startDate: string;
  endDate: string;
  registrationStart: string;
  registrationEnd: string;
  location: string;
  mode: "REMOTE" | "PHYSICAL" | "HYBRID";
  audience: string;
  prerequisites?: {
    previousExpedition?: string;
    requiredQuiz?: string;
    passportRequirement?: string;
    requiredBadge?: string;
  };
  steps: PublicExpeditionStep[];
  reward: {
    points: number;
    badge?: string;
    title?: string;
    passportStamp?: string;
    progression: number;
    unlock?: string;
  };
  status: "PUBLISHED";
  updatedAt: string;
  officialPublication: {
    publishedAt: string;
    visibleOnWeb: true;
  };
}

export interface PublicWeeklyTreasure {
  id: string;
  slug: string;
  title: string;
  description: string;
  story: string;
  imageUrl: string;
  sourceDate: string;
  sourcePlace: string;
  sourceReference: string;
  linkedArticleSlug?: string | null;
  linkedResources?: Array<{
    id: string;
    kind: "ARTICLE" | "LINK" | "DOCUMENT";
    title: string;
    url: string;
  }>;
  authorId: string;
  authorName: string;
  workspaceName: string;
  weekStart: string;
  publishedAt: string;
  status: "PUBLISHED";
}

export interface PublicHeritiaStats {
  activeMembers: number;
  institutions: number;
  communities: number;
  publishedContributions: number;
  publishedExpeditions: number;
  publishedArticles: number;
  publishedMuseumResources: number;
  publishedWeeklyTreasures: number;
  generatedAt: string;
}

export interface PublicResourceRecord {
  id: string;
  title: string;
  category: string;
  detail: string;
  status: "published";
  publishedAt?: string;
  updatedAt: string;
}

export interface PublicContentPage<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

interface ApiSuccess<T> {
  success: true;
  data: T;
}

interface ApiFailure {
  success: false;
  error: {
    code?: string;
    message: string;
    details?: unknown;
    requestId?: string;
  };
}

export class PublicContentApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;
  readonly requestId?: string;

  constructor(
    message: string,
    status: number,
    code = "HTTP_ERROR",
    details?: unknown,
    requestId?: string,
  ) {
    super(message);
    this.name = "PublicContentApiError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.requestId = requestId;
  }
}

export function publicContentErrorMessage(
  error: unknown,
  resourceLabel: string,
): string {
  if (!(error instanceof PublicContentApiError)) {
    return `${resourceLabel} est momentanément indisponible.`;
  }
  if (error.status === 0) {
    return `Le service HERITIA est injoignable. Vérifiez votre connexion puis réessayez.`;
  }
  if (error.status === 408) {
    return `Le chargement de ${resourceLabel.toLocaleLowerCase("fr")} a dépassé le délai prévu.`;
  }
  if (error.status === 403) {
    return `L’accès à ${resourceLabel.toLocaleLowerCase("fr")} n’est pas autorisé.`;
  }
  if (error.status === 404) {
    return `${resourceLabel} n’existe plus ou n’est pas publié.`;
  }
  if (error.status >= 500) {
    return `Le service HERITIA ne peut pas charger ${resourceLabel.toLocaleLowerCase("fr")} pour le moment.`;
  }
  return error.message;
}

function apiBaseUrl(): string {
  return String(import.meta.env.VITE_HERITIA_API_URL ?? "/api/v1").replace(
    /\/$/,
    "",
  );
}

export function usesCentralContentApi(): boolean {
  return import.meta.env.VITE_HERITIA_CONTENT_SOURCE !== "demo";
}

async function apiRequest<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timeout = globalThis.setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(`${apiBaseUrl()}${path}`, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    let body: ApiSuccess<T> | ApiFailure | undefined;
    try {
      body = (await response.json()) as ApiSuccess<T> | ApiFailure;
    } catch {
      throw new PublicContentApiError(
        "Le service HERITIA a renvoyé une réponse illisible.",
        response.status,
        "INVALID_RESPONSE",
      );
    }

    if (!response.ok || !body.success) {
      const failure = body.success ? undefined : body.error;
      throw new PublicContentApiError(
        failure?.message ?? `HERITIA API a répondu ${response.status}.`,
        response.status,
        failure?.code,
        failure?.details,
        failure?.requestId,
      );
    }

    return body.data;
  } catch (error) {
    if (error instanceof PublicContentApiError) throw error;
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new PublicContentApiError(
        "Le service HERITIA met trop de temps à répondre.",
        408,
        "REQUEST_TIMEOUT",
      );
    }
    throw new PublicContentApiError(
      "Impossible de joindre le service HERITIA. Vérifiez votre connexion et réessayez.",
      0,
      "NETWORK_ERROR",
    );
  } finally {
    globalThis.clearTimeout(timeout);
  }
}

function queryString(
  values: Record<string, string | number | undefined>,
): string {
  const query = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.set(key, String(value));
  });
  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
}

export function listPublishedContributions(
  options: {
    search?: string;
    type?: string;
    page?: number;
    pageSize?: number;
  } = {},
): Promise<PublicContentPage<PublicContribution>> {
  return apiRequest(
    `/content/contributions${queryString({
      search: options.search,
      type: options.type,
      page: options.page ?? 1,
      pageSize: options.pageSize ?? 100,
    })}`,
  );
}

export async function getPublishedContributions(
  options: Parameters<typeof listPublishedContributions>[0] = {},
): Promise<PublicContribution[]> {
  return (await listPublishedContributions(options)).items;
}

export function getPublishedContribution(
  idOrSlug: string,
): Promise<PublicContribution> {
  return apiRequest(`/content/contributions/${encodeURIComponent(idOrSlug)}`);
}

export async function getPublishedExpeditions(): Promise<PublicExpedition[]> {
  return (await apiRequest<PublicContentPage<PublicExpedition>>(
    "/content/expeditions",
  )).items;
}

export function getPublishedExpedition(id: string): Promise<PublicExpedition> {
  return apiRequest(`/content/expeditions/${encodeURIComponent(id)}`);
}

export async function getPublishedWeeklyTreasures(currentWeek = false): Promise<PublicWeeklyTreasure[]> {
  return (await apiRequest<{ items: PublicWeeklyTreasure[] }>(
    `/content/weekly-treasures${currentWeek ? "?currentWeek=true" : ""}`,
  )).items;
}

export function getPublicHeritiaStats(): Promise<PublicHeritiaStats> {
  return apiRequest("/content/stats");
}

export async function getPublishedResources(
  domain: PublicContentDomain,
): Promise<PublicResourceRecord[]> {
  return (await apiRequest<PublicContentPage<PublicResourceRecord>>(
    `/content/resources/${domain}`,
  )).items;
}
