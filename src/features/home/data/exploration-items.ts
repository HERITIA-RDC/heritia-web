import type { ExplorationItem } from "../types/home.types";

export const explorationItems: ExplorationItem[] = [
  {
    id: "explorer",
    href: "/explorer",
    title: "Explorer",
    description:
      "Parcourez l'histoire, les peuples et les lieux emblématiques.",
    category: "explorer",
    icon: "compass",
  },
  {
    id: "chronologie",
    href: "/chronologie",
    title: "Chronologie",
    description: "Revivez les grandes périodes de notre histoire.",
    category: "chronologie",
    icon: "crown",
  },
  {
    id: "musee",
    href: "/musee",
    title: "Musée",
    description: "Découvrez des collections et des objets d'exception.",
    category: "musee",
    icon: "landmark",
  },
  {
    id: "articles",
    href: "/articles",
    title: "Articles",
    description: "Lisez des contenus approfondis rédigés par des experts.",
    category: "articles",
    icon: "file-text",
  },
  {
    id: "expeditions",
    href: "/expeditions",
    title: "Expéditions",
    description: "Lancez-vous dans des parcours thématiques.",
    category: "expeditions",
    icon: "flag",
  },
  {
    id: "communautes",
    href: "/communautes",
    title: "Communautés",
    description: "Échangez, partagez et apprenez ensemble.",
    category: "communautes",
    icon: "users",
  },
];
