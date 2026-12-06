import { Bell } from "lucide-react";

import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

interface NotificationsProps {
  count?: number;

  hasUnread?: boolean;

  compact?: boolean;

  className?: string;

  onClick?: () => void;

  expanded?: boolean;

  controls?: string;
}

/**
 * Bouton officiel des notifications HERITIA.
 *
 * Conserve une zone tactile commune aux actions de la Navbar.
 */
export function Notifications({
  count = 0,
  hasUnread = false,
  className,
  onClick,
  expanded = false,
  controls,
}: NotificationsProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      rounded="pill"
      onClick={onClick}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-label={
        count > 0
          ? `Notifications, ${count} non lues`
          : "Notifications"
      }
      className={cn(
        `
          relative
          shrink-0

          border-0
          bg-transparent
          shadow-none

          transition-all
          duration-200

          hover:bg-transparent
          data-[state=open]:bg-transparent

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-emerald-600
        `,
        "h-11 w-11 p-0",
        className,
      )}
    >
      <Bell
        className="h-5 w-5 text-slate-700 transition-colors"
      />

      {hasUnread && count === 0 && (
        <span
          className="
            absolute
            right-1.5
            top-1.5

            h-2.5
            w-2.5

            rounded-full

            bg-red-500

            ring-2
            ring-white
          "
          aria-hidden="true"
        />
      )}

      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-red-400/40 bg-red-500/15 px-1 text-[10px] font-bold leading-none text-red-700" aria-hidden="true">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Button>
  );
}
