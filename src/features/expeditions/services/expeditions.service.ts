import { expeditionsSnapshot } from "../data/expeditions.data";
import type { ExpeditionsSnapshot } from "../types/expeditions.types";

/** Frontière remplaçable par l’API HERITIA sans modifier les pages. */
export const expeditionsService = {
  async snapshot(): Promise<ExpeditionsSnapshot> {
    return structuredClone(expeditionsSnapshot);
  },
};
