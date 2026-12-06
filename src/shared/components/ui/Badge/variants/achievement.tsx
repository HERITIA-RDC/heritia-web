import { Award } from "lucide-react";

import { Badge } from "../Badge";
import type { BadgeProps } from "../badge.types";

/**
 * Badge représentant une récompense ou un accomplissement.
 */
export function AchievementBadge({
  children,
  ...props
}: BadgeProps) {
  return (
    <Badge
      variant="legendary"
      decoration="crown"
      leftIcon={<Award size={14} />}
      glow
      shadow
      {...props}
    >
      {children}
    </Badge>
  );
}