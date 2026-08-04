import {
  Archive,
  Building2,
  Gem,
  Image,
  Landmark,
  Library,
  Star,
} from "lucide-react";

import type { NavbarMenuConfig } from "./config.types";

export const museumMenu: NavbarMenuConfig = {
  id: "museum",
  label: "Musée",
  href: "/museum",
  icon: Landmark,

  megaMenu: {
    title: "Musée Numérique",
    description:
      "Découvrez les trésors culturels et historiques de la RDC.",

    featured: {
      eyebrow: "Musée",
      title: "Visite virtuelle",
      description:
        "Entrez dans les collections du musée numérique HERITIA.",
      icon: Landmark,
      buttonLabel: "Visiter",
      href: "/museum",
    },

   columns: [
    {
      id: "collections",
      sections: [
        {
          id: "collections",
          title: "Collections",
          items: [
            {
              id: "historical-objects",
              title: "Objets historiques",
              description:
                "Découvrez les objets qui témoignent du passé congolais.",
              href: "/musee/objets",
              icon: Gem,
            },
            {
              id: "artworks",
              title: "Arts & œuvres",
              description:
                "Explorez les créations artistiques issues du patrimoine congolais.",
              href: "/musee/arts",
              icon: Image,
            },
            {
              id: "archives",
              title: "Archives",
              description:
                "Consultez des documents et témoignages conservés dans nos collections.",
              href: "/musee/archives",
              icon: Archive,
            },
          ],
        },
      ],
    },

    {
      id: "discover",
      sections: [
        {
          id: "museum-discovery",
          title: "Découvrir",
          items: [
            {
              id: "exhibitions",
              title: "Expositions",
              description:
                "Explorez des expositions consacrées à une période ou un thème.",
              href: "/musee/expositions",
              icon: Building2,
            },
            {
              id: "remarkable-pieces",
              title: "Pièces remarquables",
              description:
                "Découvrez les pièces qui racontent une histoire particulière.",
              href: "/musee/pieces-remarquables",
              icon: Star,
            },
            {
              id: "institutions",
              title: "Musées & institutions",
              description:
                "Découvrez les institutions qui participent à la préservation du patrimoine.",
              href: "/musee/institutions",
              icon: Landmark,
            },
            {
              id: "library",
              title: "Bibliothèque",
              description:
                "Accédez à une sélection de ressources historiques et culturelles.",
              href: "/musee/bibliotheque",
              icon: Library,
            },
          ],
        },
      ],
    },
  ],
    footer: {
      label: "Entrer dans le musée",
      href: "/museum",
    },
  },
};