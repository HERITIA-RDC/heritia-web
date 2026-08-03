import { BookOpen, ChevronDown } from "lucide-react";

import { Button } from "@/shared/components/ui/Button";
import { Badge } from "@/shared/components/ui/Badge";

import { cn } from "@/shared/utils/cn";

interface PassportProps {
  level?: number;

  progress?: number;

  className?: string;

  onClick?: () => void;
}

/**
 * Bouton officiel du Passeport Culturel HERITIA.
 */
export function Passport({
  level = 1,
  progress = 0,
  className,
  onClick,
}: PassportProps) {
  return (
    <Button
      variant="ghost"
      rounded="pill"
      onClick={onClick}
      className={cn(
        `
        relative
        h-11
        gap-3
        border
        border-slate-200
        bg-white
        px-4
        shadow-sm
        transition-all
        duration-200

        hover:border-slate-300
        hover:shadow-md
      `,
        className,
      )}
    >
      <BookOpen className="h-5 w-5 text-emerald-700" />

      <div className="flex flex-col items-start leading-none">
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
        className="h-4 w-4 text-slate-400"
      />
    </Button>
  );
}