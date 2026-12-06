import {
  ChevronRight,
  Compass,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

export interface MenuItem {
  label: string;

  href?: string;

  icon?: React.ComponentType<{
    className?: string;
  }>;

  description?: string;

  badge?: string;

  disabled?: boolean;

  locked?: boolean;

  active?: boolean;

  onClick?: () => void;
}

export interface MenuProps {
  items: MenuItem[];

  title?: string;

  className?: string;

  onNavigate?: (
    item: MenuItem,
  ) => void;
}

export function Menu({
  items,
  title,
  className,
  onNavigate,
}: MenuProps) {
  function handleItemClick(
    item: MenuItem,
  ) {
    if (
      item.disabled ||
      item.locked
    ) {
      return;
    }

    item.onClick?.();

    onNavigate?.(item);
  }

  return (
    <nav
      aria-label={
        title ?? "Navigation HERITIA"
      }
      className={cn(
        `
        w-full
        `,
        className,
      )}
    >
      {title && (
        <div
          className="
            mb-3
            flex
            items-center
            gap-2
            px-3
          "
        >
          <Compass
            className="
              h-4
              w-4
              text-emerald-600
            "
          />

          <span
            className="
              text-xs
              font-bold
              uppercase
              tracking-[0.14em]
              text-slate-400
            "
          >
            {title}
          </span>
        </div>
      )}

      <div className="space-y-1">
        {items.map((item) => {
          const Icon =
            item.icon;

          const isUnavailable =
            item.disabled ||
            item.locked;

          return (
            <button
              key={item.label}
              type="button"
              disabled={
                item.disabled ||
                item.locked
              }
              onClick={() =>
                handleItemClick(item)
              }
              className={cn(
                `
                group

                flex
                w-full
                items-center
                gap-3

                rounded-2xl

                px-3
                py-3

                text-left

                outline-none

                transition-all
                duration-200

                hover:bg-slate-50

                focus-visible:ring-2
                focus-visible:ring-emerald-500
                focus-visible:ring-offset-1
                `,
                item.active &&
                  `
                  bg-emerald-50

                  hover:bg-emerald-50
                  `,
                isUnavailable &&
                  `
                  cursor-not-allowed
                  opacity-50
                  `,
              )}
            >
              {/* Icon */}

              <span
                className={cn(
                  `
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center

                  rounded-xl

                  bg-slate-100

                  text-slate-500

                  transition-all
                  duration-200

                  group-hover:bg-emerald-50
                  group-hover:text-emerald-700
                  `,
                  item.active &&
                    `
                    bg-emerald-100
                    text-emerald-700
                    `,
                )}
              >
                {item.locked ? (
                  <LockKeyhole className="h-4 w-4" />
                ) : Icon ? (
                  <Icon className="h-4 w-4" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
              </span>

              {/* Text */}

              <span className="min-w-0 flex-1">
                <span
                  className="
                    flex
                    items-center
                    gap-2
                  "
                >
                  <span
                    className={cn(
                      `
                      truncate

                      text-sm
                      font-semibold
                      text-slate-800
                      `,
                      item.active &&
                        "text-emerald-800",
                    )}
                  >
                    {item.label}
                  </span>

                  {item.badge && (
                    <span
                      className="
                        shrink-0

                        rounded-full

                        bg-emerald-100

                        px-2
                        py-0.5

                        text-[10px]
                        font-bold
                        text-emerald-700
                      "
                    >
                      {item.badge}
                    </span>
                  )}
                </span>

                {item.description && (
                  <span
                    className="
                      mt-0.5
                      block

                      truncate

                      text-xs
                      text-slate-400
                    "
                  >
                    {item.description}
                  </span>
                )}
              </span>

              {/* Arrow */}

              {!item.locked && (
                <ChevronRight
                  className="
                    h-4
                    w-4
                    shrink-0

                    text-slate-300

                    transition-all
                    duration-200

                    group-hover:translate-x-0.5
                    group-hover:text-emerald-600
                  "
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}