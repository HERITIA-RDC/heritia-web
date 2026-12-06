import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import type { VariantProps } from "class-variance-authority";

import type { alertVariants } from "./alert-variants";

/**
 * Propriétés du composant Alert.
 */
export interface AlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  /**
   * Titre de l'alerte.
   */
  title?: ReactNode;

  /**
   * Description de l'alerte.
   */
  description?: ReactNode;

  /**
   * Icône personnalisée.
   */
  icon?: ReactNode;

  /**
   * Action affichée à droite.
   */
  action?: ReactNode;

  /**
   * Permet d'afficher un bouton de fermeture.
   */
  dismissible?: boolean;

  /**
   * Fonction appelée lors de la fermeture.
   */
  onDismiss?: () => void;
}