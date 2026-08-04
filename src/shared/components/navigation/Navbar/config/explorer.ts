// config/explorer.ts

import {
  BookOpen,
  Crown,
  Globe2,
  Languages,
  Landmark,
  Music,
  Palette,
  Users,
  Utensils,
  Leaf,
  Map,
  Sparkles,
  Compass,
} from "lucide-react";

import type { NavbarMenuConfig } from "./config.types";

export const explorerMenu: NavbarMenuConfig = {
  id: "explorer",

  label: "Explorer",

  href: "/explorer",

  icon: Compass,

  megaMenu: {
    title: "Explorer la RDC",

    description:
      "Découvrez les royaumes, peuples, provinces, paysages et patrimoines qui ont façonné l'histoire du Congo.",

    featured: {
      eyebrow: "À découvrir",

      title: "Commencez votre voyage culturel",

      description:
        "Explorez les grandes civilisations, les personnages historiques et les lieux emblématiques de la République Démocratique du Congo.",

      icon: Compass,

      buttonLabel: "Commencer l'exploration",

      href: "/explorer",
    },

     columns: [
    {
      id: "history-civilizations",
      sections: [
        {
          id: "history",
          title: "Histoire & Civilisations",
          items: [
            {
              id: "history",
              title: "Histoire",
              description:
                "Découvrez les grandes périodes de l'histoire du Congo.",
              href: "/explorer/histoire",
              icon: BookOpen,
            },
            {
              id: "kingdoms",
              title: "Royaumes",
              description:
                "Explorez les royaumes et civilisations qui ont façonné le Congo.",
              href: "/explorer/royaumes",
              icon: Crown,
            },
           {
             id: "colonial-era-independence",
             title: "Colonisation & Indépendance",
             description:
              "Découvrez la période coloniale et les événements qui ont conduit à l'indépendance du Congo.",
              href: "/explorer/colonisation-independance",
             icon: Landmark,
      },
          ],
        },
      ],
    },

    {
      id: "people-territories",
      sections: [
        {
          id: "people",
          title: "Peuples & Territoires",
          items: [
            {
              id: "peoples",
              title: "Peuples",
              description:
                "Découvrez les peuples et communautés qui composent la RDC.",
              href: "/explorer/peuples",
              icon: Users,
            },
            {
              id: "languages",
              title: "Langues",
              description:
                "Explorez la diversité linguistique du patrimoine congolais.",
              href: "/explorer/langues",
              icon: Languages,
            },
            {
              id: "geography",
              title: "Géographie",
              description:
                "Découvrez les territoires, paysages et régions de la RDC.",
              href: "/explorer/geographie",
              icon: Map,
            },
          ],
        },
      ],
    },

    {
      id: "culture-heritage",
      sections: [
        {
          id: "culture",
          title: "Culture & Patrimoine",
          items: [
            {
              id: "traditions",
              title: "Traditions",
              description:
                "Découvrez les pratiques et traditions transmises à travers les générations.",
              href: "/explorer/traditions",
              icon: Sparkles,
            },
            {
              id: "music",
              title: "Musique & Danse",
              description:
                "Découvrez les rythmes, danses et expressions musicales du Congo.",
              href: "/explorer/musique",
              icon: Music,
            },
            {
              id: "gastronomy",
              title: "Gastronomie",
              description:
                "Explorez les saveurs et traditions culinaires congolaises.",
              href: "/explorer/gastronomie",
              icon: Utensils,
            },
          ],
        },
      ],
    },

    {
      id: "heritage-discovery",
      sections: [
        {
          id: "heritage",
          title: "Patrimoine",
          items: [
            {
              id: "heritage",
              title: "Patrimoine",
              description:
                "Découvrez les trésors matériels et immatériels de la RDC.",
              href: "/explorer/patrimoine",
              icon: Landmark,
            },
            {
              id: "cultures",
              title: "Cultures",
              description:
                "Explorez la diversité culturelle qui constitue notre identité.",
              href: "/explorer/cultures",
              icon: Globe2,
            },
            {
              id: "arts",
              title: "Arts",
              description:
                "Explorez les formes artistiques qui racontent notre identité.",
              href: "/explorer/arts",
              icon: Palette,
            },
            {
              id: "nature",
              title: "Nature",
              description:
                "Explorez la richesse naturelle et la biodiversité du Congo.",
              href: "/explorer/nature",
              icon: Leaf,
            },
          ],
        },
      ],
    },
  ],

    footer: {
      label: "Explorer tout HERITIA",

      href: "/explorer",
    },
  },
};