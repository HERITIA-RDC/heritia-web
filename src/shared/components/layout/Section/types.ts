import type { ElementType, ReactNode } from "react";

/*Propriétés du composant Section.*/
export interface SectionProps {
  /*Élément HTML à rendre. Par défaut : section.*/
  as?: ElementType;

  /*Contenu de la section.*/
  children: ReactNode;

  /*Classes CSS supplémentaires.*/
  className?: string;

  /*Supprime les espacements verticaux par défaut.*/
  withoutSpacing?: boolean;
}