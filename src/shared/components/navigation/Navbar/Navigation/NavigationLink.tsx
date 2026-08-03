import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/shared/components/ui/Badge";
import { cn } from "@/shared/utils/cn";

import type { NavbarNavigationItem } from "../navbar.types";

interface NavigationLinkProps {
  item: NavbarNavigationItem;

  active?: boolean;

  className?: string;

  onClick?: () => void;
}

/**
 * Lien officiel de navigation HERITIA.
 *
 * Inspiré des navigations Apple, Stripe,
 * Linear et Notion.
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
        px-3

        font-semibold
        text-[15px]

        text-slate-700

        transition-all
        duration-300

        hover:text-emerald-700

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-emerald-500
        focus-visible:ring-offset-2
        `,
        active &&
          `
          text-emerald-700
          `,
        item.disabled &&
          `
          pointer-events-none
          opacity-50
          `,
        className,
      )}
    >
      {/* Contenu du lien */}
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
            variant={item.badgeVariant}
            shape="pill"
          >
            {item.badge}
          </Badge>
        )}

        {hasDropdown && (
          <ChevronDown
            className={cn(
              `
              h-4
              w-4

              transition-transform
              duration-300

              text-slate-500

              group-hover:text-emerald-600

              group-hover:rotate-180
              `,
              active &&
                `
                text-emerald-600
                `,
            )}
          />
        )}

        {/* Underline */}
        <span
          className={cn(
            `
            absolute

            -bottom-2
            left-0

            h-0.5

            w-full

            rounded-full

            bg-emerald-600

            origin-left

            scale-x-0

            transition-transform
            duration-300
            ease-out

            group-hover:scale-x-100
            `,
            active &&
              `
              scale-x-100
              `,
          )}
        />
      </span>
    </Link>
  );
}