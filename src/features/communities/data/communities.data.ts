import type {
  CommunitiesSnapshot,
  DiscussionContextLink,
} from "../types/communities.types";

export const discussionContexts: DiscussionContextLink[] = [
  {
    id: "context-royaumes",
    type: "explorer",
    title: "Royaumes et États précoloniaux",
    href: "/explorer/royaumes",
  },
  {
    id: "context-memoire",
    type: "article",
    title: "Lire la mémoire autrement",
    href: "/articles/lire/lire-la-memoire-autrement",
  },
  {
    id: "context-collections",
    type: "museum",
    title: "Collections du Musée",
    href: "/musee/collections",
  },
  {
    id: "context-expedition-royaumes",
    type: "expedition",
    title: "Expédition · Sur les traces des royaumes",
    href: "/expeditions/parcours/sur-les-traces-des-royaumes",
  },
];

// Aucune conversation, aucun groupe et aucun statut éditorial ne sont fabriqués.
// Le contenu créé localement par l’utilisateur est ajouté par le service dédié.
export const communitiesSnapshot: CommunitiesSnapshot = {
  communities: [],
  discussions: [],
  contributions: [],
};
