import { communitiesSnapshot } from "../data/communities.data";
import type { CommunitiesSnapshot } from "../types/communities.types";

const key = (userId: string) => `heritia:communities:v1:${userId}`;

export const communitiesService = {
  async snapshot(userId?: string): Promise<CommunitiesSnapshot> {
    return this.load(userId);
  },
  load(userId?: string): CommunitiesSnapshot {
    if (!userId || typeof localStorage === "undefined")
      return structuredClone(communitiesSnapshot);
    try {
      const parsed = JSON.parse(
        localStorage.getItem(key(userId)) ?? "null",
      ) as Partial<CommunitiesSnapshot> | null;
      return {
        communities: [],
        discussions: Array.isArray(parsed?.discussions)
          ? parsed.discussions
          : [],
        contributions: Array.isArray(parsed?.contributions)
          ? parsed.contributions
          : [],
      };
    } catch {
      return structuredClone(communitiesSnapshot);
    }
  },
  save(userId: string, snapshot: CommunitiesSnapshot) {
    localStorage.setItem(
      key(userId),
      JSON.stringify({ ...snapshot, communities: [] }),
    );
  },
};
