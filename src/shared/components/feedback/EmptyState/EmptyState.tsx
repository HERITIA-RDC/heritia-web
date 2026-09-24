import heritiaSignature from "@/assets/images/logo-Herita2.png";
import { Compass, LockKeyhole, SearchX, type LucideIcon } from "lucide-react";

import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

interface EmptyStateAction {
  label: string;
  onClick: () => void;
  icon?: LucideIcon;
}

interface EmptyStateProps {
  icon?: LucideIcon;

  eyebrow?: string;

  title: string;

  description?: string;

  action?: EmptyStateAction;

  secondaryAction?: EmptyStateAction;

  variant?: "default" | "search" | "locked";

  compact?: boolean;

  className?: string;
}

const variantConfig = {
  default: {
    icon: Compass,
    eyebrow: "FRAGMENT INCONNU",
    accent: "emerald",
  },

  search: {
    icon: SearchX,
    eyebrow: "AUCUNE TRACE TROUVÉE",
    accent: "slate",
  },

  locked: {
    icon: LockKeyhole,
    eyebrow: "FRAGMENT VERROUILLÉ",
    accent: "amber",
  },
} as const;

/**
 * État vide officiel HERITIA.
 *
 * L'EmptyState ne représente pas simplement une absence
 * de contenu. Il doit donner l'impression qu'un fragment
 * de mémoire reste encore à découvrir.
 */
export function EmptyState({
  icon,
  eyebrow,
  title,
  description,
  action,
  secondaryAction,
  variant = "default",
  compact = false,
  className,
}: EmptyStateProps) {
  const config = variantConfig[variant];

  const Icon = icon ?? config.icon;

  const ActionIcon = action?.icon;
  const SecondaryIcon = secondaryAction?.icon;

  const accentClasses = {
    emerald: {
      compact: "border-emerald-100 bg-emerald-50/60",
      glow: "bg-emerald-400/10",
      iconBox: "border-emerald-200/80 bg-emerald-50 text-emerald-700",
      line: "bg-emerald-500",
      dot: "bg-emerald-500",
      eyebrow: "text-emerald-700",
    },

    slate: {
      compact: "border-slate-200 bg-slate-50/80",
      glow: "bg-slate-400/10",
      iconBox: "border-slate-200 bg-slate-50 text-slate-600",
      line: "bg-slate-400",
      dot: "bg-slate-400",
      eyebrow: "text-slate-500",
    },

    amber: {
      compact: "border-amber-200 bg-amber-50/80",
      glow: "bg-amber-400/10",
      iconBox: "border-amber-200/80 bg-amber-50 text-amber-700",
      line: "bg-amber-500",
      dot: "bg-amber-500",
      eyebrow: "text-amber-700",
    },
  }[config.accent];

  if (compact) {
    return (
      <div
        aria-live="polite"
        className={cn(
          "flex min-w-0 items-start gap-3 rounded-xl border px-4 py-3 text-left",
          accentClasses.compact,
          className,
        )}
      >
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
            accentClasses.iconBox,
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p
            className={cn(
              "text-[10px] font-bold uppercase tracking-[.18em]",
              accentClasses.eyebrow,
            )}
          >
            {eyebrow ?? config.eyebrow}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-slate-900">{title}</p>
          {description && (
            <p className="mt-1 text-xs leading-5 text-slate-600">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <section
      aria-live="polite"
      className={cn(
        `
        relative
        flex
        min-h-80
        w-full
        items-center
        justify-center
        overflow-hidden

        px-6
        py-14
        text-center

        isolation-auto
        `,
        className,
      )}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className={cn(
          `
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-64
          w-64
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          blur-3xl
          `,
          accentClasses.glow,
        )}
      />

      {/* Decorative orbit */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-52
          w-52
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-slate-200/70
          opacity-70
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-36
          w-36
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-dashed
          border-slate-200/70
          opacity-60
        "
      />

      {/* Main content */}
      <div className="relative z-10 flex max-w-lg flex-col items-center">
        {/* Eyebrow */}
        <div
          className={cn(
            `
            mb-5
            flex
            items-center
            gap-2

            text-[10px]
            font-bold
            uppercase
            tracking-[0.22em]
            `,
            accentClasses.eyebrow,
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", accentClasses.dot)} />

          <span>{eyebrow ?? config.eyebrow}</span>

          <span className={cn("h-px w-8", accentClasses.line)} />
        </div>

        {/* Artifact */}
        <div className="relative mb-7">
          {/* Outer marker */}
          <div
            aria-hidden="true"
            className="
              absolute
              -inset-3
              rounded-[1.75rem]
              border
              border-slate-200/50
            "
          />

          {/* Corner markers */}
          <span
            aria-hidden="true"
            className="
              absolute
              -left-2
              -top-2
              h-2
              w-2
              border-l
              border-t
              border-slate-300
            "
          />

          <span
            aria-hidden="true"
            className="
              absolute
              -bottom-2
              -right-2
              h-2
              w-2
              border-b
              border-r
              border-slate-300
            "
          />

          <div
            className={cn(
              `
              relative
              flex
              h-20
              w-20
              items-center
              justify-center

              rounded-[1.5rem]

              border

              shadow-[0_16px_40px_rgba(15,23,42,0.08)]

              transition-transform
              duration-500

              hover:scale-105
              `,
              accentClasses.iconBox,
            )}
          >
            <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />

            {/* Small discovery marker */}
            <span
              aria-hidden="true"
              className="
                absolute
                -right-1
                -top-1
                flex
                h-5
                w-5
                items-center
                justify-center
                rounded-full
                border
                border-white
                bg-white
                shadow-sm
              "
            >
              <img
                src={heritiaSignature}
                alt=""
                width={1024}
                height={1024}
                className="h-4 w-4 object-contain"
              />
            </span>
          </div>
        </div>

        {/* Title */}
        <h2
          className="
            max-w-md

            text-xl
            font-bold
            tracking-tight
            text-slate-900

            sm:text-2xl
          "
        >
          {title}
        </h2>

        {/* Description */}
        {description && (
          <p
            className="
              mt-3
              max-w-md

              text-sm
              leading-7

              text-slate-500
            "
          >
            {description}
          </p>
        )}

        {/* Actions */}
        {(action || secondaryAction) && (
          <div
            className="
              mt-7
              flex
              flex-wrap
              items-center
              justify-center
              gap-2.5
            "
          >
            {action && (
              <Button
                rounded="pill"
                onClick={action.onClick}
                leftIcon={ActionIcon ? <ActionIcon size={16} /> : undefined}
              >
                {action.label}
              </Button>
            )}

            {secondaryAction && (
              <Button
                variant="ghost"
                rounded="pill"
                onClick={secondaryAction.onClick}
                leftIcon={
                  SecondaryIcon ? <SecondaryIcon size={16} /> : undefined
                }
              >
                {secondaryAction.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Empty state spécialisé pour les recherches.
 */
export function SearchEmptyState({
  query,
  onReset,
}: {
  query?: string;
  onReset?: () => void;
}) {
  return (
    <EmptyState
      icon={SearchX}
      variant="search"
      title="Aucune trace retrouvée"
      description={
        query
          ? `La mémoire d'HERITIA ne contient aucun fragment correspondant à « ${query} ».`
          : "Aucun fragment de mémoire ne correspond à votre recherche."
      }
      action={
        onReset
          ? {
              label: "Nouvelle recherche",
              onClick: onReset,
              icon: SearchX,
            }
          : undefined
      }
    />
  );
}
