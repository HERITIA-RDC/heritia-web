import {
  Compass,
  LoaderCircle,
  Sparkles,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

export type LoaderVariant =
  | "default"
  | "compact"
  | "fullscreen"
  | "inline";

interface LoaderProps {
  variant?: LoaderVariant;

  label?: string;

  className?: string;

  showLabel?: boolean;
}

/**
 * Loader officiel HERITIA.
 *
 * L'objectif n'est pas simplement d'indiquer qu'une
 * opération est en cours, mais de conserver l'ambiance
 * d'exploration et de découverte de la plateforme.
 */
export function Loader({
  variant = "default",
  label = "La mémoire se révèle…",
  className,
  showLabel = true,
}: LoaderProps) {
  if (variant === "fullscreen") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label={label}
        className={cn(
          `
          fixed
          inset-0
          z-100

          flex
          min-h-screen
          items-center
          justify-center

          bg-white
          `,
          className,
        )}
      >
        <LoaderContent
          label={label}
          showLabel={showLabel}
          large
        />
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label={label}
        className={cn(
          `
          inline-flex
          items-center
          gap-2
          `,
          className,
        )}
      >
        <LoaderCircle
          className="
            h-4
            w-4
            animate-spin
            motion-reduce:animate-none
            text-emerald-600
          "
          strokeWidth={1.8}
        />

        {showLabel && (
          <span
            className="
              text-sm
              text-slate-500
            "
          >
            {label}
          </span>
        )}
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label={label}
        className={cn(
          `
          flex
          items-center
          justify-center
          p-4
          `,
          className,
        )}
      >
        <div className="relative flex h-10 w-10 items-center justify-center">
          <span
            aria-hidden="true"
            className="
              absolute
              inset-0
              rounded-full
              border
              border-slate-200
            "
          />

          <span
            aria-hidden="true"
            className="
              absolute
              inset-0
              animate-spin
              motion-reduce:animate-none
              rounded-full
              border-2
              border-transparent
              border-t-emerald-600
            "
          />

          <Compass
            className="
              h-4
              w-4
              text-emerald-700
            "
            strokeWidth={1.6}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn(
        `
        flex
        w-full
        items-center
        justify-center
        px-6
        py-12
        `,
        className,
      )}
    >
      <LoaderContent
        label={label}
        showLabel={showLabel}
      />
    </div>
  );
}

interface LoaderContentProps {
  label: string;

  showLabel: boolean;

  large?: boolean;
}

function LoaderContent({
  label,
  showLabel,
  large = false,
}: LoaderContentProps) {
  return (
    <div
      className={cn(
        `
        flex
        flex-col
        items-center
        text-center
        `,
        large ? "gap-6" : "gap-4",
      )}
    >
      {/* =====================================================
          MEMORY ARTIFACT
      ====================================================== */}

      <div
        className={cn(
          `
          relative
          flex
          items-center
          justify-center
          `,
          large
            ? "h-28 w-28"
            : "h-20 w-20",
        )}
      >
        {/* Ambient glow */}

        <div
          aria-hidden="true"
          className="
            absolute
            inset-1
            rounded-full
            bg-emerald-400/10
            blur-2xl
          "
        />

        {/* Outer orbit */}

        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            rounded-full
            border
            border-slate-200/80
          "
        />

        {/* Rotating dashed orbit */}

        <div
          aria-hidden="true"
          className="
            absolute
            -inset-2
            animate-[spin_5s_linear_infinite]
            motion-reduce:animate-none
            rounded-full
            border
            border-dashed
            border-emerald-200
          "
        />

        {/* Inner ring */}

        <div
          aria-hidden="true"
          className="
            absolute
            inset-3
            animate-[spin_3s_linear_infinite_reverse]
            motion-reduce:animate-none
            rounded-full
            border
            border-slate-200
          "
        />

        {/* Central artifact */}

        <div
          className={cn(
            `
            relative
            flex
            items-center
            justify-center

            rounded-[1.25rem]

            border
            border-emerald-200/80

            bg-emerald-50

            shadow-[0_12px_30px_rgba(16,185,129,0.10)]

            `,
            large
              ? "h-16 w-16"
              : "h-12 w-12",
          )}
        >
          <Compass
            className={cn(
              `
              text-emerald-700
              animate-pulse
              motion-reduce:animate-none
              `,
              large
                ? "h-7 w-7"
                : "h-5 w-5",
            )}
            strokeWidth={1.5}
          />
        </div>

        {/* Discovery marker */}

        <div
          aria-hidden="true"
          className="
            absolute
            right-0
            top-1
            flex
            h-6
            w-6
            items-center
            justify-center
            rounded-full
            border
            border-white
            bg-white
            shadow-sm
          "
        >
          <Sparkles
            className="
              h-3
              w-3
              text-amber-500
            "
            strokeWidth={1.8}
          />
        </div>

        {/* Orbiting point */}

        <span
          aria-hidden="true"
          className="
            absolute
            left-1/2
            top-0
            h-1.5
            w-1.5
            -translate-x-1/2
            rounded-full
            bg-emerald-500
            shadow-[0_0_10px_rgba(16,185,129,0.5)]
          "
        />
      </div>

      {/* =====================================================
          TEXT
      ====================================================== */}

      {showLabel && (
        <div className="flex flex-col items-center">
          <p
            className={cn(
              `
              font-semibold
              tracking-tight
              text-slate-800
              `,
              large
                ? "text-base"
                : "text-sm",
            )}
          >
            {label}
          </p>

          <div
            className="
              mt-2
              flex
              items-center
              gap-2
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px
                w-6
                bg-slate-200
              "
            />

            <span
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-slate-400
              "
            >
              HERITIA
            </span>

            <span
              aria-hidden="true"
              className="
                h-px
                w-6
                bg-slate-200
              "
            />
          </div>
        </div>
      )}
    </div>
  );
}
