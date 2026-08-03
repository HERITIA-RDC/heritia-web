import {
  Bot,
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
}

/**
 * Assistant officiel HERITIA.
 */
export function Guardian({

  online = true,

  unreadMessages = 0,

  isThinking = false,

  className,

  onClick,
}: GuardianProps) {

  return (

    <Button
      variant="ghost"
      rounded="pill"
      onClick={onClick}
      className={cn(
        "relative h-11 gap-2 px-4",
        className,
      )}
    >

      <div className="relative">

        <Bot
          className={cn(
            "h-5 w-5",
            online
              ? "text-emerald-600"
              : "text-slate-400",
          )}
        />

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

      <span className="font-medium">
        Gardien
      </span>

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

    </Button>

  );
}