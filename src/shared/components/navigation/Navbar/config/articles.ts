import {
  BookOpen,
  FileText,
  Newspaper,
  Quote,
  ScrollText,
  Sparkles,
} from "lucide-react";

import type { NavbarMenuConfig } from "./config.types";

export const articlesMenu: NavbarMenuConfig = {
  id: "articles",
  label: "Articles",
  href: "/articles",
  icon: Newspaper,

  megaMenu: {
    title: "Articles",
    description:
      "Des milliers d'articles sur l'histoire, les peuples et la culture congolaise.",

    featured: {
      eyebrow: "À lire",
      title: "Article de la semaine",
      description: "Découvrez une nouvelle facette du patrimoine congolais.",
      icon: BookOpen,
      buttonLabel: "Lire",
      href: "/articles/a-la-une",
    },

    columns: [
      {
        id: "content",
        sections: [
          {
            id: "explore-content",
            title: "Explorer les contenus",
            items: [
              {
                id: "featured",
                title: "À la une",
                description:
                  "Découvrez les histoires et découvertes mises en avant par HERITIA.",
                href: "/articles/a-la-une",
                icon: Sparkles,
              },
              {
                id: "history",
                title: "Histoire",
                description:
                  "Approfondissez les grandes périodes de l'histoire congolaise.",
                href: "/articles/histoire",
                icon: ScrollText,
              },
              {
                id: "culture-society",
                title: "Culture & société",
                description:
                  "Découvrez les pratiques, traditions et transformations de la société.",
                href: "/articles/culture-societe",
                icon: Newspaper,
              },
              {
                id: "heritage",
                title: "Patrimoine",
                description:
                  "Explorez les trésors culturels et historiques à préserver.",
                href: "/articles/patrimoine",
                icon: BookOpen,
              },
            ],
          },
        ],
      },

      {
        id: "formats",
        sections: [
          {
            id: "article-formats",
            title: "Formats",
            items: [
              {
                id: "deep-dives",
                title: "Dossiers",
                description:
                  "Plongez dans des sujets historiques à travers des contenus approfondis.",
                href: "/articles/dossiers",
                icon: FileText,
              },
              {
                id: "testimonials",
                title: "Témoignages",
                description:
                  "Découvrez les récits et mémoires transmis par les générations.",
                href: "/articles/temoignages",
                icon: Quote,
              },
              {
                id: "heritage-news",
                title: "Actualités du patrimoine",
                description:
                  "Suivez les initiatives liées à la préservation du patrimoine.",
                href: "/articles/actualites",
                icon: Newspaper,
              },
            ],
          },
        ],
      },
    ],
  },
};
