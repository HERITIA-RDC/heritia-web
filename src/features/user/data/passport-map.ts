export type PassportMapRevealState =
  "hidden" | "revealed" | "discovered" | "explored";

export interface PassportMapRevelation {
  id: string;
  state: PassportMapRevealState;
  accomplishmentId: string;
}

export interface PassportMapSnapshot {
  availability: "preparing" | "available";
  revelations: PassportMapRevelation[];
}

// La page consomme cet état. Les futures règles de révélation appartiendront
// au domaine de progression et alimenteront ce modèle lorsqu'elles existeront.
export const passportMapSnapshot: PassportMapSnapshot = {
  availability: "preparing",
  revelations: [],
};
