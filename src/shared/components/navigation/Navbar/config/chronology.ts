import {
  CalendarClock,
  Crown,
  Flag,
  ScrollText,
  CalendarDays,
  Map,
  BookOpen,
  History,
  Swords,
  Sunrise,
} from "lucide-react";

import type { NavbarMenuConfig } from "./config.types";

export const chronologyMenu: NavbarMenuConfig = {
  id: "chronology",
  label: "Chronologie",
  href: "/chronologie",
  icon: CalendarClock,

  megaMenu: {
    layout: "chronology",
    title: "Chronologie historique",
    description:
      "Voyagez à travers les grandes périodes de l'histoire de la République Démocratique du Congo.",

    featured: {
      eyebrow: "Chronologie",
      title: "Voyage dans le temps",
      description: "Des premières traces jusqu’à la RDC d’aujourd’hui.",
      icon: CalendarClock,
      buttonLabel: "Découvrir",
      href: "/chronologie",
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
                title: "Préhistoire",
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
        id: "periods-continued",
        sections: [
          {
            id: "history-continued",
            title: "Grandes périodes",
            items: [
              {
                id: "wars",
                title: "Guerres",
                description:
                  "Parcourir les conflits documentés et leurs temporalités.",
                href: "/chronologie/guerres",
                icon: Swords,
              },
              {
                id: "contemporary",
                title: "RDC contemporaine",
                description:
                  "Suivre les transformations de la période contemporaine.",
                href: "/chronologie/rdc-contemporaine",
                icon: CalendarClock,
              },
              {
                id: "today",
                title: "Aujourd’hui",
                description: "Relier la mémoire historique au présent.",
                href: "/chronologie/aujourdhui",
                icon: Sunrise,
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
  },
};
