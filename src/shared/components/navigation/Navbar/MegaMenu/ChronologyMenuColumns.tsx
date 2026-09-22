import { Link, useLocation } from "react-router-dom";
import { isNavigationDestinationActive } from "../navigation-destination";
import type { NavbarMegaMenu } from "../config/config.types";
import { cn } from "@/shared/utils/cn";

interface Props {
  menu: NavbarMegaMenu;
  onNavigate?: () => void;
}

export function ChronologyMenuColumns({ menu, onNavigate }: Props) {
  const location = useLocation();
  const periods = menu.columns.filter((column) =>
    column.id.startsWith("periods"),
  );
  const references = menu.columns.find((column) => column.id === "map");

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.95fr] lg:gap-7">
      <div className="sm:col-span-2">
        <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          Grandes périodes
        </h3>
        <div className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:gap-x-7">
          {periods.map((column) => (
            <div key={column.id} className="space-y-1">
              {column.sections
                .flatMap((section) => section.items)
                .map((item) => {
                  const Icon = item.icon;
                  const active = isNavigationDestinationActive(
                    location.pathname,
                    item.href,
                  );
                  return (
                    <Link
                      key={item.id}
                      to={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={(event) => {
                        if (active) event.preventDefault();
                        onNavigate?.();
                      }}
                      className={cn(
                        "group flex min-h-16 items-start gap-2.5 rounded-xl px-2 py-2 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 lg:min-h-14 lg:py-0",
                        active && "bg-emerald-50 text-emerald-900",
                      )}
                    >
                      {Icon && (
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-800">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-5 text-slate-800 group-hover:text-emerald-800">
                          {item.title}
                        </span>
                        {item.description && (
                          <span className="chronology-menu-description mt-0.5 text-xs leading-4 text-slate-500">
                            {item.description}
                          </span>
                        )}
                      </span>
                    </Link>
                  );
                })}
            </div>
          ))}
        </div>
      </div>
      {references && (
        <div className="border-t border-slate-200 pt-5 sm:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:py-0 lg:pl-7">
          <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Repères historiques
          </h3>
          <div className="mt-3 space-y-1">
            {references.sections
              .flatMap((section) => section.items)
              .map((item) => {
                const Icon = item.icon;
                const active = isNavigationDestinationActive(
                  location.pathname,
                  item.href,
                );
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={(event) => {
                      if (active) event.preventDefault();
                      onNavigate?.();
                    }}
                    className={cn(
                      "group flex min-h-16 items-start gap-2.5 rounded-xl px-2 py-2 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 lg:min-h-14 lg:py-0",
                      active && "bg-emerald-50 text-emerald-900",
                    )}
                  >
                    {Icon && (
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-800">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-5 text-slate-800 group-hover:text-emerald-800">
                        {item.title}
                      </span>
                      {item.description && (
                        <span className="chronology-menu-description mt-0.5 text-xs leading-4 text-slate-500">
                          {item.description}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
