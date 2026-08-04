import {
  Award,
  BookOpen,
  Compass,
  MapPin,
  MapPinned,
  Sparkles,
} from "lucide-react";

import type { NavbarMenuConfig } from "./config.types";

export const expeditionsMenu: NavbarMenuConfig = {
  id: "expeditions",
  label: "Expéditions",
  href: "/expeditions",
  icon: Compass,

  megaMenu: {
    title: "Expéditions",
    description:
      "Partez à l'aventure et débloquez des récompenses.",

    featured: {
      eyebrow: "Mission",
      title: "Votre prochaine aventure",
      description:
        "Explorez, apprenez et gagnez de nouveaux badges.",
      icon: Compass,
      buttonLabel: "Commencer",
      href: "/expeditions",
    },

    columns: [
    {
      id: "discover",
      sections: [
        {
          id: "discover-expeditions",
          title: "Découvrir",
          items: [
            {
              id: "expeditions",
              title: "Expéditions",
              description:
                "Partez à la découverte des lieux et histoires qui composent notre patrimoine.",
              href: "/expeditions",
              icon: Compass,
            },
            {
              id: "historical-sites",
              title: "Lieux historiques",
              description:
                "Explorez les lieux qui témoignent du passé congolais.",
              href: "/expeditions/lieux-historiques",
              icon: MapPin,
            },
            {
              id: "natural-heritage",
              title: "Patrimoine naturel",
              description:
                "Découvrez les paysages et espaces naturels remarquables.",
              href: "/expeditions/patrimoine-naturel",
              icon: MapPinned,
            },
          ],
        },
      ],
    },

    {
      id: "participate",
      sections: [
        {
          id: "participate",
          title: "Participer",
          items: [
            {
              id: "challenges",
              title: "Défis d'exploration",
              description:
                "Relevez des défis pour approfondir vos connaissances.",
              href: "/expeditions/defis",
              icon: Sparkles,
            },
            {
              id: "badges",
              title: "Badges",
              description:
                "Gagnez des badges en progressant dans votre exploration.",
              href: "/expeditions/badges",
              icon: Award,
            },
            {
              id: "cultural-passport",
              title: "Passeport culturel",
              description:
                "Gardez une trace de vos découvertes et de votre progression.",
              href: "/passeport",
              icon: BookOpen,
            },
          ],
        },
      ],
    },
  ],

    footer: {
      label: "Toutes les expéditions",
      href: "/expeditions",
    },
  },
};