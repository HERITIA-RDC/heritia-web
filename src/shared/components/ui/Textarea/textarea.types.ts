import type {
  TextareaHTMLAttributes,
  ReactNode,
} from "react";

import type { VariantProps } from "class-variance-authority";

import type { textareaVariants } from "./textarea-variants";

/**
 * Propriétés du composant Textarea.
 */
export interface TextareaProps
  extends Omit<
      TextareaHTMLAttributes<HTMLTextAreaElement>,
      "size"
    >,
    VariantProps<typeof textareaVariants> {
  /**
   * Libellé du champ.
   */
  label?: ReactNode;

  /**
   * Texte d'aide.
   */
  helperText?: ReactNode;

  /**
   * Message d'erreur.
   */
  error?: string;

  /**
   * Affiche le compteur de caractères.
   */
  showCount?: boolean;

  /**
   * Agrandissement automatique.
   */
  autoGrow?: boolean;

  /**
   * Type de redimensionnement.
   */
  resize?: "none" | "vertical" | "horizontal" | "both";

  /**
   * État de chargement.
   */
  loading?: boolean;
}