import { cva } from "class-variance-authority";

/**
 * Variantes officielles du composant Alert.
 */
export const alertVariants = cva(
  [
    "relative",
    "flex",
    "w-full",
    "items-start",
    "gap-4",
    "rounded-2xl",
    "border",
    "p-4",
    "transition-all",
    "duration-200",
  ].join(" "),
  {
    variants: {
      /**
       * Type d'alerte.
       */
      variant: {
        info: [
          "border-sky-200",
          "bg-sky-50",
          "text-sky-900",
        ].join(" "),

        success: [
          "border-emerald-200",
          "bg-emerald-50",
          "text-emerald-900",
        ].join(" "),

        warning: [
          "border-amber-200",
          "bg-amber-50",
          "text-amber-900",
        ].join(" "),

        danger: [
          "border-red-200",
          "bg-red-50",
          "text-red-900",
        ].join(" "),
      },

      /**
       * Taille.
       */
      size: {
        sm: "p-3",

        md: "p-4",

        lg: "p-5",
      },

      /**
       * Style visuel.
       */
      appearance: {
        soft: "",

        outlined: "bg-transparent border-2",

        filled: [
          "text-white",
          "border-transparent",
        ].join(" "),
      },
    },

    compoundVariants: [
      {
        appearance: "filled",
        variant: "info",
        className: "bg-sky-600",
      },
      {
        appearance: "filled",
        variant: "success",
        className: "bg-emerald-600",
      },
      {
        appearance: "filled",
        variant: "warning",
        className: "bg-amber-500",
      },
      {
        appearance: "filled",
        variant: "danger",
        className: "bg-red-600",
      },
    ],

    defaultVariants: {
      variant: "info",
      size: "md",
      appearance: "soft",
    },
  }
);