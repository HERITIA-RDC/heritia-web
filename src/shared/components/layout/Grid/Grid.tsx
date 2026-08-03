/* eslint-disable react-refresh/only-export-components */

import { cn } from "@/shared/utils/cn";

import { gridItemVariants, gridVariants } from "./grid-variants";

import type { GridItemProps, GridProps } from "./grid.types";

/**
 * Génère les styles du conteneur Grid.
 */
function getGridStyle({
  autoFit,
  minItemWidth,
  cols,
  style,
}: Pick<GridProps, "autoFit" | "minItemWidth" | "cols" | "style">) {
  const styles = { ...style };

  if (autoFit) {
    const width =
      typeof minItemWidth === "number"
        ? `${minItemWidth}px`
        : (minItemWidth ?? "280px");

    styles.gridTemplateColumns = `repeat(auto-fit, minmax(${width}, 1fr))`;

    return styles;
  }

  styles.gridTemplateColumns = `repeat(${cols ?? 1}, minmax(0, 1fr))`;

  return styles;
}

/**
 * Génère les styles d'un élément de la grille.
 */
function getItemStyle({
  span,
  order,
  style,
}: Pick<GridItemProps, "span" | "order" | "style">) {
  const styles = { ...style };

  if (span) {
    styles.gridColumn = `span ${span} / span ${span}`;
  }

  if (order !== undefined) {
    styles.order = order as React.CSSProperties["order"];
  }

  return styles;
}

/**
 * Conteneur principal de la grille.
 */
function Root({
  children,
  className,
  cols = 1,
  gap,
  align,
  justify,
  autoFit = false,
  minItemWidth = 280,
  style,
  ...props
}: GridProps) {
  return (
    <div
      className={cn(
        gridVariants({
          gap,
          align,
          justify,
        }),
        className,
      )}
      style={getGridStyle({
        autoFit,
        minItemWidth,
        cols,
        style,
      })}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Élément de la grille.
 */
function Item({
  children,
  className,
  span = 1,
  order,
  hidden = false,
  style,
  ...props
}: GridItemProps) {
  return (
    <div
      className={cn(
        gridItemVariants(),
        hidden && "hidden",
        className,
      )}
      style={getItemStyle({
        span,
        order,
        style,
      })}
      {...props}
    >
      {children}
    </div>
  );
}

export const Grid = Object.assign(Root, {
  Item,
});