import {
  Compass,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/shared/components/ui/Badge";
import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

interface GuardianProps {
  online?: boolean;

  unreadMessages?: number;

  isThinking?: boolean;

  className?: string;

  onClick?: () => void;

  /**
   * Version compacte utilisée sur mobile et tablette.
   * Affiche uniquement l'icône.
   */
  compact?: boolean;
}

/**
 * Esprit Sage — guide culturel interactif de HERITIA.
 */
export function Guardian({
  online = true,
  unreadMessages = 0,
  isThinking = false,
  className,
  onClick,
  compact = false,
}: GuardianProps) {
  return (
    <Button
      variant="ghost"
      rounded="pill"
      onClick={onClick}
      aria-label="Ouvrir l'Esprit Sage"
      title="Esprit Sage"
      className={cn(
        "relative shrink-0 border border-slate-200 bg-white shadow-sm hover:border-slate-300 hover:bg-slate-50 hover:shadow-md focus-visible:ring-emerald-500",
        compact
          ? `
            h-10
            w-10
            p-0
          `
          : `
            h-11
            gap-2
            px-4
          `,
        className,
      )}
    >
      <div className="relative">
        <Compass
          className={cn(
            "h-5 w-5 transition-colors duration-200",
            online
              ? "text-emerald-600"
              : "text-slate-400",
          )}
        />

        {isThinking && (
          <Sparkles
            className="
              absolute
              -right-2
              -top-2

              h-3
              w-3

              animate-pulse

              text-amber-500
            "
          />
        )}

        {online && (
          <span
            className="
              absolute
              -bottom-0.5
              -right-0.5

              h-2.5
              w-2.5

              rounded-full

              border-2
              border-white

              bg-emerald-500
            "
          />
        )}
      </div>

      {!compact && (
        <>

          {isThinking && (
            <Sparkles
              className="
                h-4
                w-4

                animate-pulse

                text-amber-500
              "
            />
          )}

          {unreadMessages > 0 && (
            <Badge
              size="sm"
              variant="danger"
              shape="pill"
            >
              {unreadMessages}
            </Badge>
          )}
        </>
      )}

      {compact && unreadMessages > 0 && (
        <span
          className="
            absolute
            -right-0.5
            -top-0.5

            flex
            h-4
            min-w-4
            items-center
            justify-center

            rounded-full

            bg-red-500

            px-1

            text-[9px]
            font-bold
            text-white
          "
        >
          {unreadMessages > 9 ? "9+" : unreadMessages}
        </span>
      )}
    </Button>
  );
}
