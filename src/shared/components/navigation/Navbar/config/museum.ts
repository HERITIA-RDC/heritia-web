import {
  Archive,
  Building2,
  CalendarDays,
  Gem,
  Landmark,
  Layers3,
  Library,
  Newspaper,
  Palette,
  Route,
} from "lucide-react";
import type { NavbarMenuConfig } from "./config.types";

export const museumMenu: NavbarMenuConfig = {
  id: "museum",
  label: "Musée",
  href: "/musee",
  icon: Landmark,
  megaMenu: {
    title: "Musée numérique",
    description:
      "Entrez dans les collections, observez les objets et retrouvez leur contexte documentaire.",
    featured: {
      eyebrow: "Musée",
      title: "Entrer dans la galerie",
      description: "Découvrez l’environnement muséal HERITIA et ses sources.",
      icon: Landmark,
      buttonLabel: "Visiter",
      href: "/musee",
    },
    columns: [
      {
        id: "discover",
        sections: [
          {
            id: "museum-discover",
            title: "Découvrir",
            items: [
              {
                id: "collections",
                title: "Collections",
                description: "Reliez les objets par contexte et provenance.",
                href: "/musee/collections",
                icon: Layers3,
              },
              {
                id: "objects",
                title: "Objets",
                description: "Observez les objets documentés et leur histoire.",
                href: "/musee/objets",
                icon: Gem,
              },
              {
                id: "institutions",
                title: "Musées & institutions",
                description:
                  "Découvrez les institutions présentes dans les données.",
                href: "/musee/institutions",
                icon: Landmark,
              },
            ],
          },
        ],
      },
      {
        id: "visit",
        sections: [
          {
            id: "museum-visit",
            title: "Visiter",
            items: [
              {
                id: "exhibitions",
                title: "Expositions",
                description: "Parcourez les expositions documentées.",
                href: "/musee/expositions",
                icon: Building2,
              },
              {
                id: "guided-tours",
                title: "Visites guidées",
                description:
                  "Suivez un récit entre salles, objets et contextes.",
                href: "/musee/visites",
                icon: Route,
                comingSoon: true,
              },
              {
                id: "events",
                title: "Événements",
                description: "Retrouvez les programmes liés aux institutions.",
                href: "/musee/evenements",
                icon: CalendarDays,
              },
            ],
          },
        ],
      },
      {
        id: "research",
        sections: [
          {
            id: "museum-research",
            title: "Rechercher",
            items: [
              {
                id: "archives",
                title: "Archives",
                description: "Consultez les documents et leur provenance.",
                href: "/musee/archives",
                icon: Archive,
              },
              {
                id: "artworks",
                title: "Arts & œuvres",
                description: "Explorez le domaine artistique commun à HERITIA.",
                href: "/musee/arts",
                icon: Palette,
              },
              {
                id: "news",
                title: "Actualités",
                description:
                  "Suivez les publications des institutions identifiées.",
                href: "/musee/actualites",
                icon: Newspaper,
              },
              {
                id: "library",
                title: "Bibliothèque",
                description: "Accédez aux ressources documentaires validées.",
                href: "/musee/bibliotheque",
                icon: Library,
                comingSoon: true,
              },
            ],
          },
        ],
      },
    ],
  },
};
