import type {
  ExplorerProgressionDecision,
  ExplorerQuizResult,
} from "../types/explorer.types";

// Point de passage obligatoire entre un résultat de quiz et le parcours.
// Aucune condition de validation ou récompense n'est encore documentée.
export const explorerProgressionService = {
  evaluateQuizResult(result: ExplorerQuizResult): ExplorerProgressionDecision {
    if (!result.quizId || !result.contentId || result.totalQuestions < 1) {
      return { status: "unavailable", reason: "quiz" };
    }
    return { status: "unavailable", reason: "rules" };
  },
};
