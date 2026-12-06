import { cva } from "class-variance-authority";

export const textareaVariants = cva(
  [
    "w-full",
    "rounded-xl",
    "border",
    "bg-white",
    "px-4",
    "py-3",
    "text-sm",
    "text-slate-900",
    "placeholder:text-slate-400",
    "transition-all",
    "duration-200",
    "outline-none",
    "disabled:cursor-not-allowed",
    "disabled:opacity-60",
    "focus-visible:ring-2",
    "focus-visible:ring-primary/20",
    "focus-visible:border-primary",
  ],
  {
    variants: {
      variant: {
        default: "border-slate-300",

        filled:
          "border-transparent bg-slate-100",

        ghost:
          "border-transparent bg-transparent",
      },

      size: {
        sm: "min-h-[96px] text-sm",

        md: "min-h-[120px] text-base",

        lg: "min-h-[160px] text-lg",
      },

      rounded: {
        default: "rounded-xl",

        pill: "rounded-3xl",
      },

      resize: {
        none: "resize-none",

        vertical: "resize-y",

        horizontal: "resize-x",

        both: "resize",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "md",
      rounded: "default",
      resize: "vertical",
    },
  },
);