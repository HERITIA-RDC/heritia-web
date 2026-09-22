import { useCallback, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";

import { MegaMenu } from "../MegaMenu";
import { useNavbar } from "../use-navbar";
import type { NavbarMenuConfig } from "../config/config.types";

import { cn } from "@/shared/utils/cn";

interface NavigationDropdownProps {
  item: NavbarMenuConfig;

  className?: string;

  onClick?: () => void;
}

export function NavigationDropdown({
  item,
  className,
  onClick,
}: NavigationDropdownProps) {
  const { openedMegaMenu, setOpenedMegaMenu } = useNavbar();

  const containerRef = useRef<HTMLLIElement>(null);
  const location = useLocation();

  const isOpen = openedMegaMenu === item.id;

  const openMenu = useCallback(() => {
    setOpenedMegaMenu(item.id);
    onClick?.();
  }, [item.id, onClick, setOpenedMegaMenu]);

  const closeMenu = useCallback(() => {
    setOpenedMegaMenu(undefined);
  }, [setOpenedMegaMenu]);

  useEffect(() => {
    closeMenu();
  }, [location.pathname, closeMenu]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    }

    if (!isOpen) return;

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, closeMenu]);

  return (
    <li
      ref={containerRef}
      className="relative flex h-full items-center"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
      onFocusCapture={openMenu}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        event.currentTarget.querySelector("button")?.focus();
        closeMenu();
      }}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={openMenu}
        className={cn(
          `
          group
          relative

          flex
          h-20
          items-center
          gap-2

          px-2

          text-sm
          font-semibold

          text-slate-700

          transition-all
          duration-300

          hover:text-emerald-700
          `,
          className,
        )}
      >
        <span>{item.label}</span>

        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-300",
            isOpen && "rotate-180",
          )}
        />

        <span
          className={cn(
            `
            absolute
            bottom-0
            left-4
            right-4

            h-0.75

            origin-left
            rounded-full

            bg-emerald-600

            transition-transform
            duration-300
            `,
            isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
          )}
        />
      </button>

      {item.megaMenu && (
        <MegaMenu menu={item.megaMenu} open={isOpen} onNavigate={closeMenu} />
      )}
    </li>
  );
}
