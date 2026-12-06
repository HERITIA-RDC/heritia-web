import { NavLink } from "react-router-dom";
import { cn } from "@/shared/utils/cn";

export interface ContextNavigationItem {
  label: string;
  href: string;
  end?: boolean;
}

export function ContextNavigation({
  label,
  items,
  className,
}: {
  label: string;
  items: ContextNavigationItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "heritia-context-navigation sticky top-0 z-30 overflow-x-auto border-b border-emerald-100 bg-white/95 backdrop-blur-xl",
        className,
      )}
    >
      <div className="mx-auto flex w-max min-w-full max-w-7xl gap-1 px-4 py-3 sm:px-6 lg:px-8">
        {items.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2",
                isActive
                  ? "bg-emerald-800 text-white shadow-sm"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-800",
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
