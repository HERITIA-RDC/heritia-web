import type {
  ElementType,
  HTMLAttributes,
  ReactNode,
} from "react";

import type { VariantProps } from "class-variance-authority";

import type { cardVariants } from "./cardVariants";

/**
 * Propriétés du composant Card.
 */
export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  /**
   * Élément HTML ou composant à rendre.
   * Par défaut : div.
   */
  as?: ElementType;

  /**
   * Contenu de la carte.
   */
  children: ReactNode;
}

/**
 * Propriétés des sections internes de la carte.
 */
export interface CardSectionProps
  extends HTMLAttributes<HTMLDivElement> {
  /**
   * Contenu de la section.
   */
  children: ReactNode;
}