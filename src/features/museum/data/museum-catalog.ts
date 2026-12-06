import type { MuseumSectionId } from "../types/museum.types";

export interface MuseumSectionDefinition {
  id: MuseumSectionId;
  label: string;
  shortDescription: string;
  group: "Découvrir" | "Visiter" | "Rechercher";
  availability: "data-dependent" | "under-development";
  icon:
    | "layers"
    | "gem"
    | "landmark"
    | "gallery"
    | "route"
    | "archive"
    | "palette"
    | "calendar"
    | "newspaper"
    | "library";
}

export const museumSections: MuseumSectionDefinition[] = [
  {
    id: "collections",
    label: "Collections",
    shortDescription: "Relier les objets par contexte, période et provenance.",
    group: "Découvrir",
    availability: "data-dependent",
    icon: "layers",
  },
  {
    id: "objets",
    label: "Objets",
    shortDescription: "Observer les objets documentés et leur histoire.",
    group: "Découvrir",
    availability: "data-dependent",
    icon: "gem",
  },
  {
    id: "institutions",
    label: "Musées & institutions",
    shortDescription:
      "Découvrir les institutions présentes dans les données HERITIA.",
    group: "Découvrir",
    availability: "data-dependent",
    icon: "landmark",
  },
  {
    id: "expositions",
    label: "Expositions",
    shortDescription:
      "Parcourir les expositions lorsqu’elles sont documentées.",
    group: "Visiter",
    availability: "data-dependent",
    icon: "gallery",
  },
  {
    id: "visites",
    label: "Visites guidées",
    shortDescription: "Suivre un récit reliant salles, objets et contextes.",
    group: "Visiter",
    availability: "under-development",
    icon: "route",
  },
  {
    id: "evenements",
    label: "Événements",
    shortDescription: "Retrouver les programmes rattachés à une institution.",
    group: "Visiter",
    availability: "data-dependent",
    icon: "calendar",
  },
  {
    id: "archives",
    label: "Archives",
    shortDescription:
      "Consulter les documents avec leur provenance et leurs droits.",
    group: "Rechercher",
    availability: "data-dependent",
    icon: "archive",
  },
  {
    id: "arts",
    label: "Arts & œuvres",
    shortDescription:
      "Accéder au domaine artistique commun à Explorer et au Musée.",
    group: "Rechercher",
    availability: "data-dependent",
    icon: "palette",
  },
  {
    id: "actualites",
    label: "Actualités",
    shortDescription:
      "Suivre les informations publiées par des institutions identifiées.",
    group: "Rechercher",
    availability: "data-dependent",
    icon: "newspaper",
  },
  {
    id: "bibliotheque",
    label: "Bibliothèque",
    shortDescription: "Accéder aux ressources documentaires validées.",
    group: "Rechercher",
    availability: "under-development",
    icon: "library",
  },
];

export const museumSectionById = new Map(
  museumSections.map((section) => [section.id, section]),
);
