import {
  ChevronRight,
  Home,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

export interface BreadcrumbItem {
  label: string;

  href?: string;

  current?: boolean;

  icon?: React.ComponentType<{
    className?: string;
  }>;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];

  className?: string;

  showHome?: boolean;

  onNavigate?: (
    item: BreadcrumbItem,
  ) => void;
}

export function Breadcrumb({
  items,
  className,
  showHome = true,
  onNavigate,
}: BreadcrumbProps) {
  const breadcrumbItems =
    showHome
      ? [
          {
            label: "Accueil",
            href: "/",
            icon: Home,
            current: false,
          },
          ...items,
        ]
      : items;

  function handleClick(
    item: BreadcrumbItem,
  ) {
    if (item.current) {
      return;
    }

    onNavigate?.(item);
  }

  return (
    <nav
      aria-label="Fil d'Ariane"
      className={cn(
        `
        w-full
        `,
        className,
      )}
    >
      <ol
        className="
          flex
          min-w-0
          items-center
          gap-1.5
          overflow-x-auto

          whitespace-nowrap

          scrollbar-none
        "
      >
        {breadcrumbItems.map(
          (item, index) => {
            const Icon =
              item.icon;

            const isLast =
              index ===
              breadcrumbItems.length - 1;

            const isCurrent =
              item.current ||
              isLast;

            return (
              <li
                key={`${item.label}-${index}`}
                className="
                  flex
                  shrink-0
                  items-center
                  gap-1.5
                "
              >
                {/* Separator */}

                {index > 0 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="
                      h-3.5
                      w-3.5
                      shrink-0

                      text-slate-300
                    "
                  />
                )}

                {/* Item */}

                {isCurrent ? (
                  <span
                    aria-current="page"
                    className="
                      flex
                      items-center
                      gap-1.5

                      rounded-lg

                      bg-emerald-50

                      px-2.5
                      py-1.5

                      text-xs
                      font-semibold
                      text-emerald-800
                    "
                  >
                    {Icon && (
                      <Icon
                        className="
                          h-3.5
                          w-3.5
                        "
                      />
                    )}

                    <span>
                      {item.label}
                    </span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      handleClick(item)
                    }
                    className="
                      flex
                      items-center
                      gap-1.5

                      rounded-lg

                      px-2
                      py-1.5

                      text-xs
                      font-medium
                      text-slate-500

                      outline-none

                      transition-colors
                      duration-200

                      hover:bg-slate-50
                      hover:text-emerald-700

                      focus-visible:ring-2
                      focus-visible:ring-emerald-500
                    "
                  >
                    {Icon && (
                      <Icon
                        className="
                          h-3.5
                          w-3.5
                        "
                      />
                    )}

                    <span>
                      {item.label}
                    </span>
                  </button>
                )}
              </li>
            );
          },
        )}
      </ol>
    </nav>
  );
}