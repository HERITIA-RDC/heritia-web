import { Clock3 } from "lucide-react";

import { Badge } from "../Badge";
import type { BadgeProps } from "../badge.types";

/**
 * Badge représentant une période historique.
 */
export function TimelineBadge({
  children,
  ...props
}: BadgeProps) {
  return (
    <Badge
      variant="history"
      leftIcon={<Clock3 size={14} />}
      decoration="dot"
      {...props}
    >
      {children}
    </Badge>
  );
}