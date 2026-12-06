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
  const itemPath = item.href?.replace(/\/+$/, "") || "/";
  const isActive =
    location.pathname === itemPath ||
    (itemPath !== "/" && location.pathname.startsWith(`${itemPath}/`));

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
          group relative flex min-h-11 items-center gap-1.5 rounded-lg px-3 py-1.5
          text-[13px] font-medium text-[var(--heritia-blue)] transition-colors duration-150
          hover:bg-[var(--heritia-blue-wash)] focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
          `,
          (isOpen || isActive) && "bg-[var(--heritia-blue-wash)] text-[var(--heritia-blue)] font-semibold",
          className,
        )}
      >
        <span>{item.label}</span>

        <ChevronDown
          className={cn(
            "h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:text-emerald-700",
            (isOpen || isActive) && "text-emerald-700",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {item.megaMenu && (
        <MegaMenu menu={item.megaMenu} open={isOpen} onNavigate={closeMenu} />
      )}
    </li>
  );
}
