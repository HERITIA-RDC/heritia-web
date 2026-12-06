export interface JourneyEvent {
  id: string;
  type: "start" | "step";
  expeditionId: string;
  stepId?: string;
  answer?: string;
  at: string;
}
export interface JourneyState {
  startedIds: string[];
  completedStepIds: string[];
  events: JourneyEvent[];
}

// Stockage temporaire du prototype. Cette couche pourra être remplacée
// par l'API du backend sans modifier le modèle utilisé par les pages.
const emptyState = (): JourneyState => ({
  startedIds: [],
  completedStepIds: [],
  events: [],
});
const keyFor = (userId: string) => `heritia.journey.demo.v1.${userId}`;

export const journeyService = {
  load(userId: string): JourneyState {
    try {
      const raw: unknown = JSON.parse(
        localStorage.getItem(keyFor(userId)) ?? "null",
      );
      if (!raw || typeof raw !== "object") {
        return emptyState();
      }

      const state = raw as Partial<JourneyState>;
      return {
        startedIds: Array.isArray(state.startedIds)
          ? state.startedIds.filter(
              (id): id is string => typeof id === "string",
            )
          : [],
        completedStepIds: Array.isArray(state.completedStepIds)
          ? state.completedStepIds.filter(
              (id): id is string => typeof id === "string",
            )
          : [],
        events: Array.isArray(state.events)
          ? state.events.filter((event): event is JourneyEvent =>
              Boolean(
                event &&
                typeof event.id === "string" &&
                typeof event.at === "string",
              ),
            )
          : [],
      };
    } catch {
      return emptyState();
    }
  },
  save(userId: string, state: JourneyState) {
    localStorage.setItem(keyFor(userId), JSON.stringify(state));
  },
};
