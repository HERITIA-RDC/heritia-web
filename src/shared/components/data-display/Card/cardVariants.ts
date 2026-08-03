import { cva } from "class-variance-authority";

/**
 * Variantes officielles des cartes HERITIA.
 */
export const cardVariants = cva(
  [
    "bg-white",
    "border",
    "border-slate-200",
    "transition-all",
    "duration-200",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "",

        outlined: "shadow-none",

        elevated:
          "shadow-md",

        interactive:
          "shadow-sm hover:-translate-y-1 hover:shadow-lg cursor-pointer",

        glass:
          "bg-white/70 backdrop-blur-lg",
      },

      padding: {
        none: "p-0",

        sm: "p-4",

        md: "p-6",

        lg: "p-8",
      },

      rounded: {
        default: "rounded-xl",

        xl: "rounded-3xl",
      },
    },

    defaultVariants: {
      variant: "default",
      padding: "md",
      rounded: "xl",
    },
  }
);