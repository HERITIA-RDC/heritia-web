import type { MuseumSnapshot } from "../types/museum.types";

const emptySnapshot: MuseumSnapshot = {
  institutions: [],
  collections: [],
  objects: [],
  archives: [],
  exhibitions: [],
  events: [],
  news: [],
  tours: [],
};

export const museumService = {
  async snapshot(): Promise<MuseumSnapshot> {
    // Boundary de l'API Musée : l'ingestion heritia-docs et les données
    // partenaires viendront alimenter ce service, jamais les composants React.
    return emptySnapshot;
  },
};
