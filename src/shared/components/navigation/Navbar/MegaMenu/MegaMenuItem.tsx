import { ChevronRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/shared/components/ui/Badge";
import { cn } from "@/shared/utils/cn";

import type { BadgeProps } from "@/shared/components/ui/Badge";

export interface MegaMenuItemProps {
  title: string;

  description?: string;

  href: string;

  icon?: LucideIcon;

  badge?: string;

  badgeVariant?: BadgeProps["variant"];

  disabled?: boolean;

  external?: boolean;

  className?: string;
}

/**
 * Élément de navigation d'un MegaMenu.
 */
export function MegaMenuItem({
  title,
  description,
  href,
  icon: Icon,
  badge,
  badgeVariant = "neutral",
  disabled = false,
  external = false,
  className,
}: MegaMenuItemProps) {
  return (
    <Link
      to={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-disabled={disabled}
      className={cn(
        `
        group

        flex
        items-start
        gap-3

        rounded-2xl

        p-3

        transition-all
        duration-200

        hover:bg-slate-50

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-emerald-500
        focus-visible:ring-offset-2
        `,
        disabled &&
          `
          pointer-events-none
          opacity-50
        `,
        className,
      )}
    >
      {Icon && (
        <div
          className="
            mt-0.5

            flex
            h-10
            w-10

            items-center
            justify-center

            rounded-xl

            bg-emerald-50

            transition-colors

            group-hover:bg-emerald-100
          "
        >
          <Icon
            size={18}
            className="text-emerald-700"
          />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span
            className="
              text-sm
              font-semibold
              text-slate-900
            "
          >
            {title}
          </span>

          {badge && (
            <Badge
              size="sm"
              variant={badgeVariant}
              shape="pill"
            >
              {badge}
            </Badge>
          )}
        </div>

        {description && (
          <p
            className="
              mt-1

              line-clamp-2

              text-xs

              leading-relaxed

              text-slate-500
            "
          >
            {description}
          </p>
        )}
      </div>

      <ChevronRight
        size={16}
        className="
          mt-1

          text-slate-300

          transition-all
          duration-200

          group-hover:translate-x-1
          group-hover:text-emerald-600
        "
      />
    </Link>
  );
}