import { cva } from "class-variance-authority";

/**
 * Variantes officielles du bouton HERITIA.
 */
export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-full",
    "font-medium",
    "transition-all duration-200",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-emerald-600",
    "focus-visible:ring-offset-2",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "select-none",
    "cursor-pointer",
    "whitespace-nowrap",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-emerald-700 text-white hover:bg-emerald-800",

        secondary:
          "bg-slate-100 text-slate-900 hover:bg-slate-200",

        outline:
          "border border-slate-300 bg-transparent hover:bg-slate-100",

        ghost:
          "bg-transparent hover:bg-slate-100",

        link:
          "bg-transparent underline-offset-4 hover:underline",

        destructive:
          "bg-red-600 text-white hover:bg-red-700",

        success:
          "bg-green-600 text-white hover:bg-green-700",
      },

      size: {
        sm: "h-8 px-3 text-sm",

        md: "h-10 px-5 text-sm",

        lg: "h-10 px-5 text-base",

        icon: "h-10 w-10",
     },
      rounded: {
         default: "rounded-lg",
         pill: "rounded-full",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
      rounded: "default",
    },
  }
);
