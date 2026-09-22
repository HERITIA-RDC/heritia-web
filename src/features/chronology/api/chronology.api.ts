import { chronologyMock } from "../data/chronology.mock";
import type { ChronologyDataset } from "../types/chronology.types";

// Contrat du point d'accès au contenu traité par le backend HERITIA.
// L'implémentation réseau remplacera cet adaptateur quand l'API et son
// schéma de provenance documentaire seront publiés. Aucun accès direct
// à GitHub ou à heritia-docs ne doit être ajouté au navigateur.
export interface ChronologyApi {
  getDataset(): Promise<ChronologyDataset>;
}

export const chronologyApi: ChronologyApi = {
  async getDataset() {
    return chronologyMock;
  },
};
