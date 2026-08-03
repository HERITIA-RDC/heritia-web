import { Trophy } from "lucide-react";

import { Badge } from "../Badge";
import type { BadgeProps } from "../badge.types";

export interface LevelBadgeProps extends BadgeProps {
  level?: number;
}

/**
 * Badge représentant un niveau.
 */
export function LevelBadge({
  level = 1,
  ...props
}: LevelBadgeProps) {
  return (
    <Badge
      variant="guardian"
      leftIcon={<Trophy size={14} />}
      {...props}
    >
      Niveau {level}
    </Badge>
  );
}