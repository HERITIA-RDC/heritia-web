import { cva } from "class-variance-authority";

/**
 * Variantes officielles du champ de saisie HERITIA.
 */
export const inputVariants = cva(
  [
    "w-full",
    "rounded-[10px]",
    "border",
    "bg-white",
    "transition-all",
    "duration-200",
    "outline-none",
    "placeholder:text-slate-400",
    "disabled:cursor-not-allowed",
    "disabled:opacity-60",
    "focus-visible:border-emerald-600",
    "focus-visible:ring-4",
    "focus-visible:ring-emerald-100/80",
  ].join(" "),
  {
    variants: {
      state: {
        default:
          "border-slate-300 focus:border-emerald-600",

        error:
          "border-red-500 focus:border-red-500",

        success:
          "border-green-600 focus:border-green-600",
      },

      size: {
        sm: "h-10 px-3 text-sm",

        md: "h-11 px-4 text-sm",

        lg: "h-12 px-5 text-base",
      },
       rounded: {

        default: "rounded-[10px]",

        pill: "rounded-full",

    },
    },

    defaultVariants: {
      state: "default",
      size: "md",
      rounded: "default",
    },
  }
);
