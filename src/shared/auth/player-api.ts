import type {
  AccountStatus,
  DocumentVerificationStatus,
  EmailVerificationStatus,
  InstitutionSummary,
  InstitutionType,
  PasswordResetChallenge,
  PlayerAffiliation,
  PlayerAffiliationRequest,
  PlayerMode,
  PlayerOverview,
  PlayerRegistrationDetails,
  RegistrationChallenge,
} from "./auth.types";
import type {
  PlayerCommunicationPage,
  PlayerConversation,
  PlayerMessage,
  PlayerNotification,
  SendPlayerMessageInput,
} from "../player/player-communications.types";
import type { PlayerInstitutionSpace } from "../player/player-institution.types";
import type { JourneyState } from "@/features/user/services/journey.service";

export interface ApiPlayer {
  id: string;
  email: string;
  username: string;
  displayName: string | null;
  avatarUrl?: string | null;
  emailVerified: boolean;
  roles: string[];
  profileType?: "independent" | "pupil" | "student";
  accountStatus?: AccountStatus;
  emailVerificationStatus?: EmailVerificationStatus;
  playerMode?: PlayerMode;
  affiliation?: PlayerAffiliation;
  documentVerificationStatus?: DocumentVerificationStatus;
}

interface Credentials {
  accessToken: string;
  refreshToken: string;
}

export interface PlayerSession extends Credentials {
  user: ApiPlayer;
}

export interface PlayerSessionInfo {
  id: string;
  userAgent: string | null;
  ipAddress: string | null;
  createdAt: string;
  expiresAt: string;
  isCurrent: boolean;
}

export type PlayerFavoriteKind = "contribution" | "expedition" | "articles" | "museum" | "parks" | "explorer" | "chronology";

export interface PlayerFavorite {
  id: string;
  resourceKind: PlayerFavoriteKind;
  resourceId: string;
  createdAt: string;
  available: boolean;
  resource: { id?: string; slug?: string; title?: string; detail?: string } | null;
}

export interface PlayerPersonalProfile {
  firstName: string;
  lastName: string;
  displayName: string | null;
  bio: string | null;
  country: string | null;
  locale: string;
  photoUrl: string | null;
  updatedAt: string;
}

export type ApiOAuthCompletion =
  | {
      status: "authenticated";
      session: PlayerSession;
    }
  | {
      status: "profile_required";
      continuationId: string;
    };

const apiUrl = (import.meta.env.VITE_HERITIA_API_URL || "/api/v1").replace(
  /\/$/,
  "",
);
export function playerMediaUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//.test(path)) return path;
  if (typeof window === "undefined") return path;
  return resolvePlayerMediaUrl(path, import.meta.env.VITE_HERITIA_API_URL || "/api/v1", window.location.origin);
}

export function resolvePlayerMediaUrl(path: string, apiBase: string, siteOrigin: string): string {
  const base = new URL(apiBase, siteOrigin);
  return new URL(path, base).toString();
}
const playerAuthPath = (
  import.meta.env.VITE_HERITIA_PLAYER_AUTH_PATH || "/player-auth"
).replace(/^\/?/, "/");
const playerAuthUrl = `${apiUrl}${playerAuthPath}`;
const playerRegistrationPath = (
  import.meta.env.VITE_HERITIA_PLAYER_REGISTRATION_PATH || "/player-auth"
).replace(/^\/?/, "/");
const playerRegistrationUrl = `${apiUrl}${playerRegistrationPath}`;
const refreshKey = "heritia.player.refresh.v2";
const challengeKey = "heritia.player.registration.v1";
const resetChallengeKey = "heritia.player.password-reset.v1";
const resetGrantKey = "heritia.player.password-grant.v1";
let pendingRestore: Promise<PlayerSession | null> | null = null;
let pendingRefresh: Promise<Credentials> | null = null;
let currentAccessToken: string | null = null;

class PlayerApiError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function apiRequest<T>(
  url: string,
  options: RequestInit = {},
  retryAfterRefresh = true,
): Promise<T> {
  let response: Response;

  try {
    const timeout = AbortSignal.timeout(options.body instanceof FormData ? 60_000 : 15_000);
    response = await fetch(url, {
      ...options,
      signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new PlayerApiError("Le serveur met trop de temps à répondre. Réessayez.", 408, "REQUEST_TIMEOUT");
    }
    throw new Error("Connexion à HERITIA impossible. Réessayez plus tard.", { cause: error });
  }

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const bearer = new Headers(options.headers).get("Authorization");
    if (retryAfterRefresh && response.status === 401 && bearer?.startsWith("Bearer ")) {
      const staleToken = bearer.slice("Bearer ".length);
      const credentials = currentAccessToken && currentAccessToken !== staleToken
        ? { accessToken: currentAccessToken }
        : await refreshCredentials();
      const headers = new Headers(options.headers);
      headers.set("Authorization", `Bearer ${credentials.accessToken}`);
      return apiRequest<T>(url, {
        ...options,
        headers,
      }, false);
    }
    const error =
      payload && typeof payload === "object" && "error" in payload
        ? (payload.error as { message?: string; code?: string })
        : undefined;
    const messages: Record<string, string> = {
      EMAIL_CONFLICT: "Cette adresse e-mail possède déjà un compte.",
      USERNAME_CONFLICT: "Ce nom d'utilisateur est déjà utilisé.",
      OTP_EXPIRED: "Ce code a expiré. Demandez un nouveau code.",
      OTP_INVALID: "Le code saisi est incorrect.",
      OTP_ATTEMPTS_EXCEEDED:
        "Le nombre maximal de tentatives est atteint. Demandez un nouveau code.",
      RESEND_TOO_SOON:
        "Veuillez attendre la fin du délai avant de demander un nouveau code.",
    };

    throw new PlayerApiError(
      (error?.code && messages[error.code]) ||
        error?.message ||
        "La demande a échoué. Réessayez.",
      response.status,
      error?.code,
    );
  }

  if (!payload || typeof payload !== "object" || !("data" in payload)) {
    throw new Error("Réponse inattendue du serveur HERITIA.");
  }

  return payload.data as T;
}

async function refreshCredentials(): Promise<Credentials> {
  pendingRefresh ??= (async () => {
    const refreshToken = sessionStorage.getItem(refreshKey);
    if (!refreshToken) {
      throw new PlayerApiError("Votre session a expiré. Reconnectez-vous.", 401, "SESSION_REQUIRED");
    }
    try {
      const credentials = await apiRequest<Credentials>(
        `${playerAuthUrl}/refresh`,
        jsonOptions({ refreshToken }),
        false,
      );
      if (sessionStorage.getItem(refreshKey) !== refreshToken) {
        throw new PlayerApiError("La session a changé. Réessayez.", 401, "SESSION_CHANGED");
      }
      currentAccessToken = credentials.accessToken;
      sessionStorage.setItem(refreshKey, credentials.refreshToken);
      return credentials;
    } catch (error) {
      if (error instanceof PlayerApiError && (error.status === 401 || error.status === 403)) {
        if (sessionStorage.getItem(refreshKey) === refreshToken) {
          currentAccessToken = null;
          sessionStorage.removeItem(refreshKey);
        }
      }
      throw error;
    }
  })().finally(() => {
    pendingRefresh = null;
  });
  return pendingRefresh;
}

function jsonOptions(body: unknown, accessToken?: string): RequestInit {
  return {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: JSON.stringify(body),
  };
}

function storeSession(session: PlayerSession): PlayerSession {
  currentAccessToken = session.accessToken;
  sessionStorage.setItem(refreshKey, session.refreshToken);
  return session;
}

function authenticatedOptions(
  method: "GET" | "POST" | "PATCH" | "DELETE" = "GET",
  body?: unknown,
): RequestInit {
  if (!currentAccessToken) {
    throw new PlayerApiError(
      "Votre session a expiré. Reconnectez-vous pour continuer.",
      401,
      "SESSION_REQUIRED",
    );
  }

  return {
    method,
    headers: {
      Authorization: `Bearer ${currentAccessToken}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  };
}

function authenticatedFormOptions(form: FormData): RequestInit {
  if (!currentAccessToken) {
    throw new PlayerApiError(
      "Votre session a expiré. Reconnectez-vous pour continuer.",
      401,
      "SESSION_REQUIRED",
    );
  }

  return {
    method: "POST",
    headers: {
      Authorization: `Bearer ${currentAccessToken}`,
    },
    body: form,
  };
}

function ensurePlayer(user: ApiPlayer): void {
  if (
    !user ||
    !Array.isArray(user.roles) ||
    !user.roles.includes("LEARNER") ||
    user.roles.some((role) => role !== "LEARNER")
  ) {
    throw new PlayerApiError(
      "Ce compte appartient à HERITIA Admin. Utilisez son espace de connexion.",
      403,
      "ADMIN_ACCOUNT",
    );
  }
}

function saveChallenge(challenge: RegistrationChallenge): void {
  sessionStorage.setItem(challengeKey, JSON.stringify(challenge));
}

function readChallenge(): RegistrationChallenge | null {
  const raw = sessionStorage.getItem(challengeKey);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as RegistrationChallenge;
  } catch {
    sessionStorage.removeItem(challengeKey);
    return null;
  }
}

function saveResetChallenge(challenge: PasswordResetChallenge): void {
  sessionStorage.setItem(resetChallengeKey, JSON.stringify(challenge));
}

function readResetChallenge(): PasswordResetChallenge | null {
  const raw = sessionStorage.getItem(resetChallengeKey);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as PasswordResetChallenge;
  } catch {
    sessionStorage.removeItem(resetChallengeKey);
    return null;
  }
}

function registrationForm(details: PlayerRegistrationDetails): FormData {
  const form = new FormData();
  const { documents, ...profile } = details;

  form.append(
    "registration",
    new Blob([JSON.stringify(profile)], {
      type: "application/json",
    }),
  );

  documents.forEach((document) => {
    form.append(document.kind, document.file, document.file.name);
  });

  return form;
}

function affiliationForm(request: PlayerAffiliationRequest): FormData {
  const form = new FormData();
  const { documents, ...affiliation } = request;

  form.append(
    "affiliation",
    new Blob([JSON.stringify(affiliation)], {
      type: "application/json",
    }),
  );

  documents.forEach((document) => {
    form.append(document.kind, document.file, document.file.name);
  });

  return form;
}

export const playerApi = {
  getRegistrationChallenge: readChallenge,
  getPasswordResetChallenge: readResetChallenge,

  async startRegistration(details: PlayerRegistrationDetails) {
    if (playerRegistrationPath === "/auth") {
      throw new Error(
        "L'inscription joueur nécessite le service HERITIA avec vérification e-mail et conservation des justificatifs.",
      );
    }

    let challenge: RegistrationChallenge;

    try {
      challenge = await apiRequest<RegistrationChallenge>(
        `${playerRegistrationUrl}/registrations`,
        {
          method: "POST",
          body: registrationForm(details),
        },
      );
    } catch (error) {
      if (error instanceof PlayerApiError && error.status === 404) {
        throw new Error(
          "Le service d'inscription joueur HERITIA n'est pas encore disponible. Aucun compte n'a été créé.",
          { cause: error },
        );
      }

      throw error;
    }

    saveChallenge(challenge);
    return {
      status: "verification_required" as const,
      challenge,
    };
  },

  async verifyRegistration(registrationId: string, code: string) {
    const session = await apiRequest<PlayerSession>(
      `${playerRegistrationUrl}/registrations/${encodeURIComponent(registrationId)}/verify`,
      jsonOptions({ code }),
    );

    ensurePlayer(session.user);
    storeSession(session);
    sessionStorage.removeItem(challengeKey);
    return session;
  },

  async resendRegistrationCode(registrationId: string) {
    const challenge = await apiRequest<RegistrationChallenge>(
      `${playerRegistrationUrl}/registrations/${encodeURIComponent(registrationId)}/resend`,
      jsonOptions({}),
    );

    saveChallenge(challenge);
    return challenge;
  },

  async searchInstitutions(query: string, type: InstitutionType) {
    const parameters = new URLSearchParams({ query });
    const institutions = await apiRequest<
      Array<{
        id: string;
        name: string;
        type: string;
        country: string;
        city: string;
        status: "VERIFIED";
      }>
    >(`${apiUrl}/admin-access/institutions?${parameters.toString()}`);
    const expectedType = type === "SCHOOL" ? "SCHOOL_ADMIN" : "UNIVERSITY_ADMIN";

    return institutions
      .filter((institution) => institution.type === expectedType)
      .map((institution): InstitutionSummary => ({
        id: institution.id,
        name: institution.name,
        type,
        country: institution.country,
        city: institution.city,
      }));
  },

  startOAuth(provider: "google" | "apple") {
    const returnTo = `${window.location.origin}/auth/oauth/callback`;
    const parameters = new URLSearchParams({ returnTo });
    window.location.assign(
      `${playerAuthUrl}/oauth/${provider}/start?${parameters.toString()}`,
    );
  },

  async completeOAuth(flowId: string) {
    const result = await apiRequest<ApiOAuthCompletion>(
      `${playerAuthUrl}/oauth/complete`,
      jsonOptions({ flowId }),
    );

    if (result.status === "authenticated") {
      ensurePlayer(result.session.user);
      storeSession(result.session);
    }

    return result;
  },

  async requestPasswordReset(email: string) {
    const challenge = await apiRequest<PasswordResetChallenge>(
      `${playerAuthUrl}/password/forgot`,
      jsonOptions({ email }),
    );

    const savedChallenge = { ...challenge, email };
    sessionStorage.removeItem(resetGrantKey);
    saveResetChallenge(savedChallenge);
    return savedChallenge;
  },

  async verifyPasswordReset(resetId: string, code: string) {
    const result = await apiRequest<{ resetGrant: string }>(
      `${playerAuthUrl}/password/verify`,
      jsonOptions({ resetId, code }),
    );

    sessionStorage.setItem(resetGrantKey, JSON.stringify({ value: result.resetGrant, expiresAt: Date.now() + 10 * 60_000 }));
    return result.resetGrant;
  },

  getPasswordResetGrant(): string | null {
    try {
      const saved = JSON.parse(sessionStorage.getItem(resetGrantKey) ?? "null") as { value?: string; expiresAt?: number } | null;
      if (saved?.value && typeof saved.expiresAt === "number" && saved.expiresAt > Date.now()) return saved.value;
    } catch { /* Invalid local grant. */ }
    sessionStorage.removeItem(resetGrantKey);
    return null;
  },

  clearPasswordResetGrant() {
    sessionStorage.removeItem(resetGrantKey);
  },

  async resetPassword(
    resetGrant: string,
    password: string,
    confirmation: string,
  ) {
    await apiRequest<null>(
      `${playerAuthUrl}/password/reset`,
      jsonOptions({
        resetGrant,
        newPassword: password,
        confirmPassword: confirmation,
        revokePreviousSessions: true,
      }),
    );
    sessionStorage.removeItem(resetChallengeKey);
    sessionStorage.removeItem(resetGrantKey);
  },

  async login(email: string, password: string) {
    const session = await apiRequest<PlayerSession>(
      `${playerAuthUrl}/login`,
      jsonOptions({ email, password }),
    );

    ensurePlayer(session.user);
    storeSession(session);
    return session;
  },

  async getPlayerOverview() {
    return apiRequest<PlayerOverview>(
      `${apiUrl}/players/me`,
      authenticatedOptions(),
    );
  },

  async getPersonalProfile(): Promise<PlayerPersonalProfile> {
    return apiRequest(`${apiUrl}/players/me/profile`, authenticatedOptions());
  },

  async updatePersonalProfile(input: { displayName?: string; bio?: string | null; country?: string | null; locale?: "fr" | "en" }): Promise<PlayerPersonalProfile> {
    return apiRequest(`${apiUrl}/players/me/profile`, authenticatedOptions("PATCH", input));
  },

  async savePhoto(file: File): Promise<PlayerPersonalProfile> {
    const form = new FormData();
    form.append("photo", file, file.name);
    return apiRequest(`${apiUrl}/players/me/photo`, authenticatedFormOptions(form));
  },

  async removePhoto(): Promise<PlayerPersonalProfile> {
    return apiRequest(`${apiUrl}/players/me/photo`, authenticatedOptions("DELETE"));
  },

  async listSessions(): Promise<{ items: PlayerSessionInfo[] }> {
    return apiRequest(`${apiUrl}/players/me/sessions`, authenticatedOptions());
  },

  async revokeSession(id: string): Promise<void> {
    await apiRequest(`${apiUrl}/players/me/sessions/${encodeURIComponent(id)}`, authenticatedOptions("DELETE"));
  },

  async revokeAllSessions(): Promise<void> {
    await apiRequest(`${apiUrl}/players/me/sessions`, authenticatedOptions("DELETE"));
  },

  async listFavorites(): Promise<{ items: PlayerFavorite[] }> {
    return apiRequest(`${apiUrl}/players/me/favorites`, authenticatedOptions());
  },

  async addFavorite(resourceKind: PlayerFavoriteKind, resourceId: string): Promise<PlayerFavorite> {
    return apiRequest(`${apiUrl}/players/me/favorites`, authenticatedOptions("POST", { resourceKind, resourceId }));
  },

  async removeFavorite(id: string): Promise<void> {
    await apiRequest(`${apiUrl}/players/me/favorites/${encodeURIComponent(id)}`, authenticatedOptions("DELETE"));
  },

  async getJourney() {
    return apiRequest<JourneyState>(
      `${apiUrl}/players/me/journey`,
      authenticatedOptions(),
    );
  },

  async recordJourneyEvent(input: { type: "start" | "step"; expeditionId: string; stepId?: string; answer?: string }) {
    return apiRequest<JourneyState>(
      `${apiUrl}/players/me/journey/events`,
      authenticatedOptions("POST", input),
    );
  },

  async activatePlayerMode() {
    return apiRequest<PlayerOverview>(
      `${apiUrl}/players/me/player-mode`,
      authenticatedOptions("POST", { mode: "PLAYER" }),
    );
  },

  async requestInstitutionAffiliation(request: PlayerAffiliationRequest) {
    return apiRequest<PlayerOverview>(
      `${apiUrl}/players/me/affiliations`,
      authenticatedFormOptions(affiliationForm(request)),
    );
  },

  async listNotifications() {
    return apiRequest<PlayerCommunicationPage<PlayerNotification>>(
      `${apiUrl}/players/me/notifications`,
      authenticatedOptions(),
    );
  },

  async markNotificationRead(id: string, read = true) {
    return apiRequest<PlayerNotification>(
      `${apiUrl}/players/me/notifications/${encodeURIComponent(id)}`,
      authenticatedOptions("PATCH", { read }),
    );
  },

  async markAllNotificationsRead() {
    return apiRequest<{ updated: number }>(
      `${apiUrl}/players/me/notifications/mark-all`,
      authenticatedOptions("POST", {}),
    );
  },

  async listConversations() {
    return apiRequest<PlayerCommunicationPage<PlayerConversation>>(
      `${apiUrl}/players/me/messages`,
      authenticatedOptions(),
    );
  },

  async sendMessage(input: SendPlayerMessageInput) {
    return apiRequest<PlayerMessage>(
      `${apiUrl}/players/me/messages`,
      authenticatedOptions("POST", input),
    );
  },

  async markMessageRead(id: string) {
    return apiRequest<PlayerMessage>(
      `${apiUrl}/players/me/messages/${encodeURIComponent(id)}/read`,
      authenticatedOptions("POST", {}),
    );
  },

  async getInstitutionSpace() {
    return apiRequest<PlayerInstitutionSpace>(
      `${apiUrl}/players/me/institution`,
      authenticatedOptions(),
    );
  },

  restore(): Promise<PlayerSession | null> {
    pendingRestore ??= restoreSession().finally(() => {
      pendingRestore = null;
    });
    return pendingRestore;
  },

  signOut() {
    const token = sessionStorage.getItem(refreshKey);
    currentAccessToken = null;
    sessionStorage.removeItem(refreshKey);

    if (token) {
      void apiRequest<null>(
        `${playerAuthUrl}/logout`,
        jsonOptions({ refreshToken: token }),
      ).catch(() => {});
    }
  },
};

async function restoreSession(): Promise<PlayerSession | null> {
  const token = sessionStorage.getItem(refreshKey);

  if (!token) {
    return null;
  }

  try {
    const credentials = await refreshCredentials();
    currentAccessToken = credentials.accessToken;
    sessionStorage.setItem(refreshKey, credentials.refreshToken);

    const user = await apiRequest<ApiPlayer>(`${playerAuthUrl}/me`, {
      headers: {
        Authorization: `Bearer ${credentials.accessToken}`,
      },
    }, false);
    ensurePlayer(user);
    return storeSession({ ...credentials, user });
  } catch (error) {
    if (
      error instanceof PlayerApiError &&
      (error.status === 401 || error.status === 403)
    ) {
      sessionStorage.removeItem(refreshKey);
    }

    currentAccessToken = null;

    return null;
  }
}
