import { Search as SearchIcon } from "lucide-react";

import { Input } from "@/shared/components/ui/Input";

import { cn } from "@/shared/utils/cn";

interface SearchProps {

  placeholder?: string;

  shortcut?: string;

  className?: string;

  onClick?: () => void;

  onFocus?: () => void;
}

/**
 * Barre de recherche officielle de la Navbar HERITIA.
 */
export function Search({

  placeholder = "Rechercher...",

  shortcut = "⌘K",

  className,

  onClick,

  onFocus,
}: SearchProps) {

  return (

    <div className={cn("relative w-full max-w-md", className)}>

      <Input
        readOnly
        rounded="pill"
        placeholder={placeholder}
        leftIcon={<SearchIcon size={18} />}
        onClick={onClick}
        onFocus={onFocus}
        className="cursor-pointer pr-14"
      />

      <kbd
        className="
          pointer-events-none
          absolute
          right-4
          top-1/2
          -translate-y-1/2
          rounded-md
          border
          border-slate-200
          bg-slate-50
          px-2
          py-0.5
          text-xs
          font-medium
          text-slate-500
        "
      >
        {shortcut}
      </kbd>

    </div>

  );
}