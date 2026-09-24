/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from "react";
import { useAuth } from "@/shared/auth";
import { findGuardianProfile } from "../data/guardian-profiles";
import { guardianPreferencesService } from "../services/guardian-preferences.service";
import type {
  GuardianContext,
  GuardianConversation,
  GuardianIdentity,
  GuardianPreferences,
  GuardianProfile,
} from "../types/guardian.types";

interface GuardianContextValue {
  active: GuardianContext | null;
  setActive: React.Dispatch<React.SetStateAction<GuardianContext | null>>;
  identity: GuardianIdentity;
  profile: GuardianProfile;
  preferences: GuardianPreferences;
  savePreferences: (preferences: GuardianPreferences) => void;
  conversation: GuardianConversation;
  setConversation: React.Dispatch<React.SetStateAction<GuardianConversation>>;
}
const Context = createContext<GuardianContextValue | null>(null);
function GuardianSession({
  children,
  userId,
}: {
  children: ReactNode;
  userId: string;
}) {
  const [active, setActive] = useState<GuardianContext | null>(null);
  const [preferences, setPreferences] = useState(() =>
    guardianPreferencesService.load(userId),
  );
  const [conversation, setConversation] = useState<GuardianConversation>({
    messages: [],
  });
  const profile = findGuardianProfile(preferences.profileId);
  function savePreferences(next: GuardianPreferences) {
    const valid = {
      ...next,
      profileId: findGuardianProfile(next.profileId).id,
    };
    guardianPreferencesService.save(userId, valid);
    setPreferences(valid);
  }
  return (
    <Context.Provider
      value={{
        active,
        setActive,
        profile,
        identity: { name: "Gardien de la Mémoire", profileId: profile.id },
        preferences,
        savePreferences,
        conversation,
        setConversation,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function GuardianProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? "visitor";
  // Account changes clear ephemeral context/history, preventing cross-account leaks.
  return (
    <GuardianSession key={userId} userId={userId}>
      {children}
    </GuardianSession>
  );
}
export function useGuardian() {
  const context = useContext(Context);
  if (!context) throw new Error("GuardianProvider est requis.");
  return context;
}
