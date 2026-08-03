import { cva } from "class-variance-authority";

/**
 * Variantes de la case à cocher.
 */
export const checkboxVariants = cva(
  [
    "peer",
    "flex",
    "items-center",
    "justify-center",
    "rounded-md",
    "border",
    "transition-all",
    "duration-200",
    "outline-none",
    "shrink-0",
    "data-[state=checked]:text-white",
    "data-[state=checked]:border-transparent",
    "focus-visible:ring-2",
    "focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed",
    "disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        primary: [
          "border-slate-300",
          "data-[state=checked]:bg-primary",
          "focus-visible:ring-primary",
        ],

        secondary: [
          "border-slate-300",
          "data-[state=checked]:bg-slate-700",
          "focus-visible:ring-slate-700",
        ],

        success: [
          "border-slate-300",
          "data-[state=checked]:bg-emerald-600",
          "focus-visible:ring-emerald-600",
        ],

        warning: [
          "border-slate-300",
          "data-[state=checked]:bg-amber-500",
          "focus-visible:ring-amber-500",
        ],

        danger: [
          "border-slate-300",
          "data-[state=checked]:bg-red-600",
          "focus-visible:ring-red-600",
        ],
      },

      size: {
        sm: "h-4 w-4",
        md: "h-5 w-5",
        lg: "h-6 w-6",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

/**
 * Variantes de l'icône interne.
 */
export const checkboxIndicatorVariants = cva(
  "flex items-center justify-center",
  {
    variants: {
      size: {
        sm: "h-3 w-3",
        md: "h-4 w-4",
        lg: "h-5 w-5",
      },
    },

    defaultVariants: {
      size: "md",
    },
  },
);