// config/explorer.ts

import {
  BookOpen,
  Crown,
  Globe2,
  Languages,
  Landmark,
  Leaf,
  Map,
  Music,
  Palette,
  Sparkles,
  Users,
  Utensils,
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
      "Découvrez les peuples, territoires, cultures et patrimoines qui façonnent la RDC.",

    columns: [
      // =====================================================
      // COLUMN 1 — HISTOIRE
      // =====================================================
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
                  "Les grandes périodes de l'histoire du Congo.",

                href: "/explorer/histoire",

                icon: BookOpen,
              },

              {
                id: "kingdoms",

                title: "Royaumes",

                description:
                  "Les royaumes et civilisations du Congo.",

                href: "/explorer/royaumes",

                icon: Crown,
              },

              {
                id: "colonial-era-independence",

                title: "Colonisation & Indépendance",

                description:
                  "De la période coloniale à l'indépendance.",

                href: "/explorer/colonisation-independance",

                icon: Landmark,
              },
            ],
          },
        ],
      },

      // =====================================================
      // COLUMN 2 — PEUPLES & TERRITOIRES
      // =====================================================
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
                  "Les peuples et communautés de la RDC.",

                href: "/explorer/peuples",

                icon: Users,
              },

              {
                id: "languages",

                title: "Langues",

                description:
                  "La diversité linguistique congolaise.",

                href: "/explorer/langues",

                icon: Languages,
              },

              {
                id: "geography",

                title: "Géographie",

                description:
                  "Territoires, régions et paysages de la RDC.",

                href: "/explorer/geographie",

                icon: Map,
              },
            ],
          },
        ],
      },

      // =====================================================
      // COLUMN 3 — CULTURE
      // =====================================================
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
                  "Pratiques et traditions transmises aux générations.",

                href: "/explorer/traditions",

                icon: Sparkles,
              },

              {
                id: "music",

                title: "Musique & Danse",

                description:
                  "Rythmes, danses et expressions musicales.",

                href: "/explorer/musique",

                icon: Music,
              },

              {
                id: "gastronomy",

                title: "Gastronomie",

                description:
                  "Saveurs et traditions culinaires congolaises.",

                href: "/explorer/gastronomie",

                icon: Utensils,
              },
            ],
          },
        ],
      },

      // =====================================================
      // COLUMN 4 — PATRIMOINE & NATURE
      // =====================================================
      {
        id: "heritage-discovery",

        sections: [
          {
            id: "heritage",

            title: "Patrimoine & Nature",

            items: [
              {
                id: "heritage",

                title: "Patrimoine",

                description:
                  "Les trésors matériels et immatériels de la RDC.",

                href: "/explorer/patrimoine",

                icon: Landmark,
              },

              {
                id: "cultures",

                title: "Cultures",

                description:
                  "La diversité culturelle et notre identité.",

                href: "/explorer/cultures",

                icon: Globe2,
              },

              {
                id: "arts",

                title: "Arts",

                description:
                  "Les formes artistiques qui racontent notre histoire.",

                href: "/explorer/arts",

                icon: Palette,
              },

              {
                id: "nature",

                title: "Nature",

                description:
                  "Biodiversité et richesses naturelles du Congo.",

                href: "/explorer/nature",

                icon: Leaf,
              },
            ],
          },
        ],
      },
    ],
  },
};