import { Bell } from "lucide-react";

import { Badge } from "@/shared/components/ui/Badge";
import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

interface NotificationsProps {
  count?: number;

  hasUnread?: boolean;

  className?: string;

  onClick?: () => void;
}

/**
 * Bouton officiel des notifications HERITIA.
 */
export function Notifications({
  count = 0,
  hasUnread = false,
  className,
  onClick,
}: NotificationsProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      rounded="pill"
      onClick={onClick}
      className={cn(
        `
        relative
        h-11
        w-11
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-200

        hover:border-slate-300
        hover:shadow-md
      `,
        className,
      )}
    >
      <Bell className="h-5 w-5 text-slate-700" />

      {hasUnread && (
        <span
          className="
            absolute
            right-2
            top-2

            h-2.5
            w-2.5

            rounded-full
            bg-red-500

            ring-2
            ring-white
          "
        />
      )}

      {count > 0 && (
        <div className="absolute -right-1 -top-1">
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