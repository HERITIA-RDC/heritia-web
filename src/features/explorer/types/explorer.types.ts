export type ExplorerDomainId =
  | "history"
  | "kingdoms"
  | "peoples"
  | "languages"
  | "territories"
  | "heritage"
  | "culture"
  | "nature";

export interface SourceReference {
  title: string;
  section: string;
  nature: "cadrage" | "contenu";
  documentId?: string;
  originalSources?: { id: string; title: string; url?: string }[];
}

// Un sujet est une porte d'entrée du dashboard, pas une entité historique.
// Les futurs royaumes, langues et lieux conserveront leurs modèles propres.
export interface ExplorerTopic {
  id: string;
  slug: string;
  title: string;
  description: string;
  domain: ExplorerDomainId;
  group: string;
  relatedTopicIds: string[];
  questions: string[];
  source: SourceReference;
  keywords?: string[];
}

export interface ExplorerSearchResult {
  id: string;
  title: string;
  description: string;
  typeLabel: string;
  href: string;
}

export type ExplorerResource<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ready"; data: T };

export interface GuardianExplorerContext {
  domain: ExplorerDomainId;
  topicId: string;
  topicTitle: string;
  relatedTopicIds: string[];
  source: SourceReference;
  content?: {
    id: string;
    title: string;
    kind: ExplorerContentKind;
    text: string;
  };
}

// Une catégorie narrative ne sera affichée qu'après validation éditoriale
// d'un contenu et de sa source. Aucune entrée du catalogue actuel n'en porte.
export type ExplorerNarrativeKind =
  "historical" | "story" | "myth" | "oral-tradition" | "testimony";

export type ExplorerContentKind = "orientation" | "article" | "narrative";

interface ExplorerContentBase {
  id: string;
  topicId: string;
  title: string;
  paragraphs: string[];
  source: SourceReference;
}

export type ExplorerContent = ExplorerContentBase &
  (
    | { kind: "orientation" | "article"; narrativeKind?: never }
    | { kind: "narrative"; narrativeKind: ExplorerNarrativeKind }
  );

export interface ExplorerQuizResult {
  quizId: string;
  contentId: string;
  correctAnswers: number;
  totalQuestions: number;
}

export type ExplorerProgressionDecision =
  | { status: "unavailable"; reason: "quiz" | "rules" }
  | { status: "evaluated"; badgeIds: string[]; fragmentIds: string[] };

// Les activités futures restent séparées du parcours utilisateur existant.
// Seule une validation de contenu et des règles de progression pourra les activer.
export type ExplorerLearningAvailability =
  | { status: "unavailable"; reason: "content" | "rules" }
  | { status: "available"; ids: string[] };

export interface ExplorerLearningState {
  quiz: ExplorerLearningAvailability;
  fragments: ExplorerLearningAvailability;
  points: ExplorerLearningAvailability;
}
