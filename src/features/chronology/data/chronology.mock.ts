import { chronologyMenu } from "@/shared/components/navigation/Navbar/config/chronology";
import type { SourceReference } from "@/features/explorer/types/explorer.types";
import type {
  HistoricalEvent,
  HistoricalPeriod,
  ChronologyDataset,
  ChronologyReference,
} from "../types/chronology.types";

// Données temporaires utilisées pendant le développement. Elles seront
// remplacées par les données exposées par l'API HERITIA après ingestion
// documentaire de heritia-docs. Les textes actuels sont des orientations.

const navigationSource: SourceReference = {
  title: "MASTER BLUEPRIN5 NAVIGATION.pdf",
  section: "Chronologie",
  nature: "cadrage",
};

// Les sept entrées temporelles viennent du Blueprint 05. Les repères historiques
// et leurs dates seront publiés seulement avec leurs sources de contenu.
const periodEditorial: Record<
  string,
  Pick<HistoricalPeriod, "question" | "relatedExplorerTopicIds">
> = {
  origins: {
    question: "Quelles traces permettent de raconter les premiers temps ?",
    relatedExplorerTopicIds: ["history", "peoples"],
  },
  kingdoms: {
    question: "Quels royaumes et sociétés coexistaient ?",
    relatedExplorerTopicIds: ["kingdoms", "peoples", "geography"],
  },
  "colonial-era": {
    question:
      "Quelles sources documentent les transformations de cette période ?",
    relatedExplorerTopicIds: ["colonial-era-independence", "geography"],
  },
  independence: {
    question: "Quels événements jalonnent le chemin vers l’indépendance ?",
    relatedExplorerTopicIds: ["colonial-era-independence", "history"],
  },
  wars: {
    question:
      "Comment situer les conflits dans leurs territoires et temporalités ?",
    relatedExplorerTopicIds: ["history", "geography"],
  },
  contemporary: {
    question: "Quelles transformations relient cette période au présent ?",
    relatedExplorerTopicIds: ["history", "peoples"],
  },
  today: {
    question: "Comment le passé éclaire-t-il les mémoires d’aujourd’hui ?",
    relatedExplorerTopicIds: ["history", "heritage"],
  },
};

const periodItems =
  chronologyMenu.megaMenu?.columns
    .filter((column) => column.id.startsWith("periods"))
    .flatMap((column) => column.sections.flatMap((section) => section.items)) ??
  [];

// La Navbar et le dashboard consomment la même classification.
export const historicalPeriods: HistoricalPeriod[] = periodItems.map(
  (item) => ({
    id: item.id,
    slug: item.href.split("/").pop() ?? item.id,
    title: item.title,
    description: item.description ?? "",
    question: periodEditorial[item.id].question,
    dates: { precision: "à documenter" },
    relatedExplorerTopicIds: periodEditorial[item.id].relatedExplorerTopicIds,
    source: navigationSource,
  }),
);

export const chronologyReferences: ChronologyReference[] =
  chronologyMenu.megaMenu?.columns
    .find((column) => column.id === "map")
    ?.sections[0]?.items.map((item) => ({
      id: item.id,
      slug: item.href.split("/").pop() ?? item.id,
      title: item.title,
      description: item.description ?? "",
      source: navigationSource,
    })) ?? [];

// Aucune fiche d'événement n'est encore validée dans les sources du projet.
export const historicalEvents: HistoricalEvent[] = [];

export const chronologyMock: ChronologyDataset = {
  periods: historicalPeriods,
  references: chronologyReferences,
  events: historicalEvents,
  transitions: [],
};
