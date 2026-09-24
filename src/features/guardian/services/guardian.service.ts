import type {
  GuardianCapabilities,
  GuardianContext,
  GuardianMessage,
} from "../types/guardian.types";

export interface GuardianService {
  capabilities: GuardianCapabilities;
  answer(
    question: string,
    context: GuardianContext,
    signal?: AbortSignal,
  ): Promise<Pick<GuardianMessage, "content" | "sources" | "status">>;
}
// Replace this boundary with HERITIA API after ingestion and provenance validation.
// No direct document fetching, synthetic historical answers, or local knowledge store.
export const guardianService: GuardianService = {
  capabilities: {
    conversation: "unavailable",
    narration: true,
    connections: true,
  },
  async answer(_question, context) {
    const subject = context.currentEntity?.title;
    return {
      content: `Votre question porte sur ${subject ? `« ${subject} » dans ${context.currentModule}` : context.currentModule}. Les réponses documentées ne sont pas encore disponibles. Vous pouvez consulter le contexte, les connexions et les références accessibles ici.`,
      sources: [],
      status: "unavailable",
    };
  },
};
