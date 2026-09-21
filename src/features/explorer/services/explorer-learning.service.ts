import type { ExplorerLearningState } from "../types/explorer.types";

// Aucun quiz, fragment ou barème n'est encore relié à un contenu validé.
// Ce service sera le point de raccordement entre Explorer et les futures règles
// du Jeu de la Mémoire ; les étapes d'expédition restent dans JourneyContext.
const validatedQuizIdsByTopic: Record<string, string[]> = {};

export const explorerLearningService = {
  forTopic(topicId: string): ExplorerLearningState {
    const quizIds = validatedQuizIdsByTopic[topicId] ?? [];

    return {
      quiz: quizIds.length
        ? { status: "available", ids: quizIds }
        : { status: "unavailable", reason: "content" },
      fragments: { status: "unavailable", reason: "rules" },
      points: { status: "unavailable", reason: "rules" },
    };
  },
};
