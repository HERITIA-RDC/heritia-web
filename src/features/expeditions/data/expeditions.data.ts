import kingdomsImage from "@/assets/images/royaume-kongo.jpg";
import languagesImage from "@/assets/images/women.jpg";
import forestImage from "@/assets/images/foret.jpg";
import type {
  Expedition,
  ExpeditionBadge,
  ExpeditionSection,
  ExpeditionsSnapshot,
} from "../types/expeditions.types";

export const expeditionSections: ExpeditionSection[] = [
  {
    id: "historical-sites",
    slug: "lieux-historiques",
    label: "Lieux historiques",
    description:
      "Des parcours guidés par les traces, les récits et les lieux de mémoire.",
    emptyMessage: "Aucun autre parcours historique n’est encore publié.",
  },
  {
    id: "natural-heritage",
    slug: "patrimoine-naturel",
    label: "Patrimoine naturel",
    description:
      "Observer le vivant et comprendre les liens entre nature, mémoire et transmission.",
    emptyMessage: "Aucun autre parcours naturel n’est encore publié.",
  },
  {
    id: "challenges",
    slug: "defis",
    label: "Défis d’exploration",
    description:
      "Des chemins thématiques pour relier plusieurs ressources HERITIA.",
    emptyMessage: "Aucun autre défi n’est encore publié.",
  },
  {
    id: "badges",
    slug: "badges",
    label: "Badges",
    description: "Les distinctions du parcours personnel de démonstration.",
    emptyMessage: "Les prochaines distinctions seront annoncées ici.",
  },
];

const notice =
  "Parcours éditorial de démonstration : ses étapes et prérequis ne constituent pas des règles officielles HERITIA.";

export const expeditions: Expedition[] = [
  {
    id: "royaumes",
    slug: "sur-les-traces-des-royaumes",
    title: "Sur les traces des royaumes",
    theme: "Histoire & mémoire",
    summary:
      "Relier les récits, les objets et les repères qui éclairent les royaumes de l’espace congolais.",
    objective: `${notice} Observer comment plusieurs portes d’entrée documentaires peuvent éclairer un même sujet.`,
    image: kingdomsImage,
    imageAlt: "Représentation associée à l’histoire du royaume Kongo",
    section: "lieux-historiques",
    featured: true,
    badgeId: "royaumes",
    fragmentId: "fragment-royaumes",
    sources: [],
    isDemonstration: true,
    relations: [
      {
        id: "royaumes-explorer",
        type: "explorer",
        title: "Royaumes et États précoloniaux",
        label: "Explorer le thème",
        href: "/explorer/royaumes",
      },
      {
        id: "royaumes-chronologie",
        type: "chronology",
        title: "Repères chronologiques",
        label: "Voir la chronologie",
        href: "/chronologie/royaumes",
      },
      {
        id: "royaumes-musee",
        type: "museum",
        title: "Collections du Musée",
        label: "Observer les collections",
        href: "/musee/collections",
      },
      {
        id: "royaumes-article",
        type: "article",
        title: "Lire la mémoire autrement",
        label: "Lire l’article",
        href: "/articles/lire/lire-la-memoire-autrement",
      },
    ],
    steps: [
      {
        id: "royaumes-objets",
        title: "Observer les traces",
        description:
          "Les objets et les archives ouvrent des pistes pour comprendre les sociétés du passé.",
        kind: "exploration",
      },
      {
        id: "royaumes-recits",
        title: "Relier les récits",
        description:
          "Comparer les sources aide à replacer chaque récit dans son contexte historique.",
        kind: "reading",
      },
    ],
  },
  {
    id: "langues",
    slug: "les-langues-en-partage",
    title: "Les langues en partage",
    theme: "Cultures & transmission",
    summary:
      "Découvrir la place des langues et des traditions dans la transmission de la mémoire.",
    objective: `${notice} Mettre en relation langues, pratiques et transmission vivante.`,
    image: languagesImage,
    imageAlt: "Femmes réunies dans un contexte de transmission",
    section: "defis",
    prerequisiteId: "royaumes",
    badgeId: "langues",
    fragmentId: "fragment-langues",
    sources: [],
    isDemonstration: true,
    relations: [
      {
        id: "langues-explorer",
        type: "explorer",
        title: "Langues",
        label: "Explorer les langues",
        href: "/explorer/langues",
      },
      {
        id: "traditions-explorer",
        type: "explorer",
        title: "Traditions",
        label: "Explorer les traditions",
        href: "/explorer/traditions",
      },
    ],
    steps: [
      {
        id: "langues-voix",
        title: "Écouter les voix",
        description:
          "Une langue porte des récits, des expressions et des savoirs transmis entre générations.",
        kind: "exploration",
      },
      {
        id: "langues-transmission",
        title: "Comprendre la transmission",
        description:
          "La transmission vivante relie les communautés à leurs histoires et à leurs pratiques.",
        kind: "reflection",
      },
    ],
  },
  {
    id: "forets",
    slug: "au-coeur-du-patrimoine-naturel",
    title: "Au cœur du patrimoine naturel",
    theme: "Nature & patrimoine",
    summary:
      "Explorer les liens entre les forêts, les espèces et la préservation du vivant.",
    objective: `${notice} Parcourir les ressources consacrées au patrimoine naturel.`,
    image: forestImage,
    imageAlt: "Forêt dense du patrimoine naturel congolais",
    section: "patrimoine-naturel",
    prerequisiteId: "langues",
    badgeId: "forets",
    fragmentId: "fragment-forets",
    sources: [],
    isDemonstration: true,
    relations: [
      {
        id: "nature-explorer",
        type: "explorer",
        title: "Nature et biodiversité",
        label: "Explorer la nature",
        href: "/explorer/nature",
      },
      {
        id: "nature-musee",
        type: "museum",
        title: "Collections du Musée",
        label: "Observer les collections",
        href: "/musee/collections",
      },
    ],
    steps: [
      {
        id: "forets-especes",
        title: "Observer le vivant",
        description:
          "La biodiversité congolaise fait partie du patrimoine naturel à connaître et à préserver.",
        kind: "exploration",
      },
      {
        id: "forets-preserver",
        title: "Penser la préservation",
        description:
          "Documenter et transmettre les connaissances aide à protéger ce patrimoine.",
        kind: "reflection",
      },
    ],
  },
];

export const expeditionBadges: ExpeditionBadge[] = [
  {
    id: "royaumes",
    name: "Explorateur des Royaumes",
    description:
      "Une distinction de démonstration liée au parcours des royaumes.",
    expeditionId: "royaumes",
  },
  {
    id: "langues",
    name: "Gardien des Langues",
    description:
      "Une distinction de démonstration liée aux langues et à leur transmission.",
    expeditionId: "langues",
  },
  {
    id: "forets",
    name: "Protecteur des Forêts",
    description: "Une distinction de démonstration liée au patrimoine naturel.",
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

export const expeditionsSnapshot: ExpeditionsSnapshot = {
  expeditions,
  sections: expeditionSections,
  badges: expeditionBadges,
};
