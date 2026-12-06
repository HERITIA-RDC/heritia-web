import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState, type MouseEvent } from "react";

import type {
  NavbarMegaMenuItem,
  NavbarMenuConfig,
} from "./config/config.types";

import { cn } from "@/shared/utils/cn";
import { isNavigationDestinationActive } from "./navigation-destination";
import { ChronologyMenuColumns } from "./MegaMenu/ChronologyMenuColumns";

interface MobileNavigationItemProps {
  item: NavbarMenuConfig;
  onNavigate?: () => void;
}

export function MobileNavigationItem({
  item,
  onNavigate,
}: MobileNavigationItemProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const hasMegaMenu = Boolean(item.megaMenu);

  function handleToggle() {
    if (!hasMegaMenu) {
      return;
    }

    setOpen((current) => !current);
  }

  function handleNavigate(event: MouseEvent<HTMLAnchorElement>) {
    if (
      isNavigationDestinationActive(
        location.pathname,
        event.currentTarget.pathname,
      )
    ) {
      event.preventDefault();
    }
    setOpen(false);
    onNavigate?.();
  }

  /*
   * ============================================================
   * SIMPLE NAVIGATION ITEM
   * ============================================================
   */
  if (!hasMegaMenu) {
    return (
      <Link
        to={item.href ?? "#"}
        target={item.target}
        aria-disabled={item.disabled}
        onClick={handleNavigate}
        className={cn(
          `
          group

          flex
          w-full
          items-center
          justify-between

          rounded-xl

          px-4
          py-3.5


          text-[15px]
          font-semibold

          text-[var(--heritia-blue)]

          transition-all
          duration-200

          hover:bg-[var(--heritia-blue-wash)]
          hover:text-[var(--heritia-blue)]

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-emerald-500
          focus-visible:ring-offset-2
          `,
          item.disabled &&
            `
            pointer-events-none
            opacity-50
            `,
        )}
      >
        <span>{item.label}</span>
      </Link>
    );
  }

  /*
   * ============================================================
   * MEGA MENU / ACCORDION
   * ============================================================
   */
  return (
    <div
      className="
        overflow-hidden
        rounded-xl
      "
    >
      {/* Main item */}
      {item.href ? (
        <div className="flex items-center rounded-xl hover:bg-[var(--heritia-blue-wash)]">
          <Link
            to={item.href}
            onClick={handleNavigate}
            className="min-w-0 flex-1 rounded-xl px-4 py-3.5 text-[15px] font-semibold text-[var(--heritia-blue)] hover:text-[var(--heritia-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 "
          >
            {item.label}
          </Link>
          <button
            type="button"
            onClick={handleToggle}
            aria-label={`Afficher les rubriques ${item.label}`}
            aria-expanded={open}
            aria-controls={`mobile-submenu-${item.id}`}
            className="mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-[var(--heritia-blue-wash)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                open && "rotate-180",
              )}
            />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={open}
          aria-controls={`mobile-submenu-${item.id}`}
          className={cn(
            `
          group

          flex
          w-full
          items-center
          justify-between

          rounded-xl

          px-4
          py-3.5


          text-left

          text-[15px]
          font-semibold

          text-[var(--heritia-blue)]

          transition-all
          duration-200

          hover:bg-[var(--heritia-blue-wash)]
          hover:text-[var(--heritia-blue)]

          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-emerald-500
          focus-visible:ring-offset-2
          `,
            open &&
              `
            bg-emerald-50
            text-emerald-700
            `,
          )}
        >
          <span>{item.label}</span>

          <ChevronDown
            className={cn(
              `
            h-4
            w-4

            shrink-0

            text-slate-400

            transition-all
            duration-300

            group-hover:text-emerald-600
            `,
              open &&
                `
              rotate-180
              text-emerald-600
              `,
            )}
          />
        </button>
      )}

      {/* ========================================================
          SUBMENU
          ======================================================== */}
      <div
        id={`mobile-submenu-${item.id}`}
        aria-hidden={!open}
        inert={!open}
        className={cn(
          `
          grid

          transition-[grid-template-rows,opacity]
          duration-300
          ease-out
          `,
          open
            ? `
              grid-rows-[1fr]
              opacity-100
              `
            : `
              grid-rows-[0fr]
              opacity-0
              `,
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className="
              ml-3
              mt-1

              border-l
              border-emerald-100

              pl-3
              pb-2
            "
          >
            {item.megaMenu?.layout === "chronology" ? (
              <ChronologyMenuColumns
                menu={item.megaMenu}
                onNavigate={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
              />
            ) : (
              item.megaMenu?.columns.map((column) => (
                <div
                  key={column.id}
                  className="
                    space-y-4
                    py-2
                    lg:py-0
                  "
                >
                  {column.sections.map((section) => (
                    <div
                      key={section.id}
                      className="
                          space-y-1.5
                        "
                    >
                      {/* ==================================================
                            SECTION TITLE
                        ================================================== */}
                      <div className="px-3">
                        <p
                          className="
                              text-xs
                              font-bold

                              uppercase
                              tracking-wider

                              text-emerald-700
                            "
                        >
                          {section.title}
                        </p>

                        {section.description && (
                          <p
                            className="
                                mt-1

                                text-xs
                                leading-relaxed

                                text-slate-500
                              "
                          >
                            {section.description}
                          </p>
                        )}
                      </div>

                      {/* ==================================================
                            SECTION ITEMS
                        ================================================== */}
                      <div className="space-y-0.5">
                        {section.items.map((subItem) => (
                          <MobileSubNavigationItem
                            key={subItem.id}
                            item={subItem}
                            onNavigate={() => {
                              setOpen(false);
                              onNavigate?.();
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))
            )}

            {/* ============================================================
                MEGA MENU FOOTER
            ============================================================ */}
            {item.megaMenu?.footer && (
              <Link
                to={item.megaMenu.footer.href}
                onClick={handleNavigate}
                className="
                  group

                  mt-2

                  flex
                  items-center
                  justify-between

                  border-t
                  border-slate-200

                  px-3
                  pt-3

                  text-sm
                  font-semibold

                  text-emerald-700

                  transition-colors
                  duration-200

                  hover:text-emerald-800

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-500
                "
              >
                <span>{item.megaMenu.footer.label}</span>

                <span
                  aria-hidden="true"
                  className="
                    text-lg

                    transition-transform
                    duration-200

                    group-hover:translate-x-0.5
                  "
                >
                  →
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ================================================================
 * Élément secondaire d'un MegaMenu mobile.
 *
 * L'icône et son conteneur réagissent ensemble au survol :
 *
 * Normal :
 *   ┌───────┐
 *   │  icon │  gris
 *   └───────┘
 *
 * Hover :
 *   ┌───────┐
 *   │  icon │  vert
 *   └───────┘
 *   fond vert clair
 * ================================================================
 */
interface MobileSubNavigationItemProps {
  item: NavbarMegaMenuItem;
  onNavigate?: () => void;
}

function MobileSubNavigationItem({
  item,
  onNavigate,
}: MobileSubNavigationItemProps) {
  const Icon = item.icon;
  const active = isNavigationDestinationActive(
    useLocation().pathname,
    item.href,
  );

  return (
    <Link
      to={item.href}
      onClick={(event) => {
        if (active) event.preventDefault();
        onNavigate?.();
      }}
      aria-current={active ? "page" : undefined}
      aria-disabled={item.disabled}
      className={cn(
        `
        group

        flex
        items-start
        gap-3

        rounded-lg

        px-3
        py-2.5

        transition-all
        duration-200

        hover:bg-[var(--heritia-blue-wash)]

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-emerald-500
        focus-visible:ring-offset-1
        `,
        active && "bg-emerald-50/70",
        item.disabled &&
          `
          pointer-events-none
          opacity-50
          `,
      )}
    >
      {/* ============================================================
          ICON CONTAINER
      ============================================================ */}
      {Icon && (
        <span
          className="
            mt-0.5

            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center

            rounded-lg

            bg-slate-100

            text-slate-600

            transition-all
            duration-200

            group-hover:bg-[var(--heritia-blue-wash)]
            group-hover:text-[var(--heritia-blue)]

            group-focus-visible:bg-emerald-50
            group-focus-visible:text-emerald-700
          "
        >
          <Icon
            className="
              h-4
              w-4

              transition-colors
              duration-200
            "
          />
        </span>
      )}

      {/* ============================================================
          CONTENT
      ============================================================ */}
      <span className="min-w-0 flex-1">
        {/* Title */}
        <span
          className="
            block

            text-sm
            font-semibold

            text-[var(--heritia-blue)]

            transition-colors
            duration-200

            group-hover:text-[var(--heritia-blue)]
            group-focus-visible:text-emerald-700
          "
        >
          {item.title}
        </span>

        {/* Description */}
        {item.description && (
          <span
            className="
              mt-0.5

              block

              text-xs
              leading-relaxed

              text-slate-500

              transition-colors
              duration-200
            "
          >
            {item.description}
          </span>
        )}
      </span>
    </Link>
  );
}
