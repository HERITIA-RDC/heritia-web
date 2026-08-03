import {
  Landmark,
  MapPinned,
  Trees,
} from "lucide-react";

import { Badge } from "../Badge";
import type { BadgeProps } from "../badge.types";

export interface RegionBadgeProps extends BadgeProps {
  type?: "kingdom" | "province" | "forest";
}

/**
 * Badge représentant une région ou un royaume.
 */
export function RegionBadge({
  type = "kingdom",
  children,
  ...props
}: RegionBadgeProps) {
  const config = {
    kingdom: {
      variant: "kingdom" as const,
      icon: <Landmark size={14} />,
    },
    province: {
      variant: "province" as const,
      icon: <MapPinned size={14} />,
    },
    forest: {
      variant: "nature" as const,
      icon: <Trees size={14} />,
    },
  };

  return (
    <Badge
      variant={config[type].variant}
      leftIcon={config[type].icon}
      decoration="diamond"
      {...props}
    >
      {children}
    </Badge>
  );
}