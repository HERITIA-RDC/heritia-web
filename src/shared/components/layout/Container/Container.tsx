import type { ContainerProps } from "./types";

import { cn } from "@/shared/utils/cn";

/*Largeur maximale utilisée par l'ensemble des pages HERITIA.*/
const CONTAINER_CLASSES =
  "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

/*Conteneur principal du Design Syste
 * Centre le contenu de la page,
 * limite la largeur maximale
 * et applique les marges horizontales officielles.*/
export function Container({
  as: Component = "div",
  children,
  className,
}: ContainerProps) {
  return (
    <Component className={cn(CONTAINER_CLASSES, className)}>
      {children}
    </Component>
  );
}