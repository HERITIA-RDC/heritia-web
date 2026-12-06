import { useEffect, useState } from "react";

import { cn } from "@/shared/utils/cn";

export type ToastVariant = "success" | "info" | "warning" | "error";

export interface ToastProps {
  variant?: ToastVariant;
  title: string;
  description?: string;
  visible?: boolean;
  onClose?: () => void;
  className?: string;
  order?: number;
  /** Conservé pour la compatibilité de l’API. La durée est gérée par le provider. */
  duration?: number;
  /** Conservé pour la compatibilité de l’API. Les Toasts n’affichent plus de progression. */
  showProgress?: boolean;
}

const variantConfig = {
  success: {
    surface: "border-emerald-200 bg-emerald-50/95 text-[var(--heritia-blue)]",
    description: "text-emerald-800",
    role: "status" as const,
  },
  info: {
    surface: "border-slate-200 bg-slate-50/95 text-slate-900",
    description: "text-slate-600",
    role: "status" as const,
  },
  warning: {
    surface: "border-amber-200 bg-amber-50/95 text-amber-950",
    description: "text-amber-800",
    role: "status" as const,
  },
  error: {
    surface: "border-red-200 bg-red-50/95 text-red-950",
    description: "text-red-800",
    role: "alert" as const,
  },
};

/** Toast temporaire HERITIA, compact et sans élément décoratif. */
export function Toast({
  variant = "info",
  title,
  description,
  visible = true,
  onClose,
  className,
  order = 0,
}: ToastProps) {
  const [entered, setEntered] = useState(false);
  const config = variantConfig[variant];
  const shown = visible && entered;

  useEffect(() => {
    if (!visible) return;

    const frame = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(frame);
  }, [visible]);

  return (
    <div
      role={config.role}
      aria-live={variant === "error" ? "assertive" : "polite"}
      aria-atomic="true"
      style={{
        transitionDelay: visible ? `${Math.min(order, 3) * 80}ms` : "0ms",
      }}
      className={cn(
        "pointer-events-auto w-full max-w-sm rounded-lg border px-3.5 py-3",
        "transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)]",
        "motion-reduce:translate-y-0 motion-reduce:transition-none",
        visible ? "duration-[340ms]" : "duration-[240ms]",
        config.surface,
        shown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2.5 opacity-0",
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-semibold leading-5">{title}</p>
          {description && (
            <p
              className={cn(
                "mt-0.5 break-words text-xs leading-5",
                config.description,
              )}
            >
              {description}
            </p>
          )}
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la notification"
            className={cn(
              "-mr-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
              "text-lg font-normal leading-none opacity-55 transition-colors duration-200",
              "hover:bg-black/5 hover:opacity-90",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-1",
              "motion-reduce:transition-none",
            )}
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>
    </div>
  );
}
