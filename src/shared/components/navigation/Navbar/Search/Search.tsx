import { Search as SearchIcon } from "lucide-react";

import { Input } from "@/shared/components/ui/Input";
import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/utils/cn";

import { useNavbar } from "../use-navbar";

interface SearchProps {
  placeholder?: string;

  shortcut?: string;

  className?: string;

  onClick?: () => void;

  onFocus?: () => void;
  compact?: boolean;
}

/**
 * Barre de recherche officielle de la Navbar HERITIA.
 *
 * Desktop / Laptop / Tablet
 *
 * La barre ouvre le SearchOverlay global.
 */
export function Search({
  placeholder = "Rechercher...",
  shortcut = "⌘K",
  className,
  onClick,
  onFocus,
  compact = false,
}: SearchProps) {
  const { setSearchOpen } = useNavbar();

  function openSearch() {
    setSearchOpen(true);

    onClick?.();
  }

  function handleFocus() {
    setSearchOpen(true);

    onFocus?.();
  }

  if (compact) {
    return <Button type="button" variant="ghost" size="icon" rounded="pill" onClick={openSearch} aria-label="Ouvrir la recherche HERITIA" className={cn("h-10 w-10 shrink-0 border border-slate-200 bg-white p-0 text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 hover:shadow-md focus-visible:ring-emerald-500", className)}><SearchIcon className="h-5 w-5" /></Button>;
  }

  return (
    <div
      className={cn(
        `
        relative

        w-full
        max-w-55
        xl:max-w-57.5
        2xl:max-w-xs

        shrink-0
        `,
        className,
      )}
    >
      <Input
        readOnly
        rounded="pill"
        placeholder={placeholder}
        leftIcon={
          <SearchIcon
            size={17}
          />
        }
        onClick={openSearch}
        onFocus={handleFocus}
        aria-label="Ouvrir la recherche HERITIA"
        className="
          cursor-pointer

          pr-12

          text-sm

          transition-all
          duration-200

          hover:border-emerald-300
          hover:bg-emerald-50/30

          focus:border-emerald-500
        "
      />

      <kbd
        className="
          pointer-events-none

          absolute
          right-3
          top-1/2

          -translate-y-1/2

          rounded-md

          border
          border-slate-200

          bg-slate-50

          px-1.5
          py-0.5

          text-[10px]
          font-medium

          text-slate-500
        "
      >
        {shortcut}
      </kbd>
    </div>
  );
}
