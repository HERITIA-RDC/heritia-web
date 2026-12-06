export type ExplorationCategory =
  | "explorer"
  | "histoires"
  | "royaumes"
  | "peuples"
  | "langues"
  | "chronologie"
  | "musee"
  | "articles"
  | "expeditions"
  | "communautes";

export interface ExplorationItem {
  id: string;
  href: string;
  title: string;
  description: string;
  category: ExplorationCategory;
  icon: string;
}
