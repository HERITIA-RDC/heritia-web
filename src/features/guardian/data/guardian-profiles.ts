import logo from "@/assets/images/logo-Herita2.png";
import avatar02 from "@/assets/avatars/Red-brown mask in a short open robe-2.png";
import avatar03 from "@/assets/avatars/Masked figure in open-bottom robe-3.png";
import avatar04 from "@/assets/avatars/Carved mask in a two-tone robe-4.png";
import avatar05 from "@/assets/avatars/Coral Masked Avatar in Continuous Robe-5.png";
import avatar06 from "@/assets/avatars/Fan-faced avatar in a continuous robe-6.png";
import avatar07 from "@/assets/avatars/Patterned hollow robe avatar-17.png";
import avatar08 from "@/assets/avatars/Masked Avatar in an Open-Bottom Robe-8.png";
import avatar09 from "@/assets/avatars/Masked avatar in a hollow open robe-9.png";
import avatar10 from "@/assets/avatars/Long-nosed avatar in an open-bottom robe-18.png";
import avatar11 from "@/assets/avatars/Masked avatar in marbled robe-11.png";
import avatar12 from "@/assets/avatars/Compact black avatar in open-bottom robe-12.png";
import avatar13 from "@/assets/avatars/Colorful masked avatar in hollow marbled robe-13.png";
import avatar14 from "@/assets/avatars/Orange Crescent-Headed Avatar in a Hollow Robe-14.png";
import avatar15 from "@/assets/avatars/Crescent-headed avatar in a pale robe-15.png";
import avatar16 from "@/assets/avatars/Compact Avatar in Patterned Open Robe-16.png";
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
  ...[avatar02, avatar03, avatar04, avatar05, avatar06, avatar07, avatar08, avatar09, avatar10, avatar11, avatar12, avatar13, avatar14, avatar15, avatar16].map((asset, index): GuardianProfile => ({
    id: `avatar-${String(index + 2).padStart(2, "0")}`,
    name: `Gardien ${String(index + 1).padStart(2, "0")}`,
    description: "Avatar officiel HERITIA.",
    appearance: { type: "image", asset },
    availability: "available",
  })),
];
export const defaultProfile = guardianProfiles[2];
export function findGuardianProfile(id: string) {
  return (
    guardianProfiles.find(
      (profile) => profile.id === id && profile.availability === "available",
    ) ?? defaultProfile
  );
}
