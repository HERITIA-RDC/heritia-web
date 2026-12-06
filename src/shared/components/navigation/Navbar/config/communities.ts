import {
  MessageCircle,
  PlusCircle,
  Users,
  UserRound,
  Share2,
  MessagesSquare,
} from "lucide-react";

import type { NavbarMenuConfig } from "./config.types";

export const communitiesMenu: NavbarMenuConfig = {
  id: "communities",
  label: "Communautés",
  href: "/communautes",
  icon: Users,

  megaMenu: {
    title: "Communautés",
    description:
      "Rencontrez des passionnés de l'histoire et de la culture congolaise.",

    featured: {
      eyebrow: "Communauté",
      title: "Rejoignez HERITIA",
      description: "Partagez vos découvertes avec d'autres explorateurs.",
      icon: Users,
      buttonLabel: "Rejoindre",
      href: "/communautes",
    },

    columns: [
      {
        id: "community",
        sections: [
          {
            id: "community-space",
            title: "Communauté",
            items: [
              {
                id: "discover-communities",
                title: "Découvrir les communautés",
                description:
                  "Rencontrez des personnes qui partagent les mêmes centres d'intérêt.",
                href: "/communautes",
                icon: Users,
              },
              {
                id: "discussions",
                title: "Discussions",
                description:
                  "Échangez autour de l'histoire, de la culture et du patrimoine.",
                href: "/communautes/discussions",
                icon: MessageCircle,
              },
              {
                id: "groups",
                title: "Groupes",
                description:
                  "Rejoignez des espaces consacrés à des thèmes particuliers.",
                href: "/communautes/groupes",
                icon: MessagesSquare,
              },
            ],
          },
        ],
      },

      {
        id: "contribute",
        sections: [
          {
            id: "sharing",
            title: "Partager",
            items: [
              {
                id: "publish",
                title: "Publier",
                description:
                  "Partagez une histoire, une découverte ou un témoignage.",
                href: "/communautes/publier",
                icon: PlusCircle,
              },
              {
                id: "contribute",
                title: "Contribuer",
                description:
                  "Participez à l'enrichissement de la mémoire collective.",
                href: "/communautes/contribuer",
                icon: Share2,
              },
              {
                id: "my-contributions",
                title: "Mes contributions",
                description:
                  "Retrouvez les contenus que vous avez partagés avec la communauté.",
                href: "/communautes/mes-contributions",
                icon: UserRound,
              },
            ],
          },
        ],
      },
    ],
  },
};
