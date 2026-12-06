import type { ComponentPropsWithoutRef, ReactNode } from "react";

import type { VariantProps } from "class-variance-authority";

import type { tabsListVariants, tabsTriggerVariants } from "./tabs-variants";

/**
 * Propriétés du composant Tabs racine.
 */
export interface TabsProps
  extends ComponentPropsWithoutRef<"div"> {
  /**
   * Onglet sélectionné par défaut.
   */
  defaultValue?: string;

  /**
   * Onglet contrôlé.
   */
  value?: string;

  /**
   * Déclenché lors du changement d'onglet.
   */
  onValueChange?: (value: string) => void;
}

/**
 * Propriétés de la liste des onglets.
 */
export interface TabsListProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof tabsListVariants> {}

/**
 * Propriétés d'un onglet.
 */
export interface TabsTriggerProps
  extends ComponentPropsWithoutRef<"button">,
    VariantProps<typeof tabsTriggerVariants> {
  /**
   * Valeur de l'onglet.
   */
  value: string;

  /**
   * Icône affichée avant le texte.
   */
  icon?: ReactNode;

  /**
   * Badge affiché après le texte.
   */
  badge?: ReactNode;
}

/**
 * Propriétés du contenu d'un onglet.
 */
export interface TabsContentProps
  extends ComponentPropsWithoutRef<"div"> {
  /**
   * Valeur associée au contenu.
   */
  value: string;
}