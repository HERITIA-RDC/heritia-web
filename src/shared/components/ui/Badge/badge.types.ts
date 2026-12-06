import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import type { VariantProps } from "class-variance-authority";

import type { badgeVariants } from "./badge-variants";

/**
 * Propriétés du composant Badge.
 */
export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /**
   * Contenu du badge.
   */
  children: ReactNode;

  /**
   * Icône affichée avant le contenu.
   */
  leftIcon?: ReactNode;

  /**
   * Icône affichée après le contenu.
   */
  rightIcon?: ReactNode;

  /**
   * Affiche une décoration avant le contenu.
   */
  decoration?:
    | "none"
    | "dot"
    | "diamond"
    | "star"
    | "shield"
    | "crown"
    | "leaf"
    | "artifact"
    | "sparkle";

  /**
   * Active une légère ombre.
   */
  shadow?: boolean;

  /**
   * Active un léger halo lumineux.
   */
  glow?: boolean;
}