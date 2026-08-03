import { Users } from "lucide-react";

import { Badge } from "../Badge";
import type { BadgeProps } from "../badge.types";

/**
 * Badge représentant un rôle communautaire.
 */
export function CommunityBadge({
  children,
  ...props
}: BadgeProps) {
  return (
    <Badge
      variant="community"
      leftIcon={<Users size={14} />}
      decoration="shield"
      {...props}
    >
      {children}
    </Badge>
  );
}