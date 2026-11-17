import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { Sparkles } from "lucide-react";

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
 * Gardien de la Mémoire — présence compacte partagée.
 */
export function Guardian({
  online = false,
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
      aria-label="Ouvrir le Gardien de la Mémoire"
      title="Gardien de la Mémoire"
      className={cn(
        "relative shrink-0 border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 focus-visible:ring-emerald-600",
        compact
          ? `
            h-11
            w-11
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
        <GuardianAvatar className="h-7 w-7" />

        {isThinking && (
          <Sparkles
            className="
              absolute
              -right-2
              -top-2

              h-3
              w-3

              animate-pulse
              motion-reduce:animate-none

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
          <span>Gardien</span>

          {isThinking && (
            <Sparkles
              className="
                h-4
                w-4

                animate-pulse
                motion-reduce:animate-none

                text-amber-500
              "
            />
          )}

          {unreadMessages > 0 && (
            <Badge size="sm" variant="danger" shape="pill">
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
