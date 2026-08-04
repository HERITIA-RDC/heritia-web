import {
  CalendarClock,
  Crown,
  Flag,
  ScrollText,
  CalendarDays,
  Map,
  BookOpen,
  History,
} from "lucide-react";

import type { NavbarMenuConfig } from "./config.types";

export const chronologyMenu: NavbarMenuConfig = {
  id: "chronology",
  label: "Chronologie",
  href: "/chronology",
  icon: CalendarClock,

  megaMenu: {
    title: "Chronologie historique",
    description:
      "Voyagez à travers les grandes périodes de l'histoire de la République Démocratique du Congo.",

    featured: {
      eyebrow: "Chronologie",
      title: "Voyage dans le temps",
      description:
        "Des premières civilisations jusqu'à la RDC contemporaine.",
      icon: CalendarClock,
      buttonLabel: "Découvrir",
      href: "/chronology",
    },

    columns: [
      {
        id: "periods",
        sections: [
          {
            id: "history",
            title: "Grandes périodes",
            items: [
            {
              id: "origins",
              title: "Origines",
              description:
                "Remontez aux premières traces de l'histoire des peuples du Congo.",
              href: "/chronologie/origines",
              icon: History,
            },
            {
              id: "kingdoms",
              title: "Royaumes",
              description:
                "Découvrez les grandes civilisations et royaumes du Congo.",
              href: "/chronologie/royaumes",
              icon: Crown,
            },
            {
              id: "colonial-era",
              title: "Période coloniale",
              description:
                "Comprenez les transformations du Congo durant la période coloniale.",
              href: "/chronologie/periode-coloniale",
              icon: ScrollText,
            },
            {
              id: "independence",
              title: "Indépendance",
              description:
                "Revivez les événements qui ont conduit à l'indépendance.",
              href: "/chronologie/independance",
              icon: Flag,
            },
              
            ],
          },
        ],
      },
       {
        id: "map",
        sections: [
          {
            id: "map-history",
            title: "Repères historiques",
            items: [
               {
              id: "great-dates",
              title: "Grandes dates",
              description:
                "Retrouvez les dates qui ont marqué l'histoire du Congo.",
              href: "/chronologie/grandes-dates",
              icon: CalendarDays,
            },
            {
              id: "territories-through-time",
              title: "Territoires à travers le temps",
              description:
                "Voyez comment les territoires et frontières ont évolué au fil des siècles.",
              href: "/chronologie/territoires",
              icon: Map,
            },
            {
              id: "historical-journeys",
              title: "Parcours historiques",
              description:
                "Suivez des parcours thématiques à travers les grandes périodes de notre histoire.",
              href: "/chronologie/parcours",
              icon: BookOpen,
            },
            ],
          },
        ],
      },
    ],

    footer: {
      label: "Voir toute la chronologie",
      href: "/chronology",
    },
  },
};