export type ExplorationCategory =
  | "explorer"
  | "chronologie"
  | "musee"
  | "articles"
  | "expeditions"
  | "communautes";

export interface ExplorationItem {
  id: string;
  title: string;
  description: string;
  category: ExplorationCategory;
  icon: string;
}

export interface HeritageStat {
  id: string;
  value: string;
  label: string;
  description: string;
  icon: string;
}

