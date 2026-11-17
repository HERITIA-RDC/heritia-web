import {
  Check,
  Circle,
  Compass,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

export type TimelineStatus =
  | "completed"
  | "current"
  | "upcoming"
  | "locked";

export interface TimelineProps {
  children: React.ReactNode;

  className?: string;
}

export interface TimelineItemProps {
  date?: string;

  title: string;

  description?: string;

  category?: string;

  status?: TimelineStatus;

  icon?: React.ReactNode;

  children?: React.ReactNode;

  className?: string;
}

export function Timeline({
  children,
  className,
}: TimelineProps) {
  return (
    <div
      className={cn(
        `
        relative
        w-full

        py-2
        `,
        className,
      )}
    >
      {children}
    </div>
  );
}

export function TimelineItem({
  date,
  title,
  description,
  category,
  status = "upcoming",
  icon,
  children,
  className,
}: TimelineItemProps) {
  const isCompleted =
    status === "completed";

  const isCurrent =
    status === "current";

  const isLocked =
    status === "locked";

  return (
    <article
      className={cn(
        `
        group

        relative

        grid
        grid-cols-[2.75rem_minmax(0,1fr)]

        gap-4

        pb-10

        last:pb-0

        sm:grid-cols-[7rem_2.75rem_minmax(0,1fr)]
        `,
        className,
      )}
    >
      {/* =====================================================
          DATE — DESKTOP
      ====================================================== */}

      <div
        className="
          hidden
          pt-2

          text-right

          sm:block
        "
      >
        {date && (
          <span
            className="
              text-sm
              font-semibold
              text-slate-500

              transition-colors
              duration-300

              group-hover:text-emerald-700
            "
          >
            {date}
          </span>
        )}
      </div>

      {/* =====================================================
          TIMELINE AXIS
      ====================================================== */}

      <div
        className="
          relative
          flex
          justify-center
        "
      >
        {/* Connecting line */}

        <span
          aria-hidden="true"
          className="
            absolute
            left-1/2
            top-0
            h-full
            w-px

            -translate-x-1/2

            bg-slate-200

            group-last:hidden
          "
        />

        {/* Progress glow */}

        {isCurrent && (
          <span
            aria-hidden="true"
            className="
              absolute
              left-1/2
              top-0

              h-16
              w-1

              -translate-x-1/2

              rounded-full

              bg-emerald-400/30

              blur-sm
            "
          />
        )}

        {/* Node */}

        <span
          className={cn(
            `
            relative
            z-10

            mt-1

            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center

            rounded-2xl

            border

            bg-white

            shadow-sm

            transition-all
            duration-300

            group-hover:scale-105
            `,
            isCompleted &&
              `
              border-emerald-200
              bg-emerald-50
              text-emerald-700
              `,
            isCurrent &&
              `
              border-emerald-300
              bg-emerald-600
              text-white

              shadow-[0_0_0_5px_rgba(16,185,129,0.10)]
              `,
            status === "upcoming" &&
              `
              border-slate-200
              text-slate-400
              `,
            isLocked &&
              `
              border-slate-200
              bg-slate-50
              text-slate-300
              `,
          )}
        >
          {icon ??
            (isCompleted ? (
              <Check className="h-5 w-5" />
            ) : isCurrent ? (
              <Compass className="h-5 w-5" />
            ) : isLocked ? (
              <LockKeyhole className="h-4 w-4" />
            ) : (
              <Circle className="h-3 w-3 fill-current" />
            ))}
        </span>
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div
        className={cn(
          `
          min-w-0

          rounded-2xl

          border
          border-transparent

          p-4

          transition-all
          duration-300

          group-hover:border-slate-200
          group-hover:bg-white
          group-hover:shadow-sm
          `,
          isCurrent &&
            `
            border-emerald-100
            bg-emerald-50/40
            `,
          isLocked &&
            "opacity-60",
        )}
      >
        {/* Mobile date */}

        {date && (
          <div
            className="
              mb-2

              flex
              items-center
              gap-2

              sm:hidden
            "
          >
            <span
              className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.12em]
                text-slate-400
              "
            >
              {date}
            </span>
          </div>
        )}

        {/* Category */}

        {category && (
          <div
            className="
              mb-2

              flex
              items-center
              gap-2
            "
          >
            <Sparkles
              className="
                h-3.5
                w-3.5
                text-emerald-600
              "
            />

            <span
              className="
                text-[11px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-emerald-700
              "
            >
              {category}
            </span>
          </div>
        )}

        {/* Title */}

        <h3
          className={cn(
            `
            text-base
            font-bold
            tracking-tight

            text-slate-900

            transition-colors
            duration-300
            `,
            isCurrent &&
              "text-emerald-900",
          )}
        >
          {title}
        </h3>

        {/* Description */}

        {description && (
          <p
            className="
              mt-2

              max-w-2xl

              text-sm
              leading-6
              text-slate-500
            "
          >
            {description}
          </p>
        )}

        {/* Additional content */}

        {children && (
          <div className="mt-4">
            {children}
          </div>
        )}

        {/* Current indicator */}

        {isCurrent && (
          <div
            className="
              mt-4

              inline-flex
              items-center
              gap-2

              rounded-full

              bg-emerald-100

              px-3
              py-1.5

              text-xs
              font-semibold
              text-emerald-700
            "
          >
            <span
              className="
                h-1.5
                w-1.5
                animate-pulse
                motion-reduce:animate-none
                rounded-full
                bg-emerald-500
              "
            />

            Vous êtes ici
          </div>
        )}

        {/* Locked indicator */}

        {isLocked && (
          <div
            className="
              mt-4

              inline-flex
              items-center
              gap-2

              rounded-full

              bg-slate-100

              px-3
              py-1.5

              text-xs
              font-medium
              text-slate-400
            "
          >
            <LockKeyhole className="h-3.5 w-3.5" />

            Fragment verrouillé
          </div>
        )}
      </div>
    </article>
  );
}
