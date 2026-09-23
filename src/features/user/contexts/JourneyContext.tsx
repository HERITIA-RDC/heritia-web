/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from "react";
import { useAuth } from "@/shared/auth";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import {
  journeyBadges,
  journeyExpeditions,
  type JourneyBadge,
  type JourneyExpedition,
} from "../data/journey-catalog";
import { journeyService, type JourneyState } from "../services/journey.service";

export type ExpeditionStatus = "locked" | "available" | "active" | "completed";
export type BadgeStatus = "locked" | "progress" | "unlocked";
interface JourneyValue {
  state: JourneyState;
  completedCount: number;
  badgeCount: number;
  expeditionStatus: (expedition: JourneyExpedition) => ExpeditionStatus;
  badgeStatus: (badge: JourneyBadge) => BadgeStatus;
  expeditionProgress: (expedition: JourneyExpedition) => number;
  startExpedition: (id: string) => void;
  completeStep: (expeditionId: string, stepId: string) => void;
  unlockingExpeditionId?: string;
  unlockingBadgeId?: string;
  finishExpeditionUnlock: () => void;
  finishBadgeUnlock: () => void;
}
const Context = createContext<JourneyValue | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  return (
    <JourneyStore key={user?.id ?? "visitor"} userId={user?.id}>
      {children}
    </JourneyStore>
  );
}

function JourneyStore({
  children,
  userId,
}: {
  children: ReactNode;
  userId?: string;
}) {
  const toast = useToast();
  const [state, setState] = useState<JourneyState>(() =>
    userId
      ? journeyService.load(userId)
      : { startedIds: [], completedStepIds: [], events: [] },
  );
  const [unlockingExpeditionId, setUnlockingExpeditionId] = useState<string>();
  const [unlockingBadgeId, setUnlockingBadgeId] = useState<string>();
  const completedCount = state.completedStepIds.length;
  const completed = (expedition: JourneyExpedition) =>
    expedition.steps.every((step) => state.completedStepIds.includes(step.id));

  // Ces prérequis servent uniquement au parcours de démonstration.
  // Les règles définitives seront fournies par le domaine HERITIA.
  const expeditionStatus = (
    expedition: JourneyExpedition,
  ): ExpeditionStatus => {
    if (completed(expedition)) return "completed";
    if (state.startedIds.includes(expedition.id)) return "active";

    const prerequisite = journeyExpeditions.find(
      (item) => item.id === expedition.prerequisiteId,
    );
    if (
      expedition.prerequisiteId &&
      (!prerequisite || !completed(prerequisite))
    ) {
      return "locked";
    }

    return "available";
  };
  const expeditionProgress = (expedition: JourneyExpedition) =>
    Math.round(
      (expedition.steps.filter((step) =>
        state.completedStepIds.includes(step.id),
      ).length /
        expedition.steps.length) *
        100,
    );
  const badgeStatus = (badge: JourneyBadge): BadgeStatus => {
    const expedition = journeyExpeditions.find(
      (item) => item.id === badge.expeditionId,
    );
    if (!expedition) return "locked";
    if (completed(expedition)) return "unlocked";

    const hasDiscoveredStep = state.completedStepIds.some((id) =>
      expedition.steps.some((step) => step.id === id),
    );
    return hasDiscoveredStep ? "progress" : "locked";
  };

  // Le service de stockage local isole la simulation frontend.
  // Il pourra être remplacé par une API sans changer les pages consommatrices.
  function persist(next: JourneyState) {
    if (!userId) {
      throw new Error("Connectez-vous pour suivre votre parcours.");
    }

    journeyService.save(userId, next);
    setState(next);
  }
  function startExpedition(id: string) {
    const expedition = journeyExpeditions.find((item) => item.id === id);
    if (!expedition || expeditionStatus(expedition) !== "available") return;

    persist({
      ...state,
      startedIds: [...state.startedIds, id],
      events: [
        {
          id: crypto.randomUUID(),
          type: "start",
          expeditionId: id,
          at: new Date().toISOString(),
        },
        ...state.events,
      ],
    });
    toast.info("Expédition commencée", expedition.title);
  }
  function completeStep(expeditionId: string, stepId: string) {
    const expedition = journeyExpeditions.find(
      (item) => item.id === expeditionId,
    );
    const invalidStep =
      !expedition ||
      expeditionStatus(expedition) !== "active" ||
      !expedition.steps.some((step) => step.id === stepId) ||
      state.completedStepIds.includes(stepId);
    if (invalidStep) return;

    const next: JourneyState = {
      ...state,
      completedStepIds: [...state.completedStepIds, stepId],
      events: [
        {
          id: crypto.randomUUID(),
          type: "step",
          expeditionId,
          stepId,
          at: new Date().toISOString(),
        },
        ...state.events,
      ],
    };
    persist(next);
    const expeditionCompleted = expedition.steps.every((step) =>
      next.completedStepIds.includes(step.id),
    );
    if (expeditionCompleted) {
      const badge = journeyBadges.find(
        (item) => item.id === expedition.badgeId,
      );
      setUnlockingExpeditionId(expedition.id);
      setUnlockingBadgeId(badge?.id);
      toast.success("Distinction débloquée", badge?.name ?? expedition.title);
    } else {
      toast.success(
        "Étape découverte",
        "Votre parcours de démonstration progresse.",
      );
    }
  }
  return (
    <Context.Provider
      value={{
        state,
        completedCount,
        badgeCount: journeyBadges.filter(
          (badge) => badgeStatus(badge) === "unlocked",
        ).length,
        expeditionStatus,
        badgeStatus,
        expeditionProgress,
        startExpedition,
        completeStep,
        unlockingExpeditionId,
        unlockingBadgeId,
        finishExpeditionUnlock: () => setUnlockingExpeditionId(undefined),
        finishBadgeUnlock: () => setUnlockingBadgeId(undefined),
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function useJourney() {
  const value = useContext(Context);
  if (!value) {
    throw new Error("useJourney doit être utilisé dans JourneyProvider.");
  }
  return value;
}
