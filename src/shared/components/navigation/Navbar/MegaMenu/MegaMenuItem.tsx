import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { isNavigationDestinationActive } from "../navigation-destination";

import { Badge } from "@/shared/components/ui/Badge";
import { cn } from "@/shared/utils/cn";

import type { NavbarMegaMenuItem } from "../config/config.types";

interface MegaMenuItemProps {
  item: NavbarMegaMenuItem;
}

export function MegaMenuItem({ item }: MegaMenuItemProps) {
  const Icon = item.icon;
  const active = isNavigationDestinationActive(
    useLocation().pathname,
    item.href,
  );

  return (
    <Link
      to={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        `
        group

        flex
        items-start
        gap-4

        rounded-2xl

        p-3

        transition-all
        duration-300

        hover:bg-emerald-50
      `,
        active && "bg-emerald-50/70",
      )}
    >
      {Icon && (
        <div
          className="
            flex

            h-11
            w-11

            shrink-0

            items-center
            justify-center

            rounded-xl

            bg-slate-100

            transition-colors

            group-hover:bg-emerald-100
          "
        >
          <Icon
            className="
    h-5
    w-5
   text-slate-600

    transition-colors
    duration-300

    group-hover:text-emerald-700
  "
          />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h4
            className="
              text-sm
              font-semibold

              text-slate-800

              transition-colors

              group-hover:text-emerald-700
            "
          >
            {item.title}
          </h4>

          {item.badge && (
            <Badge size="sm" variant={item.badge.variant} shape="pill">
              {item.badge.label}
            </Badge>
          )}
        </div>

        {item.description && (
          <p
            className="
              mt-1

              text-xs
              leading-5

              text-slate-500
            "
          >
            {item.description}
          </p>
        )}
      </div>

      <ChevronRight
        className="
          mt-1

          h-4
          w-4

          text-slate-300

          transition-all
          duration-300

          group-hover:translate-x-1
          group-hover:text-emerald-600
        "
      />
    </Link>
  );
}
