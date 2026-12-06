import type { GuardianPreferences } from "../types/guardian.types";

export const defaultPreferences: GuardianPreferences = {
  profileId: "avatar-02",
  suggestions: true,
  learningPrompts: false,
  recommendations: true,
  narration: true,
};
const key = (userId: string) => `heritia.guardian.preferences.v1.${userId}`;

// Same account-scoped local persistence boundary as Journey; no knowledge here.
export const guardianPreferencesService = {
  load(userId: string): GuardianPreferences {
    try {
      const raw = JSON.parse(
        localStorage.getItem(key(userId)) ?? "null",
      ) as Partial<GuardianPreferences> | null;
      if (!raw || typeof raw !== "object") return { ...defaultPreferences };
      return {
        profileId:
          typeof raw.profileId === "string"
            ? raw.profileId
            : defaultPreferences.profileId,
        suggestions:
          typeof raw.suggestions === "boolean" ? raw.suggestions : true,
        learningPrompts:
          typeof raw.learningPrompts === "boolean"
            ? raw.learningPrompts
            : false,
        recommendations:
          typeof raw.recommendations === "boolean" ? raw.recommendations : true,
        narration: typeof raw.narration === "boolean" ? raw.narration : true,
      };
    } catch {
      return { ...defaultPreferences };
    }
  },
  save(userId: string, preferences: GuardianPreferences) {
    localStorage.setItem(key(userId), JSON.stringify(preferences));
  },
};
