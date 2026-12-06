import { Search as SearchIcon } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { useNavbar } from "../use-navbar";

interface SearchProps {
  placeholder?: string;
  className?: string;
}

/** The existing search overlay owns suggestions and results. */
export function Search({
  placeholder = "Rechercher une histoire, un royaume...",
  className,
}: SearchProps) {
  const { searchQuery, setSearchQuery, setSearchOpen } = useNavbar();

  return (
    <label className={cn("relative block min-w-0 w-full", className)}>
      <span className="sr-only">Rechercher sur HERITIA</span>
      <SearchIcon aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--heritia-green)]" />
      <input
        type="search"
        value={searchQuery}
        onFocus={() => setSearchOpen(true)}
        onClick={() => setSearchOpen(true)}
        onChange={(event) => {
          setSearchQuery(event.target.value);
          setSearchOpen(true);
        }}
        placeholder={placeholder}
        autoComplete="off"
        className="h-11 w-full rounded-xl border border-[var(--heritia-blue-line)] bg-[var(--heritia-surface)] pl-10 pr-4 text-sm text-[var(--heritia-blue)] outline-none transition placeholder:text-slate-500 hover:border-[var(--heritia-green)] focus:border-[var(--heritia-green)] focus:ring-2 focus:ring-emerald-100"
      />
    </label>
  );
}
