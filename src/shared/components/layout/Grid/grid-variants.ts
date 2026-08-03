import { cva } from "class-variance-authority";

/**
 * Variantes du conteneur Grid.
 */
export const gridVariants = cva("grid w-full", {
  variants: {
    gap: {
      none: "gap-0",
      xs: "gap-2",
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
      xl: "gap-10",
    },

    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    },

    justify: {
      start: "justify-items-start",
      center: "justify-items-center",
      end: "justify-items-end",
      between: "justify-between",
      around: "justify-around",
      evenly: "justify-evenly",
    },
  },

  defaultVariants: {
    gap: "md",
    align: "stretch",
    justify: "start",
  },
});

/**
 * Variantes des éléments de la grille.
 */
export const gridItemVariants = cva("min-w-0", {
  variants: {},

  defaultVariants: {},
});