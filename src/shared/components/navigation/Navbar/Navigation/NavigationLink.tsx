import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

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
  const { pathname } = useLocation();
  const itemPath = item.href?.replace(/\/+$/, "") || "/";
  const isActive =
    active ||
    pathname === itemPath ||
    (itemPath !== "/" && pathname.startsWith(`${itemPath}/`));

  return (
    <Link
      to={item.href ?? "#"}
      onClick={onClick}
      target={item.target}
      aria-disabled={item.disabled}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        `
        group relative inline-flex items-center justify-center gap-1.5 rounded-full
        px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-200
        hover:bg-slate-50 hover:text-emerald-800 focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2
        `,
        isActive && "bg-emerald-50 text-emerald-800",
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

              text-slate-400

              transition-transform
              duration-300

              group-hover:rotate-180
              group-hover:text-emerald-700
              `,
              isActive && "text-emerald-700",
            )}
          />
        )}
      </span>
    </Link>
  );
}
