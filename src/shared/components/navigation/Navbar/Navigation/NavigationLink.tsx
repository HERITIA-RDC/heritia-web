import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/shared/components/ui/Badge";
import { cn } from "@/shared/utils/cn";

import type { NavbarMenuConfig } from "../config/config.types";

interface NavigationLinkProps {
  item: NavbarMenuConfig;

  active?: boolean;

  className?: string;

  onClick?: () => void;
}

/**
 * Lien officiel de navigation HERITIA.
 */
export function NavigationLink({
  item,
  active = false,
  className,
  onClick,
}: NavigationLinkProps) {
  const hasDropdown = Boolean(item.megaMenu);

  return (
    <Link
      to={item.href ?? "#"}
      onClick={onClick}
      target={item.target}
      aria-disabled={item.disabled}
      aria-current={active ? "page" : undefined}
      className={cn(
        `
        group
        relative

        inline-flex
        items-center
        justify-center
        gap-2

        py-3
        px-2

        text-[15px]
        font-semibold

        text-slate-700

        transition-all
        duration-300

        hover:text-emerald-700

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-emerald-500
        focus-visible:ring-offset-2
        `,
        active && "text-emerald-700",
        item.disabled &&
          `
          pointer-events-none
          opacity-50
          `,
        className,
      )}
    >
      <span
        className="
          relative
          flex
          items-center
          gap-2
        "
      >
        <span>{item.label}</span>

        {item.badge && (
  <Badge
    size="sm"
    variant={item.badge.variant ?? "neutral"}
    shape="pill"
  >
    {item.badge.label}
  </Badge>
)}

        {hasDropdown && (
          <ChevronDown
            className={cn(
              `
              h-4
              w-4

              text-slate-500

              transition-transform
              duration-300

              group-hover:rotate-180
              group-hover:text-emerald-600
              `,
              active && "text-emerald-600",
            )}
          />
        )}

        <span
          className={cn(
            `
            absolute

            -bottom-2
            left-0

            h-0.5
            w-full

            origin-left
            scale-x-0

            rounded-full

            bg-emerald-600

            transition-transform
            duration-300
            ease-out

            group-hover:scale-x-100
            `,
            active && "scale-x-100",
          )}
        />
      </span>
    </Link>
  );
}
