import { Gem } from "lucide-react";

import { Badge } from "../Badge";
import type { BadgeProps } from "../badge.types";

export interface RarityBadgeProps extends BadgeProps {
  rarity?: "rare" | "epic" | "legendary" | "mythical";
}

/**
 * Badge représentant un niveau de rareté.
 */
export function RarityBadge({
  rarity = "rare",
  children,
  ...props
}: RarityBadgeProps) {
  return (
    <Badge
      variant={rarity}
      leftIcon={<Gem size={14} />}
      glow={rarity === "legendary" || rarity === "mythical"}
      shadow={rarity === "legendary" || rarity === "mythical"}
      {...props}
    >
      {children}
    </Badge>
  );
}