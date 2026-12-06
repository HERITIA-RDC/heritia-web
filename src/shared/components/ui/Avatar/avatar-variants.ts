import { cva } from "class-variance-authority";

/**
 * Variantes officielles du composant Avatar.
 */
export const avatarVariants = cva(
  [
    "relative",
    "inline-flex",
    "items-center",
    "justify-center",
    "overflow-hidden",
    "font-semibold",
    "select-none",
    "shrink-0",
    "transition-all",
    "duration-200",
  ].join(" "),
  {
    variants: {
      /**
       * Taille de l'avatar.
       */
      size: {
        tiny: "h-6 w-6 text-[10px]",
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-14 w-14 text-base",
        xl: "h-20 w-20 text-xl",
      },

      /**
       * Forme.
       */
      shape: {
        circle: "rounded-full",
        rounded: "rounded-xl",
        square: "rounded-md",
      },

      /**
       * Style visuel.
       */
      variant: {
        solid:
          "bg-emerald-600 text-white",

        soft:
          "bg-slate-100 text-slate-700",

        outlined:
          "border-2 border-slate-300 bg-white text-slate-700",
      },
    },

    defaultVariants: {
      size: "md",
      shape: "circle",
      variant: "soft",
    },
  }
);