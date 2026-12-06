import type { AuthUser } from "./auth.types";
import type { UserProfileType } from "@/shared/profile/profile.types";

export interface StoredProfile {
  user: AuthUser;
  salt: string;
  passwordHash: string;
  verified: boolean;
  step: "verify-email" | "first-login" | "personalization" | "account-created" | "done";
  interests: string[];
  province?: string;
  age?: string;
  sex?: string;
  profile?: string;
  profileType?: UserProfileType;
}

const profilesKey = "heritia.auth.profiles.v1";
const sessionKey = "heritia.auth.session.v1";

// Ce service isole le stockage temporaire pour préparer son remplacement par une API.
export const authService = {
  profiles(): StoredProfile[] {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(profilesKey) ?? "[]");
      return Array.isArray(value) ? value as StoredProfile[] : [];
    } catch { return []; }
  },
  saveProfiles(profiles: StoredProfile[]) { localStorage.setItem(profilesKey, JSON.stringify(profiles)); },
  session(): string | null { return localStorage.getItem(sessionKey); },
  saveSession(id: string | null) {
    if (id) localStorage.setItem(sessionKey, id);
    else localStorage.removeItem(sessionKey);
  },
  async hash(password: string, salt: string): Promise<string> {
    const bytes = new TextEncoder().encode(`${salt}:${password}`);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  },
};
