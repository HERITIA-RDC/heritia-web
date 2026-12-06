import {
  BookOpen,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button";
import { Badge } from "@/shared/components/ui/Badge";

import { cn } from "@/shared/utils/cn";

interface PassportProps {
  level?: number;

  progress?: number;

  compact?: boolean;

  className?: string;

  onClick?: () => void;
}

/**
 * Bouton officiel du Passeport Culturel HERITIA.
 */
export function Passport({
  level = 1,
  progress = 0,
  compact = false,
  className,
  onClick,
}: PassportProps) {
  return (
    <Button
      variant="ghost"
      rounded="pill"
      onClick={onClick}
      aria-label={`Passeport culturel, niveau ${level}, progression ${progress}%`}
      className={cn(
        `
          relative
          shrink-0

          border
          border-slate-200

          bg-white

          shadow-sm

          transition-all
          duration-200

          hover:border-slate-300
          hover:bg-slate-50
          hover:shadow-md

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-emerald-500
        `,
        compact
          ? `
            h-10
            w-10
            justify-center
            px-0
          `
          : `
            h-11
            gap-3
            px-4
          `,
        className,
      )}
    >
      <BookOpen
        className={cn(
          "shrink-0 text-emerald-700",
          compact
            ? "h-4.5 w-4.5"
            : "h-5 w-5",
        )}
      />

      {!compact && (
        <>
          <div
            className="
              flex
              flex-col
              items-start
              leading-none
            "
          >
            <span className="text-xs text-slate-500">
              Passeport
            </span>

            <span className="font-semibold text-slate-900">
              Niveau {level}
            </span>
          </div>

          <Badge
            variant="success"
            size="sm"
            shape="pill"
          >
            {progress}%
          </Badge>

          <ChevronDown
            className="
              h-4
              w-4
              text-slate-400
            "
          />
        </>
      )}
    </Button>
  );
}