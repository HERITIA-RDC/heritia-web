import type { ProfileDetails } from "./profile.types";

const profileDetailsKey = "heritia.user.profile-details.v1";

type StoredProfileDetails = Record<string, ProfileDetails>;

function storedProfiles(): StoredProfileDetails {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(profileDetailsKey) ?? "{}",
    );

    return value && typeof value === "object"
      ? (value as StoredProfileDetails)
      : {};
  } catch {
    return {};
  }
}

/**
 * Frontière temporaire de persistance des informations de profil.
 * Les objets File n'entrent jamais ici : seuls leurs métadonnées sont stockées.
 */
export const profileService = {
  get(userId: string): ProfileDetails | undefined {
    return storedProfiles()[userId];
  },

  save(userId: string, details: ProfileDetails): void {
    localStorage.setItem(
      profileDetailsKey,
      JSON.stringify({ ...storedProfiles(), [userId]: details }),
    );
  },

  remove(userId: string): void {
    const profiles = storedProfiles();
    delete profiles[userId];
    localStorage.setItem(profileDetailsKey, JSON.stringify(profiles));
  },
};
