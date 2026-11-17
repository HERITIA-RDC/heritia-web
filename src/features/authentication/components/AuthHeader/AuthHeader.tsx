import {
  ArrowLeft,
} from "lucide-react";

import heritiaLogo from "@/assets/images/logo-Herita2.png";
import { cn } from "@/shared/utils/cn";

interface AuthHeaderProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  showLogo?: boolean;
  showBackButton?: boolean;
  onBack?: () => void;
  backLabel?: string;
  step?: number;
  totalSteps?: number;
  className?: string;
  [key: string]: unknown;
}

export function AuthHeader({
  title,
  subtitle,
  eyebrow,
  showLogo = true,
  showBackButton = false,
  onBack,
  backLabel = "Retour",
  step,
  totalSteps,
  className,
}: AuthHeaderProps) {
  return (
    <header
      className={cn(
        "w-full px-8 pb-4 pt-8",
        className,
      )}
    >
      {/* ================================================
          TOP ROW
      ================================================= */}

      <div className="flex items-center justify-between">
        {/* Logo */}

        {showLogo ? (
          <div className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 p-1">
              <img
                src={heritiaLogo}
                alt=""
                className="h-full w-full object-contain brightness-0 invert"
              />
            </span>
            <span className="text-sm font-bold uppercase tracking-tight text-slate-900">
              HERITIA
            </span>
          </div>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-3">
          {step !== undefined &&
            totalSteps !== undefined &&
            totalSteps > 0 && (
              <div
                className="hidden items-center gap-2 md:flex"
                aria-label={`Étape ${step} sur ${totalSteps}`}
              >
                {Array.from({ length: totalSteps }, (_, index) => (
                  <span
                    key={index}
                    className={cn(
                      "h-1 w-8 rounded-full",
                      index < step ? "bg-emerald-700" : "bg-slate-100",
                    )}
                  />
                ))}
              </div>
            )}

          {showBackButton && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{backLabel}</span>
            </button>
          )}
          </div>
      </div>

      {/* ================================================
          TITLE
      ================================================= */}

      {(eyebrow || title || subtitle) && (
        <div className="mt-6">
          {eyebrow && (
            <p
              className="
                mb-2
                text-xs
                font-semibold
                uppercase
                tracking-[0.16em]
                text-emerald-700
              "
            >
              {eyebrow}
            </p>
          )}

          {title && (
            <h1
              className="
                text-2xl
                font-bold
                tracking-tight
                text-slate-950

                sm:text-3xl
              "
            >
              {title}
            </h1>
          )}

          {subtitle && (
            <p
              className="
                mt-3
                max-w-xl
                text-sm
                leading-6
                text-slate-500
              "
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
    </header>
  );
}
