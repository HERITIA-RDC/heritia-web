import { useAuth } from "@/shared/auth";
import { InstitutionDashboard } from "../components/dashboard/InstitutionDashboard";
import { PlayerDashboard } from "../components/dashboard/PlayerDashboard";

const institutionTypes = new Set(["school", "university", "museum"]);

export function ProfilePage() {
  const { profileType } = useAuth();

  return institutionTypes.has(profileType ?? "") ? (
    <InstitutionDashboard />
  ) : (
    <PlayerDashboard />
  );
}
