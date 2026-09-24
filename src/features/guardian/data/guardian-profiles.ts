import logo from "@/assets/images/logo-Herita2.png";
import type { GuardianProfile } from "../types/guardian.types";

// Existing culturally neutral assets only; add editorially approved profiles here.
export const guardianProfiles: GuardianProfile[] = [
  {
    id: "compass",
    name: "La Boussole",
    description: "Le repère qui accompagne vos découvertes.",
    appearance: { type: "icon", icon: "compass" },
    availability: "available",
  },
  {
    id: "heritia",
    name: "L’Empreinte HERITIA",
    description: "La signature HERITIA, au fil de votre exploration.",
    appearance: { type: "image", asset: logo },
    availability: "available",
  },
];
export const defaultProfile = guardianProfiles[0];
export function findGuardianProfile(id: string) {
  return (
    guardianProfiles.find(
      (profile) => profile.id === id && profile.availability === "available",
    ) ?? defaultProfile
  );
}
