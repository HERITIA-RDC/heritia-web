import type { ElementType, ReactNode } from "react";

/*Propriétés du composant Container.*/
export interface ContainerProps {
  /*Élément HTML à rendre. Par défaut : div */
  as?: ElementType;

  /*Contenu du composant.*/
  children: ReactNode;

  /*Classes CSS supplémentaires.*/
  className?: string;
}