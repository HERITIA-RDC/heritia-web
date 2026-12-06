export type HeroEntrance = "left" | "right" | "up" | "down" | "scale";

export interface HeroImageSlot {
  position: string;
  entrance: HeroEntrance;
  order: number;
  objectPosition?: string;
}

export interface HeroComposition {
  id: string;
  slots: readonly HeroImageSlot[];
  exit: { x: number; y: number };
}

/** Positions are fixed for each story; the base values are composed for phones. */
export const heroCompositions: Record<string, HeroComposition> = {
  "traditions-vivantes": {
    id: "traditions-vivantes",
    exit: { x: -18, y: 0 },
    slots: [
      { position: "left-[1%] top-[5%] z-20 h-[52%] w-[59%] sm:left-[2%] sm:top-[5%] sm:h-[53%] sm:w-[57%]", entrance: "left", order: 0 },
      { position: "right-[8%] top-[2%] z-10 h-[26%] w-[30%] sm:right-[9%] sm:h-[29%] sm:w-[29%]", entrance: "up", order: 2 },
      { position: "right-[1%] top-[31%] z-20 h-[34%] w-[25%] sm:right-[1%] sm:top-[30%] sm:h-[36%] sm:w-[24%]", entrance: "right", order: 3 },
      { position: "bottom-[4%] left-[3%] z-10 h-[29%] w-[40%] sm:bottom-[3%] sm:left-[2%] sm:h-[31%] sm:w-[42%]", entrance: "up", order: 4 },
      { position: "bottom-[1%] right-[3%] z-30 h-[36%] w-[51%] sm:bottom-[1%] sm:right-[2%] sm:h-[39%] sm:w-[49%]", entrance: "right", order: 1 },
    ],
  },
  "figures-historiques": {
    id: "figures-historiques",
    exit: { x: 18, y: 0 },
    slots: [
      { position: "right-[2%] top-[4%] z-20 h-[68%] w-[51%] sm:right-[3%] sm:top-[3%] sm:h-[70%] sm:w-[50%]", entrance: "right", order: 0, objectPosition: "object-top" },
      { position: "left-[2%] top-[3%] z-10 h-[31%] w-[42%] sm:left-[3%] sm:top-[4%] sm:h-[32%] sm:w-[39%]", entrance: "left", order: 2 },
      { position: "left-[5%] top-[40%] z-20 h-[27%] w-[35%] sm:left-[5%] sm:top-[40%] sm:h-[29%] sm:w-[36%]", entrance: "left", order: 3 },
      { position: "bottom-[2%] left-[1%] z-30 h-[25%] w-[48%] sm:bottom-[2%] sm:left-[2%] sm:h-[25%] sm:w-[43%]", entrance: "up", order: 1 },
      { position: "bottom-[1%] right-[3%] z-10 h-[24%] w-[39%] sm:bottom-[1%] sm:right-[4%] sm:h-[25%] sm:w-[38%]", entrance: "down", order: 4 },
    ],
  },
  "culture-en-mouvement": {
    id: "culture-en-mouvement",
    exit: { x: 0, y: -16 },
    slots: [
      { position: "left-[25%] top-[3%] z-30 h-[70%] w-[50%] sm:left-[27%] sm:top-[3%] sm:h-[73%] sm:w-[46%]", entrance: "scale", order: 0, objectPosition: "object-top" },
      { position: "left-[1%] top-[23%] z-10 h-[40%] w-[33%] sm:left-[1%] sm:top-[20%] sm:h-[44%] sm:w-[35%]", entrance: "left", order: 1 },
      { position: "right-[1%] top-[17%] z-20 h-[40%] w-[32%] sm:right-[1%] sm:top-[15%] sm:h-[43%] sm:w-[33%]", entrance: "right", order: 2 },
      { position: "bottom-[2%] left-[4%] z-20 h-[27%] w-[39%] sm:bottom-[2%] sm:left-[3%] sm:h-[29%] sm:w-[39%]", entrance: "up", order: 4 },
      { position: "bottom-[1%] right-[3%] z-10 h-[29%] w-[39%] sm:bottom-[1%] sm:right-[3%] sm:h-[30%] sm:w-[40%]", entrance: "up", order: 3 },
    ],
  },
  "territoires-memoire": {
    id: "territoires-memoire",
    exit: { x: 0, y: 16 },
    slots: [
      { position: "left-[3%] top-[3%] z-10 h-[46%] w-[78%] sm:left-[2%] sm:top-[3%] sm:h-[47%] sm:w-[77%]", entrance: "down", order: 0 },
      { position: "right-[1%] top-[11%] z-30 h-[37%] w-[30%] sm:right-[1%] sm:top-[10%] sm:h-[38%] sm:w-[27%]", entrance: "right", order: 2 },
      { position: "left-[1%] bottom-[7%] z-20 h-[38%] w-[34%] sm:left-[2%] sm:bottom-[5%] sm:h-[40%] sm:w-[33%]", entrance: "left", order: 3 },
      { position: "left-[37%] bottom-[2%] z-30 h-[35%] w-[38%] sm:left-[38%] sm:bottom-[2%] sm:h-[37%] sm:w-[37%]", entrance: "up", order: 1 },
      { position: "right-[1%] bottom-[3%] z-10 h-[30%] w-[27%] sm:right-[1%] sm:bottom-[3%] sm:h-[30%] sm:w-[26%]", entrance: "right", order: 4 },
    ],
  },
  "faune-congolaise": {
    id: "faune-congolaise",
    exit: { x: -12, y: 12 },
    slots: [
      { position: "left-[2%] top-[32%] z-20 h-[53%] w-[62%] sm:left-[2%] sm:top-[30%] sm:h-[55%] sm:w-[61%]", entrance: "up", order: 0 },
      { position: "right-[1%] top-[3%] z-20 h-[37%] w-[36%] sm:right-[2%] sm:top-[2%] sm:h-[37%] sm:w-[36%]", entrance: "right", order: 1 },
      { position: "left-[3%] top-[3%] z-10 h-[28%] w-[37%] sm:left-[3%] sm:top-[3%] sm:h-[29%] sm:w-[38%]", entrance: "left", order: 3 },
      { position: "right-[2%] bottom-[4%] z-30 h-[36%] w-[36%] sm:right-[3%] sm:bottom-[3%] sm:h-[38%] sm:w-[35%]", entrance: "down", order: 2 },
      { position: "left-[7%] bottom-[1%] z-30 h-[23%] w-[34%] sm:left-[7%] sm:bottom-[1%] sm:h-[24%] sm:w-[36%]", entrance: "up", order: 4 },
    ],
  },
};
