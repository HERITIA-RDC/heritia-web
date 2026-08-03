import type { InputHTMLAttributes, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import type { inputVariants } from "./inputVariants";

/**
 * Propriétés du composant Input.
 */
export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  /**
   * Libellé affiché au-dessus du champ.
   */
  label?: string;

  /**
   * Texte d'aide affiché sous le champ.
   */
  helperText?: string;

  /**
   * Message d'erreur.
   */
  error?: string;

  /**
   * Icône affichée à gauche.
   */
  leftIcon?: ReactNode;

  /**
   * Icône affichée à droite.
   */
  rightIcon?: ReactNode;

  /**
   * Affiche le bouton permettant de voir ou masquer le mot de passe.
   * Fonctionne uniquement lorsque type="password".
 */
  showPasswordToggle?: boolean;
}