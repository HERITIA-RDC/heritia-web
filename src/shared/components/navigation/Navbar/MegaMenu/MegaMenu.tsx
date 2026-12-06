// MegaMenu/MegaMenu.tsx

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { isNavigationDestinationActive } from "../navigation-destination";

import { MegaMenuCard } from "./MegaMenuCard";
import { MegaMenuColumn } from "./MegaMenuColumn";
import { MegaMenuSection } from "./MegaMenuSection";
import { ChronologyMenuColumns } from "./ChronologyMenuColumns";

import type { NavbarMegaMenu } from "../config/config.types";

interface MegaMenuProps {
  menu: NavbarMegaMenu;

  open: boolean;
  onNavigate: () => void;
}

export function MegaMenu({ menu, open, onNavigate }: MegaMenuProps) {
  const hasFeatured = Boolean(menu.featured);
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{ opacity: 0, transition: { duration: 0 } }}
          transition={{
            duration: reducedMotion ? 0 : 0.18,
            ease: "easeOut",
          }}
          onClickCapture={(event) => {
            const target = event.target as Element;
            const anchor = target.closest("a[href]");
            if (!anchor) return;
            const destination = new URL(
              anchor.getAttribute("href") ?? "",
              window.location.origin,
            );
            if (
              isNavigationDestinationActive(
                location.pathname,
                destination.pathname,
              )
            ) {
              event.preventDefault();
            }
            onNavigate();
          }}
          className="
            fixed

            left-1/2
            top-[var(--heritia-navbar-height)]

            z-50

            w-[calc(100vw-32px)]
            sm:w-[calc(100vw-48px)]
            lg:w-[calc(100vw-64px)]

            max-w-7xl

            -translate-x-1/2

            overflow-hidden

            rounded-3xl

            border
            border-slate-200/80

            bg-white

            shadow-md
          "
        >
          {/* =================================================
              HEADER
          ================================================= */}
          <div
            className="
              border-b
              border-slate-200/70

              px-6
              py-5

              sm:px-7
              sm:py-5

              lg:px-8
              lg:py-6
            "
          >
            <div className="max-w-3xl">
              <h2
                className="
                  text-lg
                  font-bold
                  tracking-tight
                  text-slate-900

                  sm:text-xl
                "
              >
                {menu.title}
              </h2>

              <p
                className="
                  mt-1.5

                  max-w-2xl

                  text-sm
                  leading-6

                  text-slate-500
                "
              >
                {menu.description}
              </p>
            </div>
          </div>

          {/* =================================================
              CONTENT
          ================================================= */}
          <div
            className={
              menu.layout === "chronology"
                ? "px-6 py-5 lg:px-8 lg:py-6"
                : `
              max-h-[calc(100vh-190px)]

              overflow-y-auto
              overscroll-contain

              px-5
              py-5

              sm:px-6
              sm:py-6

              lg:px-7
              lg:py-7
            `
            }
          >
            {menu.layout === "chronology" ? (
              <ChronologyMenuColumns menu={menu} />
            ) : (
              <div
                className={
                  hasFeatured
                    ? `
                    grid

                    grid-cols-1

                    gap-6

                    lg:grid-cols-[280px_minmax(0,1fr)]

                    xl:grid-cols-[320px_minmax(0,1fr)]
                  `
                    : `
                    flex
                    w-full
                    flex-col
                  `
                }
              >
                {/* Featured */}
                {menu.featured && (
                  <div
                    className="
                    min-w-0
                  "
                  >
                    <MegaMenuCard card={menu.featured} />
                  </div>
                )}

                {/* =================================================
                  COLUMNS
              ================================================= */}
                <div
                  className="
    flex
    w-full
    min-w-0

    flex-col

    lg:flex-row
    lg:items-stretch
  "
                >
                  {menu.columns.map((column, index) => (
                    <div
                      key={column.id}
                      className={`
        min-w-0
        flex-1

        py-2

        lg:px-6
        lg:py-0

        ${
          index < menu.columns.length - 1
            ? `
              lg:border-r
              lg:border-slate-200/70
            `
            : ""
        }

        ${index === 0 ? "lg:pl-0" : ""}

        ${index === menu.columns.length - 1 ? "lg:pr-0" : ""}
      `}
                    >
                      <MegaMenuColumn column={column} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* =================================================
              FOOTER
          ================================================= */}
          {menu.footer && (
            <div
              className="
                flex
                items-center
                justify-between

                border-t
                border-slate-200/70

                bg-slate-50/80

                px-6
                py-4

                sm:px-7
                sm:py-5

                lg:px-8
              "
            >
              <MegaMenuSection footer={menu.footer} />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
