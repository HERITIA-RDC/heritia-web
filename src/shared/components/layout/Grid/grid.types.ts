import type {
  CSSProperties,
  HTMLAttributes,
  ReactNode,
} from "react";

/**
 * Valeurs disponibles pour le nombre de colonnes.
 */
export type GridColumn =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12;

/**
 * Breakpoints supportés par le Design System.
 */
export interface GridResponsiveValue<T> {
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  "2xl"?: T;
}

/**
 * Valeur simple ou responsive.
 */
export type GridValue<T> = T | GridResponsiveValue<T>;

/**
 * Espacements disponibles.
 */
export type GridGap =
  | "none"
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl";

/**
 * Alignement vertical.
 */
export type GridAlign =
  | "start"
  | "center"
  | "end"
  | "stretch";

/**
 * Alignement horizontal.
 */
export type GridJustify =
  | "start"
  | "center"
  | "end"
  | "between"
  | "around"
  | "evenly";

/**
 * Propriétés du composant Grid.
 */
export interface GridProps
  extends HTMLAttributes<HTMLDivElement> {
  /**
   * Contenu de la grille.
   */
  children?: ReactNode;

  /**
   * Nombre de colonnes.
   */
  cols?: GridValue<GridColumn>;

  /**
   * Espacement entre les éléments.
   */
  gap?: GridGap;

  /**
   * Active le mode auto-fit.
   */
  autoFit?: boolean;

  /**
   * Largeur minimale d'un élément en mode auto-fit.
   */
  minItemWidth?: number | string;

  /**
   * Alignement vertical.
   */
  align?: GridAlign;

  /**
   * Alignement horizontal.
   */
  justify?: GridJustify;

  /**
   * Styles supplémentaires.
   */
  style?: CSSProperties;
}

/**
 * Propriétés d'un élément de la grille.
 */
export interface GridItemProps
  extends HTMLAttributes<HTMLDivElement> {
  /**
   * Contenu.
   */
  children?: ReactNode;

  /**
   * Nombre de colonnes occupées.
   */
  span?: GridValue<GridColumn>;

  /**
   * Ordre d'affichage.
   */
  order?: GridValue<number>;

  /**
   * Masquer selon les breakpoints.
   */
  isHidden?: GridResponsiveValue<boolean>;

  /**
   * Styles supplémentaires.
   */
  style?: CSSProperties;
}