import {
  Award,
  Circle,
  Gem,
  Leaf,
  Shield,
  Sparkles,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

import { badgeVariants } from "./badge-variants";
import type { BadgeProps } from "./badge.types";

/**
 * Association entre les décorations et leurs icônes.
 * Cette approche est plus simple à maintenir qu'un switch.
 */
const decorations = {
  dot: Circle,
  diamond: Gem,
  star: Sparkles,
  shield: Shield,
  crown: Award,
  leaf: Leaf,
  artifact: Gem,
  sparkle: Sparkles,
} as const;

/**
 * Badge officiel du Design System HERITIA.
 */
export function Badge({
  className,
  variant,
  size,
  shape,
  shadow,
  glow,
  decoration = "none",
  leftIcon,
  rightIcon,
  children,
  ...props
}: BadgeProps) {
  const Decoration =
    decoration !== "none"
      ? decorations[decoration]
      : null;

  return (
    <span
      className={cn(
        badgeVariants({
          variant,
          size,
          shape,
          shadow,
          glow,
        }),
        className
      )}
      {...props}
    >
      {Decoration && (
        <Decoration
          className="h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        />
      )}

      {leftIcon && (
        <span className="flex shrink-0 items-center">
          {leftIcon}
        </span>
      )}

      <span>{children}</span>

      {rightIcon && (
        <span className="flex shrink-0 items-center">
          {rightIcon}
        </span>
      )}
    </span>
  );
}