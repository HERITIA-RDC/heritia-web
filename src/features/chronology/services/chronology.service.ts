import { chronologyApi } from "../api/chronology.api";
import type {
  ChronologyDataset,
  HistoricalPeriod,
  ChronologyReference,
} from "../types/chronology.types";

// Point d'entrée unique de Chronologie. L'adaptateur API remplacera le mock
// quand l'ingestion de heritia-docs sera exposée par le backend HERITIA.
// Les composants ne lisent ni GitHub ni les fichiers documentaires directement.
export const chronologyService = {
  async getDataset(): Promise<ChronologyDataset> {
    return chronologyApi.getDataset();
  },

  findPeriod(
    dataset: ChronologyDataset,
    slug?: string,
  ): HistoricalPeriod | undefined {
    return dataset.periods.find((period) => period.slug === slug);
  },

  findReference(
    dataset: ChronologyDataset,
    slug?: string,
  ): ChronologyReference | undefined {
    return dataset.references.find((reference) => reference.slug === slug);
  },

  readingText(period: HistoricalPeriod): string {
    return [period.title, period.description, period.question].join(". ");
  },

  guardianOrientation(period: HistoricalPeriod) {
    return {
      id: `${period.id}-orientation`,
      title: `Découvrir ${period.title}`,
      text: this.readingText(period),
    };
  },
};
