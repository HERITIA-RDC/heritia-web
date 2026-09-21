import menImage from "@/assets/images/men.jpg";
import womenImage from "@/assets/images/women.jpg";
import bioImage from "@/assets/images/bio.jpg";

export interface JourneyStep {
  id: string;
  title: string;
  description: string;
}
export interface JourneyExpedition {
  id: string;
  title: string;
  theme: string;
  summary: string;
  image: string;
  prerequisiteId?: string;
  badgeId: string;
  steps: JourneyStep[];
}
export interface JourneyBadge {
  id: string;
  name: string;
  description: string;
  expeditionId?: string;
}

// Catalogue interactif de démonstration. Les prérequis et seuils ne sont pas des règles officielles HERITIA.
export const journeyExpeditions: JourneyExpedition[] = [
  {
    id: "royaumes",
    title: "Sur les traces des royaumes",
    theme: "Histoire & mémoire",
    summary:
      "Relier les récits, les objets et les repères qui éclairent les royaumes de l'espace congolais.",
    image: menImage,
    badgeId: "royaumes",
    steps: [
      {
        id: "royaumes-objets",
        title: "Observer les traces",
        description:
          "Les objets et les archives ouvrent des pistes pour comprendre les sociétés du passé.",
      },
      {
        id: "royaumes-recits",
        title: "Relier les récits",
        description:
          "Comparer les sources aide à replacer chaque récit dans son contexte historique.",
      },
    ],
  },
  {
    id: "langues",
    title: "Les langues en partage",
    theme: "Cultures & transmission",
    summary:
      "Découvrir la place des langues et des traditions dans la transmission de la mémoire.",
    image: womenImage,
    prerequisiteId: "royaumes",
    badgeId: "langues",
    steps: [
      {
        id: "langues-voix",
        title: "Écouter les voix",
        description:
          "Une langue porte des récits, des expressions et des savoirs transmis entre générations.",
      },
      {
        id: "langues-transmission",
        title: "Comprendre la transmission",
        description:
          "La transmission vivante relie les communautés à leurs histoires et à leurs pratiques.",
      },
    ],
  },
  {
    id: "forets",
    title: "Au cœur de la biodiversité",
    theme: "Nature & patrimoine",
    summary:
      "Explorer les liens entre les forêts, les espèces et la préservation du vivant.",
    image: bioImage,
    prerequisiteId: "langues",
    badgeId: "forets",
    steps: [
      {
        id: "forets-especes",
        title: "Observer le vivant",
        description:
          "La biodiversité congolaise fait partie du patrimoine naturel à connaître et à préserver.",
      },
      {
        id: "forets-preserver",
        title: "Penser la préservation",
        description:
          "Documenter et transmettre les connaissances aide à protéger ce patrimoine.",
      },
    ],
  },
];

export const journeyBadges: JourneyBadge[] = [
  {
    id: "royaumes",
    name: "Explorateur des Royaumes",
    description: "Un chemin à travers les mémoires des royaumes.",
    expeditionId: "royaumes",
  },
  {
    id: "langues",
    name: "Gardien des Langues",
    description: "Une rencontre avec les langues et leur transmission.",
    expeditionId: "langues",
  },
  {
    id: "forets",
    name: "Protecteur des Forêts",
    description: "Une exploration du patrimoine naturel.",
    expeditionId: "forets",
  },
  {
    id: "chronologies",
    name: "Maître des Chronologies",
    description:
      "Une distinction évoquée dans le Manifeste. Son parcours reste à définir.",
  },
  {
    id: "patrimoine",
    name: "Ambassadeur du Patrimoine",
    description:
      "Une distinction évoquée dans le Manifeste. Son parcours reste à définir.",
  },
];
