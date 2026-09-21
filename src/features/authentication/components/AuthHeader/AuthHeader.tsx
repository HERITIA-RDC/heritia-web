import {
  ArrowLeft,
} from "lucide-react";

import heritiaLogo from "@/assets/images/logo-Herita-blanc.ico";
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
        "w-full",
        className,
      )}
    >
      {/* ================================================
          TOP ROW
      ================================================= */}

      <div className="flex items-center justify-between lg:pl-2.5 lg:pt-2.5">
        {/* Logo */}

        {showLogo ? (
          <div
            className="
              inline-flex
              items-center
              gap-2.5
            "
          >
            <span
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                bg-emerald-700
                text-white
                shadow-sm
              "
            >
              <img
    src={heritiaLogo}
    alt="HERITIA"
    className="h-6 w-6 object-contain"
  />
            </span>

            <span
              className="
                text-base
                font-bold
                tracking-tight
                text-slate-950
              "
            >
              HERITIA
            </span>
          </div>
        ) : (
          <div />
        )}

        {/* Back */}

        {showBackButton && (
          <button
            type="button"
            onClick={onBack}
            className="
              inline-flex
              items-center
              gap-1.5
              rounded-lg
              px-2
              py-1.5
              text-sm
              font-medium
              text-slate-500
              transition-colors
              hover:bg-slate-100
              hover:text-slate-900
            "
          >
            <ArrowLeft className="h-4 w-4" />

            <span>{backLabel}</span>
          </button>
        )}
      </div>

      {/* ================================================
          PROGRESS
      ================================================= */}

      {step !== undefined &&
        totalSteps !== undefined &&
        totalSteps > 0 && (
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Étape {step} sur {totalSteps}
              </span>

              <span className="text-xs font-medium text-emerald-700">
                {Math.round(
                  (step / totalSteps) * 100,
                )}
                %
              </span>
            </div>

            <div
              className="
                h-1.5
                w-full
                overflow-hidden
                rounded-full
                bg-slate-100
              "
            >
              <div
                className="
                  h-full
                  rounded-full
                  bg-emerald-700
                  transition-all
                  duration-300
                "
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(
                      0,
                      (step / totalSteps) * 100,
                    ),
                  )}%`,
                }}
              />
            </div>
          </div>
        )}

      {/* ================================================
          TITLE
      ================================================= */}

      {(eyebrow || title || subtitle) && (
        <div className="mt-8">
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
