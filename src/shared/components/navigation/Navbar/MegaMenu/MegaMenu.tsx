// MegaMenu/MegaMenu.tsx

import { AnimatePresence, motion } from "framer-motion";

import { MegaMenuCard } from "./MegaMenuCard";
import { MegaMenuColumn } from "./MegaMenuColumn";
import { MegaMenuSection } from "./MegaMenuSection";

import type { NavbarMegaMenu } from "../config/config.types";

interface MegaMenuProps {
  menu: NavbarMegaMenu;

  open: boolean;
}

export function MegaMenu({
  menu,
  open,
}: MegaMenuProps) {
  return (
    <AnimatePresence>
      {open && (
       <motion.div
  initial={{
    opacity: 0,
    y: 12,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  exit={{
    opacity: 0,
    y: 12,
  }}
  transition={{
    duration: 0.22,
  }}
  className="
    fixed

    left-1/2
    top-22

    z-50

    w-[calc(100vw-64px)]
    max-w-375

    -translate-x-1/2

    overflow-hidden

    rounded-3xl

   bg-white/97

backdrop-blur-xl

border
border-slate-200/80

shadow-[0_24px_60px_rgba(15,23,42,0.12)]
  "
>
         <div
           className="
            grid
            grid-cols-[360px_1fr]
             gap-6
            p-6
          max-h-[calc(100vh-130px)] ">

            {/* Featured Card */}

            {menu.featured && (
              <MegaMenuCard
                card={menu.featured}
              />
            )}

            {/* Colonnes */}

            <div
              className="
                grid

                auto-cols-fr

                grid-flow-col

                gap-8
              "
            >
              {menu.columns.map((column) => (
                <MegaMenuColumn
                  key={column.id}
                  column={column}
                />
              ))}
            </div>
          </div>

          {menu.footer && (
            <div
              className="
                flex
                items-center
                justify-between

                border-t

                border-slate-200

                bg-slate-50

                px-8
                py-5
              "
            >
              <MegaMenuSection
                footer={menu.footer}
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}