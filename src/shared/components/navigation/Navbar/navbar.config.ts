import type {
  NavbarNavigationItem,
  NavbarMegaMenuSection,
} from "./navbar.types";

/* -------------------------------------------------------------------------- */
/*                             Navigation principale                          */
/* -------------------------------------------------------------------------- */

export const navigationItems: NavbarNavigationItem[] = [
  {
    id: "home",
    label: "Accueil",
    href: "/",
  },

  {
    id: "explorer",
    label: "Explorer",
    megaMenu: "explorer",
  },

  {
    id: "timeline",
    label: "Chronologie",
    megaMenu: "timeline",
  },

  {
    id: "museum",
    label: "Musée",
    megaMenu: "museum",
  },

  {
    id: "articles",
    label: "Articles",
    megaMenu: "articles",
  },

  {
    id: "expeditions",
    label: "Expéditions",
    megaMenu: "expeditions",
    badge: "NEW",
    badgeVariant: "success",
  },

  {
    id: "communities",
    label: "Communautés",
    megaMenu: "communities",
  },
];


export const explorerMegaMenu: NavbarMegaMenuSection[] = [
  {
    id: "discover",

    title: "Découvrir la RDC",

    subtitle:
      "Explorez le patrimoine culturel et historique du Congo.",

    columns: [
      {
        id: "places",

        title: "Destinations",

        items: [
          {
            id: "provinces",
            label: "Provinces",
            href: "/explorer/provinces",
          },

          {
            id: "cities",
            label: "Villes",
            href: "/explorer/villes",
          },

          {
            id: "villages",
            label: "Villages",
            href: "/explorer/villages",
          },

          {
            id: "kingdoms",
            label: "Royaumes",
            href: "/explorer/royaumes",
          },
        ],
      },

      {
        id: "culture",

        title: "Culture",

        items: [
          {
            id: "languages",
            label: "Langues",
            href: "/explorer/langues",
          },

          {
            id: "traditions",
            label: "Traditions",
            href: "/explorer/traditions",
          },

          {
            id: "music",
            label: "Musique",
            href: "/explorer/musique",
          },

          {
            id: "gastronomy",
            label: "Gastronomie",
            href: "/explorer/gastronomie",
          },
        ],
      },
    ],

    cards: [
      {
        id: "featured",

        title: "Explorer la RDC",

        description:
          "Commencez votre voyage culturel à travers les provinces du Congo.",

        href: "/explorer",

        featured: true,
      },
    ],
  },
];


export const timelineMegaMenu: NavbarMegaMenuSection[] = [
  {
    id: "history",

    title: "Voyage dans le temps",

    columns: [
      {
        id: "eras",

        title: "Époques",

        items: [
          {
            id: "prehistory",
            label: "Préhistoire",
            href: "/timeline/prehistory",
          },

          {
            id: "kingdom-era",
            label: "Royaumes",
            href: "/timeline/kingdoms",
          },

          {
            id: "colonial",
            label: "Colonisation",
            href: "/timeline/colonisation",
          },

          {
            id: "modern",
            label: "RDC Moderne",
            href: "/timeline/modern",
          },
        ],
      },
    ],
  },
];


export const museumMegaMenu: NavbarMegaMenuSection[] = [
  {
    id: "museum",

    title: "Collections",

    columns: [
      {
        id: "collections",

        title: "Découvrir",

        items: [
          {
            id: "artifacts",
            label: "Objets historiques",
            href: "/museum/artifacts",
          },

          {
            id: "paintings",
            label: "Œuvres d'art",
            href: "/museum/art",
          },

          {
            id: "archives",
            label: "Archives",
            href: "/museum/archives",
          },
        ],
      },
    ],
  },
];


export const articlesMegaMenu: NavbarMegaMenuSection[] = [
  {
    id: "articles",

    title: "Articles",

    columns: [
      {
        id: "reading",

        title: "Lecture",

        items: [
          {
            id: "latest",
            label: "Derniers articles",
            href: "/articles",
          },

          {
            id: "popular",
            label: "Les plus lus",
            href: "/articles/popular",
          },

          {
            id: "authors",
            label: "Auteurs",
            href: "/articles/authors",
          },
        ],
      },
    ],
  },
];


export const expeditionsMegaMenu: NavbarMegaMenuSection[] = [
  {
    id: "expeditions",

    title: "Expéditions",

    columns: [
      {
        id: "journeys",

        title: "Explorer",

        items: [
          {
            id: "active",
            label: "Expéditions actives",
            href: "/expeditions",
          },

          {
            id: "completed",
            label: "Terminées",
            href: "/expeditions/completed",
          },
        ],
      },
    ],
  },
];


export const communitiesMegaMenu: NavbarMegaMenuSection[] = [
  {
    id: "communities",

    title: "Communautés",

    columns: [
      {
        id: "groups",

        title: "Participer",

        items: [
          {
            id: "discussions",
            label: "Discussions",
            href: "/communities",
          },

          {
            id: "events",
            label: "Événements",
            href: "/communities/events",
          },

          {
            id: "projects",
            label: "Projets",
            href: "/communities/projects",
          },
        ],
      },
    ],
  },
];