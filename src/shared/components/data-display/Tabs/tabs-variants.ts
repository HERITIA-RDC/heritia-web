import { cva } from "class-variance-authority";

/**
 * Variantes de la liste des onglets.
 */
export const tabsListVariants = cva(
  [
    "inline-flex",
    "items-center",
    "gap-1",
    "rounded-xl",
    "p-1",
    "transition-all",
  ].join(" "),
  {
    variants: {
      variant: {
        line: "border-b border-slate-200 rounded-none p-0 gap-6",

        pill: "bg-slate-100",

        underline: "border-b border-slate-200 rounded-none p-0 gap-6",
      },

      size: {
        sm: "h-9",

        md: "h-11",

        lg: "h-12",
      },
    },

    defaultVariants: {
      variant: "pill",
      size: "md",
    },
  }
);

/**
 * Variantes des boutons d'onglets.
 */
export const tabsTriggerVariants = cva(
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-2",
    "whitespace-nowrap",
    "font-medium",
    "transition-all",
    "duration-200",
    "outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-emerald-500",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "data-[state=active]:shadow-sm",
  ].join(" "),
  {
    variants: {
      variant: {
        pill: [
          "rounded-lg",
          "px-4",
          "py-2",
          "text-slate-600",
          "hover:bg-white",
          "data-[state=active]:bg-white",
          "data-[state=active]:text-slate-900",
        ].join(" "),

        line: [
          "rounded-none",
          "border-b-2",
          "border-transparent",
          "px-1",
          "pb-3",
          "text-slate-500",
          "hover:text-slate-900",
          "data-[state=active]:border-emerald-600",
          "data-[state=active]:text-emerald-700",
        ].join(" "),

        underline: [
          "rounded-none",
          "border-b-2",
          "border-transparent",
          "px-1",
          "pb-3",
          "text-slate-500",
          "hover:text-slate-900",
          "data-[state=active]:border-slate-900",
          "data-[state=active]:text-slate-900",
        ].join(" "),
      },

      size: {
        sm: "text-sm",

        md: "text-sm",

        lg: "text-base",
      },
    },

    defaultVariants: {
      variant: "pill",
      size: "md",
    },
  }
);