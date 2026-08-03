import type {
  HTMLAttributes,
  ImgHTMLAttributes,
  ReactNode,
} from "react";

import type { VariantProps } from "class-variance-authority";

import type { avatarVariants } from "./avatar-variants";

/**
 * Propriétés du composant Avatar.
 */
export interface AvatarProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof avatarVariants> {
  /**
   * URL de l'image.
   */
  src?: string;

  /**
   * Texte alternatif.
   */
  alt?: string;

  /**
   * Nom complet.
   * Utilisé pour générer automatiquement les initiales.
   */
  name?: string;

  /**
   * Initiales personnalisées.
   * Si renseignées, elles remplacent celles générées à partir du nom.
   */
  fallback?: string;

  /**
   * Statut de l'utilisateur.
   */
  status?: "online" | "offline" | "away" | "busy";

  /**
   * Icône ou élément personnalisé affiché au-dessus de l'avatar.
   */
  badge?: ReactNode;

  /**
   * Propriétés supplémentaires appliquées à l'image.
   */
  imageProps?: ImgHTMLAttributes<HTMLImageElement>;
}