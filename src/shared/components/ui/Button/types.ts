import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import type { buttonVariants } from "./buttonVariants";

/*Propriétés du composant Button.*/
export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /*Permet d'utiliser un autre composant comme racine.
   * Exemple : Link de React Router.*/
  asChild?: boolean;

  /*Affiche un indicateur de chargement.*/
  loading?: boolean;

  /*Icône affichée avant le texte.*/
  leftIcon?: ReactNode;

  /*Icône affichée après le texte.*/
  rightIcon?: ReactNode;
}