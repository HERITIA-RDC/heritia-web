import { Link } from "react-router-dom";
import { museumSections } from "../data/museum-catalog";
import type { MuseumSectionId } from "../types/museum.types";

export function MuseumNavigation({ activeId }: { activeId?: MuseumSectionId }) {
  return (
    <nav
      aria-label="Sections du Musée"
      className="border-y border-[var(--heritia-museum-line)]/70 bg-white"
    >
      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-8 lg:px-12">
        <Link
          to="/musee"
          aria-current={!activeId ? "page" : undefined}
          className={`shrink-0 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[.1em] ${!activeId ? "bg-[var(--heritia-museum-accent)] text-white" : "text-slate-600 hover:bg-[var(--heritia-museum-wash)]"}`}
        >
          Vue d’ensemble
        </Link>
        {museumSections.map((section) => (
          <Link
            key={section.id}
            to={`/musee/${section.id}`}
            aria-current={activeId === section.id ? "page" : undefined}
            className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold ${activeId === section.id ? "bg-[var(--heritia-museum-accent)] text-white" : "text-slate-600 hover:bg-[var(--heritia-museum-wash)]"}`}
          >
            {section.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
