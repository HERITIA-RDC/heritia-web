import { Compass } from "lucide-react";

import { Badge } from "../Badge";
import type { BadgeProps } from "../badge.types";

/**
 * Badge utilisé dans les expéditions et le Passeport Culturel.
 */
export function ExplorationBadge({
  children,
  ...props
}: BadgeProps) {
  return (
    <Badge
      variant="expedition"
      leftIcon={<Compass size={14} />}
      decoration="sparkle"
      {...props}
    >
      {children}
    </Badge>
  );
}