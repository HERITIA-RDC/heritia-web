import type { ReactNode } from "react";
import type * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import type { VariantProps } from "class-variance-authority";

import type {
  checkboxIndicatorVariants,
  checkboxVariants,
} from "./checkbox-variants";

/**
 * Propriétés du composant Checkbox.
 */
export interface CheckboxProps
    extends Omit<
     CheckboxPrimitive.CheckboxProps,
    "size"
    >,
    VariantProps<typeof checkboxVariants>,
    VariantProps<typeof checkboxIndicatorVariants> {
  /**
   * Texte affiché à côté de la case.
   */
  label?: ReactNode;

  /**
   * Description affichée sous le label.
   */
  description?: ReactNode;

  /**
   * Message d'erreur.
   */
  error?: string;

  /**
   * Position du label.
   */
  labelPosition?: "left" | "right";

  /**
   * Icône personnalisée.
   */
  icon?: ReactNode;
}