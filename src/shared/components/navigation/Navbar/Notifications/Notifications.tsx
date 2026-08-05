import { Bell } from "lucide-react";

import { Badge } from "@/shared/components/ui/Badge";
import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

interface NotificationsProps {
  count?: number;

  hasUnread?: boolean;

  compact?: boolean;

  className?: string;

  onClick?: () => void;
}

/**
 * Bouton officiel des notifications HERITIA.
 *
 * Le mode compact est utilisé sur les interfaces
 * où l'espace horizontal est limité.
 */
export function Notifications({
  count = 0,
  hasUnread = false,
  compact = false,
  className,
  onClick,
}: NotificationsProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      rounded="pill"
      onClick={onClick}
      aria-label={
        count > 0
          ? `Notifications, ${count} non lues`
          : "Notifications"
      }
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
            h-8
            w-8
          `
          : `
            h-9
            w-9
          `,
        className,
      )}
    >
      <Bell
        className={cn(
          compact
            ? "h-4.5 w-4.5"
            : "h-5 w-5",
          "text-slate-700 transition-colors",
        )}
      />

      {hasUnread && (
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
        <div
          className="
            absolute
            -right-1
            -top-1
          "
        >
          <Badge
            size="sm"
            variant="danger"
            shape="pill"
          >
            {count > 99 ? "99+" : count}
          </Badge>
        </div>
      )}
    </Button>
  );
}