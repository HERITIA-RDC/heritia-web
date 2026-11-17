import type { ExplorerContent, ExplorerTopic } from "../types/explorer.types";

const validatedContentByTopic: Record<string, ExplorerContent[]> = {};

// Le texte de navigation est une orientation, pas une fiche historique.
// La lecture visible, le Gardien et la synthèse vocale utilisent cette même entrée.
export const explorerContentService = {
  introduction(topic: ExplorerTopic): ExplorerContent {
    return {
      id: `orientation-${topic.id}`,
      topicId: topic.id,
      title: `Découvrir ${topic.title}`,
      kind: topic.source.nature === "contenu" ? "article" : "orientation",
      paragraphs: topic.description.split(/\n{2,}/).filter(Boolean),
      source: topic.source,
    };
  },

  validatedForTopic(topicId: string): ExplorerContent[] {
    // Les PDF définissent des catégories et des parcours, sans fiches publiées.
    return validatedContentByTopic[topicId] ?? [];
  },

  readingText(content: ExplorerContent): string {
    return [content.title, ...content.paragraphs].join(". ");
  },
};
