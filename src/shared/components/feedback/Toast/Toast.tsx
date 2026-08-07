import {
  CircleAlert,
  Info,
  Sparkles,
  X,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

export type ToastVariant =
  | "success"
  | "info"
  | "warning"
  | "error";

export interface ToastProps {
  variant?: ToastVariant;

  title: string;

  description?: string;

  visible?: boolean;

  onClose?: () => void;

  className?: string;

  duration?: number;

  showProgress?: boolean;
}

const variantConfig = {
  success: {
    icon: Sparkles,
    iconClass:
      "bg-emerald-50 text-emerald-700 border-emerald-100",
    accent: "bg-emerald-500",
    progress: "bg-emerald-500",
    role: "status" as const,
  },

  info: {
    icon: Info,
    iconClass:
      "bg-sky-50 text-sky-700 border-sky-100",
    accent: "bg-sky-500",
    progress: "bg-sky-500",
    role: "status" as const,
  },

  warning: {
    icon: CircleAlert,
    iconClass:
      "bg-amber-50 text-amber-700 border-amber-100",
    accent: "bg-amber-500",
    progress: "bg-amber-500",
    role: "status" as const,
  },

  error: {
    icon: CircleAlert,
    iconClass:
      "bg-red-50 text-red-700 border-red-100",
    accent: "bg-red-500",
    progress: "bg-red-500",
    role: "alert" as const,
  },
};

/**
 * Toast officiel HERITIA.
 *
 * Utilisé pour communiquer les événements importants,
 * découvertes, confirmations et erreurs sans interrompre
 * l'expérience d'exploration.
 */
export function Toast({
  variant = "info",
  title,
  description,
  visible = true,
  onClose,
  className,
  duration = 5000,
  showProgress = true,
}: ToastProps) {
  const config = variantConfig[variant];

  const Icon = config.icon;

  return (
    <div
      role={config.role}
      aria-live={variant === "error" ? "assertive" : "polite"}
      className={cn(
        `
        pointer-events-auto
        relative
        w-full
        max-w-sm

        overflow-hidden

        rounded-2xl

        border
        border-slate-200/80

        bg-white/95

        shadow-[0_18px_50px_rgba(15,23,42,0.14)]

        backdrop-blur-xl

        transition-all
        duration-300
        `,

        visible
          ? `
            translate-y-0
            scale-100
            opacity-100
          `
          : `
            translate-y-2
            scale-[0.98]
            opacity-0
          `,

        className,
      )}
    >
      {/* =====================================================
          ACCENT
      ====================================================== */}

      <div
        aria-hidden="true"
        className={cn(
          `
          absolute
          left-0
          top-0
          h-full
          w-1
          `,
          config.accent,
        )}
      />

      <div className="flex gap-3 p-4 pl-5">
        {/* =====================================================
            ICON
        ====================================================== */}

        <div
          className={cn(
            `
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center

            rounded-xl

            border
            `,
            config.iconClass,
          )}
        >
          <Icon
            className="h-5 w-5"
            strokeWidth={1.8}
          />
        </div>

        {/* =====================================================
            CONTENT
        ====================================================== */}

        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className="
                  truncate
                  text-sm
                  font-bold
                  text-slate-900
                "
              >
                {title}
              </h3>

              {description && (
                <p
                  className="
                    mt-1
                    text-sm
                    leading-5
                    text-slate-500
                  "
                >
                  {description}
                </p>
              )}
            </div>

            {/* =================================================
                CLOSE
            ================================================== */}

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la notification"
                className="
                  flex
                  h-7
                  w-7
                  shrink-0
                  items-center
                  justify-center

                  rounded-lg

                  text-slate-400

                  transition-colors
                  duration-200

                  hover:bg-slate-100
                  hover:text-slate-700

                  focus:outline-none
                  focus:ring-2
                  focus:ring-emerald-500/30
                "
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* ===================================================
              HERITIA SIGNATURE
          ==================================================== */}

          <div
            className="
              mt-2.5
              flex
              items-center
              gap-2
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px
                w-5
                bg-slate-200
              "
            />

            <span
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-slate-400
              "
            >
              HERITIA
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================
          AUTO DISMISS PROGRESS
      ====================================================== */}

      {showProgress &&
        duration > 0 &&
        visible && (
          <div
            aria-hidden="true"
            className="
              absolute
              bottom-0
              left-0
              h-0.5
              w-full
              bg-slate-100
            "
          >
            <div
              className={cn(
                `
                h-full
                origin-left
                animate-[toast-progress_linear_forwards]
                `,
                config.progress,
              )}
              style={{
                animationDuration: `${duration}ms`,
              }}
            />
          </div>
        )}
    </div>
  );
}