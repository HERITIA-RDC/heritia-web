import { explorerTopics, topicBySlug } from "../data/explorer-catalog";
import type {
  ExplorerSearchResult,
  ExplorerTopic,
} from "../types/explorer.types";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}

// Adaptateur temporaire : le catalogue est local jusqu'à l'arrivée
// des contenus référencés et de l'API Explorer.
export const explorerService = {
  async listTopics(): Promise<ExplorerTopic[]> {
    return explorerTopics;
  },

  findTopic(slug: string): ExplorerTopic | undefined {
    return topicBySlug.get(slug);
  },

  search(query: string): ExplorerSearchResult[] {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    return explorerTopics
      .filter((topic) =>
        normalize(
          [
            topic.title,
            topic.description,
            topic.group,
            ...(topic.keywords ?? []),
          ].join(" "),
        ).includes(normalizedQuery),
      )
      .map((topic) => ({
        id: topic.id,
        title: topic.title,
        description: topic.description,
        typeLabel: topic.group,
        href: `/explorer/${topic.slug}`,
      }));
  },
};
