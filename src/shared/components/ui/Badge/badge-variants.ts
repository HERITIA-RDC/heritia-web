import { cva } from "class-variance-authority";

/**
 * Variantes officielles du composant Badge.
 *
 * Toutes les variantes spécialisées (AchievementBadge,
 * RegionBadge, TimelineBadge, etc.) utilisent ce fichier.
 */
export const badgeVariants = cva(
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-1.5",
    "whitespace-nowrap",
    "font-semibold",
    "transition-all",
    "duration-200",
    "select-none",
    "border",
  ].join(" "),
  {
    variants: {
      /**
       * Palette officielle HERITIA.
       */
      variant: {
        neutral:
          "bg-slate-100 text-slate-700 border-slate-200",

        heritage:
          "bg-amber-50 text-amber-800 border-amber-200",

        culture:
          "bg-violet-50 text-violet-700 border-violet-200",

        history:
          "bg-stone-100 text-stone-700 border-stone-300",

        kingdom:
          "bg-blue-50 text-blue-700 border-blue-200",

        province:
          "bg-emerald-50 text-emerald-700 border-emerald-200",

        nature:
          "bg-green-50 text-green-700 border-green-200",

        museum:
          "bg-orange-50 text-orange-700 border-orange-200",

        expedition:
          "bg-yellow-50 text-yellow-700 border-yellow-200",

        community:
          "bg-cyan-50 text-cyan-700 border-cyan-200",

        guardian:
          "bg-indigo-50 text-indigo-700 border-indigo-200",

        ai:
          "bg-sky-50 text-sky-700 border-sky-200",

        success:
          "bg-emerald-100 text-emerald-800 border-emerald-300",

        warning:
          "bg-amber-100 text-amber-800 border-amber-300",

        danger:
          "bg-red-100 text-red-700 border-red-300",

        rare:
          "bg-blue-100 text-blue-800 border-blue-300",

        epic:
          "bg-purple-100 text-purple-800 border-purple-300",

        legendary:
          [
            "text-white",
            "border-yellow-400",
            "bg-gradient-to-r",
            "from-yellow-500",
            "to-orange-500",
          ].join(" "),

        mythical:
          [
            "text-white",
            "border-fuchsia-500",
            "bg-gradient-to-r",
            "from-fuchsia-600",
            "via-violet-600",
            "to-blue-600",
          ].join(" "),
      },

      /**
       * Taille.
       */
      size: {
        tiny: "h-5 px-2 text-[10px]",

        sm: "h-6 px-2.5 text-xs",

        md: "h-8 px-3 text-sm",

        lg: "h-10 px-4 text-base",

        xl: "h-12 px-5 text-lg",
      },

      /**
       * Forme.
       */
      shape: {
        default: "rounded-lg",

        pill: "rounded-full",

        square: "rounded-md",

        hexagon: "[clip-path:polygon(8%_0%,92%_0%,100%_50%,92%_100%,8%_100%,0%_50%)]",

        ribbon:
          "rounded-md before:absolute before:left-0 before:top-0",

        ticket:
          "rounded-lg [mask-image:radial-gradient(circle_at_left,transparent_6px,#000_7px)]",
      },

      /**
       * Ombre.
       */
      shadow: {
        true: "shadow-md",

        false: "",
      },

      /**
       * Halo lumineux.
       */
      glow: {
        true: "ring-2 ring-offset-1 ring-current/20",

        false: "",
      },
    },

    defaultVariants: {
      variant: "neutral",
      size: "md",
      shape: "pill",
      shadow: false,
      glow: false,
    },
  }
);