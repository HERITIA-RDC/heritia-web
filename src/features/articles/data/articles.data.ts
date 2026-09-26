import chronologyImage from "@/assets/images/chronologie/chrono1.jpg";
import lumumbaImage from "@/assets/images/Lumumba.jpg";
import papaWembaImage from "@/assets/images/Papa wemba.jpg";
import royaumeKongoImage from "@/assets/images/royaume-kongo.jpg";

import type {
  Article,
  ArticleCategory,
  ArticlesSnapshot,
} from "../types/articles.types";

export const articleCategories: ArticleCategory[] = [
  {
    id: "featured",
    slug: "a-la-une",
    label: "À la une",
    description:
      "Les récits et découvertes que la rédaction HERITIA choisit de mettre en lumière.",
    emptyMessage:
      "La prochaine sélection éditoriale est en préparation. Revenez bientôt pour découvrir le nouveau récit mis en avant.",
  },
  {
    id: "history",
    slug: "histoire",
    label: "Histoire",
    description:
      "Des repères et des récits pour relier les périodes, les événements et leurs traces dans la mémoire.",
    emptyMessage:
      "De nouveaux récits historiques documentés seront publiés ici prochainement.",
  },
  {
    id: "culture-society",
    slug: "culture-societe",
    label: "Culture & société",
    description:
      "Des regards sur les pratiques, les expressions et les transformations qui façonnent la vie collective.",
    emptyMessage:
      "Cette section accueillera bientôt de nouvelles histoires de culture et de société.",
  },
  {
    id: "heritage",
    slug: "patrimoine",
    label: "Patrimoine",
    description:
      "Des lectures consacrées aux lieux, objets, savoirs et héritages transmis ou à préserver.",
    emptyMessage:
      "De nouvelles découvertes patrimoniales seront bientôt publiées ici.",
  },
  {
    id: "deep-dives",
    slug: "dossiers",
    label: "Dossiers",
    description:
      "Des parcours éditoriaux plus approfondis pour suivre un sujet à travers plusieurs sources et connexions.",
    emptyMessage:
      "Les prochains dossiers HERITIA sont en cours de préparation éditoriale.",
  },
  {
    id: "testimonials",
    slug: "temoignages",
    label: "Témoignages",
    description:
      "Un espace destiné aux mémoires racontées, aux voix transmises et aux expériences conservées avec leur contexte.",
    emptyMessage:
      "Les témoignages apparaîtront ici après leur documentation et leur validation éditoriale.",
  },
  {
    id: "heritage-news",
    slug: "actualites",
    label: "Actualités du patrimoine",
    description:
      "Les initiatives, recherches et actions liées à la connaissance et à la préservation du patrimoine.",
    emptyMessage:
      "Aucune actualité patrimoniale n’est disponible pour le moment.",
  },
];

const categoryBySlug = new Map(
  articleCategories.map((category) => [category.slug, category]),
);

function category(slug: ArticleCategory["slug"]) {
  const value = categoryBySlug.get(slug);
  if (!value) throw new Error(`Catégorie Articles inconnue : ${slug}`);
  return value;
}

const editorialTeam = {
  id: "heritia-editorial",
  name: "Rédaction HERITIA",
  role: "Équipe éditoriale",
};

/**
 * Contenus de démonstration destinés à valider l'interface.
 * Ils ne constituent pas des notices historiques et ne déclarent aucune source.
 */
export const mockArticles: Article[] = [
  {
    id: "reading-memory",
    slug: "lire-la-memoire-autrement",
    title: "Lire la mémoire autrement",
    subtitle:
      "Un aperçu éditorial montrant comment un récit peut devenir le point de départ d’une exploration dans HERITIA.",
    excerpt:
      "Cette démonstration présente le parcours de lecture prévu : entrer par une image, poursuivre par un récit puis rejoindre les autres espaces de connaissance.",
    category: category("dossiers"),
    coverImage: {
      src: royaumeKongoImage,
      alt: "Deux personnes portant des vêtements et peintures d’inspiration culturelle",
      caption: "Visuel temporaire issu des assets HERITIA.",
      focalPoint: "center",
    },
    authors: [editorialTeam],
    contributors: [],
    readingTimeMinutes: 6,
    status: "published",
    tags: ["mémoire", "transmission", "démonstration"],
    isDemonstration: true,
    content: [
      {
        id: "opening",
        type: "paragraph",
        text: "Cet article est un contenu de démonstration. Il permet de tester l’expérience de lecture sans présenter d’information historique comme un fait établi.",
      },
      {
        id: "heading-path",
        type: "heading",
        text: "Un récit comme point de départ",
      },
      {
        id: "path",
        type: "paragraph",
        text: "Dans HERITIA, la lecture ne s’arrête pas à la dernière ligne. Les relations documentées pourront conduire vers une période, un territoire, une collection ou une nouvelle question adressée au Gardien de la Mémoire.",
      },
      {
        id: "heading-sources",
        type: "heading",
        text: "Une publication reliée à ses sources",
      },
      {
        id: "sources",
        type: "paragraph",
        text: "Les futurs articles distingueront clairement le récit éditorial des documents qui l’éclairent. La zone Sources et références restera absente tant qu’aucune source réelle n’est associée au contenu.",
      },
    ],
    gallery: [],
    sources: [],
    relations: [
      {
        id: "explorer",
        type: "explorer",
        label: "Explorer les sujets reliés",
        title: "Continuer dans Explorer",
        href: "/explorer",
      },
      {
        id: "chronology",
        type: "chronology",
        label: "Retrouver les repères temporels",
        title: "Ouvrir la Chronologie",
        href: "/chronologie",
      },
      {
        id: "museum",
        type: "museum",
        label: "Observer les traces et les objets",
        title: "Entrer au Musée",
        href: "/musee",
      },
      {
        id: "guardian",
        type: "guardian",
        label: "Questionner et contextualiser",
        title: "Continuer avec le Gardien",
      },
    ],
  },
  {
    id: "archives-and-landmarks",
    slug: "composer-un-dossier-depuis-les-archives",
    title: "Composer un dossier depuis les archives et les repères",
    excerpt:
      "Une démonstration de lecture longue pensée pour réunir documents, repères chronologiques et pistes d’exploration dans un même parcours.",
    category: category("dossiers"),
    coverImage: {
      src: chronologyImage,
      alt: "Composition visuelle utilisée dans la Chronologie HERITIA",
      caption: "Visuel temporaire issu des assets HERITIA.",
      focalPoint: "center",
    },
    authors: [editorialTeam],
    contributors: [],
    readingTimeMinutes: 8,
    status: "published",
    tags: ["archives", "chronologie", "démonstration"],
    isDemonstration: true,
    content: [
      {
        id: "notice",
        type: "paragraph",
        text: "Ce dossier de démonstration montre comment HERITIA pourra organiser une lecture approfondie à partir de documents et de repères validés, sans présenter ici de contenu historique comme établi.",
      },
    ],
    gallery: [],
    sources: [],
    relations: [
      {
        id: "chronology",
        type: "chronology",
        label: "Retrouver les repères temporels",
        title: "Ouvrir la Chronologie",
        href: "/chronologie",
      },
    ],
  },
  {
    id: "figure-and-era",
    slug: "documenter-une-figure-et-son-epoque",
    title: "Documenter une figure et son époque sans isoler les sources",
    excerpt:
      "Un format de démonstration destiné à articuler portrait, contexte, documents et connexions vers les autres espaces de connaissance.",
    category: category("dossiers"),
    coverImage: {
      src: lumumbaImage,
      alt: "Portrait graphique de Patrice Lumumba",
      caption: "Visuel temporaire issu des assets HERITIA.",
      focalPoint: "top",
    },
    authors: [editorialTeam],
    contributors: [],
    readingTimeMinutes: 7,
    status: "published",
    tags: ["portrait", "contexte", "démonstration"],
    isDemonstration: true,
    content: [
      {
        id: "notice",
        type: "paragraph",
        text: "Cette page sert à éprouver la structure d’un futur dossier biographique. Les informations documentaires et les sources vérifiées seront ajoutées par l’écosystème éditorial HERITIA.",
      },
    ],
    gallery: [],
    sources: [],
    relations: [
      {
        id: "guardian",
        type: "guardian",
        label: "Préparer une lecture accompagnée",
        title: "Continuer avec le Gardien",
      },
    ],
  },
  {
    id: "voice-and-creation",
    slug: "relier-creation-voix-et-memoire",
    title: "Relier création, voix et mémoire dans un même parcours",
    excerpt:
      "Une proposition éditoriale de démonstration pour accueillir archives sonores, images, témoignages et repères culturels.",
    category: category("dossiers"),
    coverImage: {
      src: papaWembaImage,
      alt: "Papa Wemba chantant sur scène",
      caption: "Visuel temporaire issu des assets HERITIA.",
      focalPoint: "top",
    },
    authors: [editorialTeam],
    contributors: [],
    readingTimeMinutes: 6,
    status: "published",
    tags: ["création", "transmission", "démonstration"],
    isDemonstration: true,
    content: [
      {
        id: "notice",
        type: "paragraph",
        text: "Ce dossier illustre uniquement une future expérience multimédia. Aucun récit documentaire n’est publié tant que les sources et les droits associés ne sont pas renseignés.",
      },
    ],
    gallery: [],
    sources: [],
    relations: [
      {
        id: "explorer",
        type: "explorer",
        label: "Poursuivre vers les thèmes culturels",
        title: "Continuer dans Explorer",
        href: "/explorer/musique",
      },
    ],
  },
  {
    id: "image-and-voice",
    slug: "image-parole-et-transmission",
    title: "Image, parole et transmission : préparer un récit contextualisé",
    excerpt:
      "Un second contenu de démonstration pour éprouver les titres longs, les états sans image et les connexions éditoriales.",
    category: category("temoignages"),
    authors: [editorialTeam],
    contributors: [],
    readingTimeMinutes: 4,
    status: "published",
    tags: ["image", "parole", "démonstration"],
    isDemonstration: true,
    content: [
      {
        id: "notice",
        type: "paragraph",
        text: "Ce contenu sert uniquement à valider la composition éditoriale lorsqu’aucune image n’est associée au récit. Une publication réelle devra être accompagnée de ses références vérifiées.",
      },
    ],
    gallery: [],
    sources: [],
    relations: [
      {
        id: "guardian",
        type: "guardian",
        label: "Demander un contexte lorsque les sources seront disponibles",
        title: "Interroger le Gardien",
      },
    ],
  },
  {
    id: "editorial-connections",
    slug: "construire-les-connexions-editoriales",
    title:
      "Construire des connexions éditoriales sans isoler les connaissances",
    excerpt:
      "Une carte sans image destinée à vérifier le fallback et la continuité entre Articles, Explorer, Chronologie, Musée et le Gardien.",
    category: category("culture-societe"),
    authors: [editorialTeam],
    contributors: [],
    readingTimeMinutes: 5,
    status: "published",
    tags: ["architecture éditoriale", "démonstration"],
    isDemonstration: true,
    content: [
      {
        id: "notice",
        type: "paragraph",
        text: "Cette démonstration vérifie qu’un article reste lisible même lorsqu’aucune image de couverture n’est disponible.",
      },
    ],
    gallery: [],
    sources: [],
    relations: [
      {
        id: "explorer",
        type: "explorer",
        label: "Découvrir les futurs sujets reliés",
        title: "Poursuivre dans Explorer",
        href: "/explorer",
      },
    ],
  },
];

export const articlesMockSnapshot: ArticlesSnapshot = {
  articles: mockArticles,
  categories: articleCategories,
  featuredPlacement: {
    articleId: "reading-memory",
    label: "Trésor de la semaine",
  },
};
