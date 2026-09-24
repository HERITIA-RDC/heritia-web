import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { museumSections } from "../data/museum-catalog";
import type { MuseumSectionId } from "../types/museum.types";

export function MuseumNavigation({ activeId }: { activeId?: MuseumSectionId }) {
  const listRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (list && active)
      list.scrollLeft +=
        active.getBoundingClientRect().left -
        list.getBoundingClientRect().left -
        (list.clientWidth - active.clientWidth) / 2;
  }, [activeId]);
  return (
    <nav
      aria-label="Sections du Musée"
      className="heritia-context-navigation border-y border-[var(--heritia-museum-line)]/70 bg-white/95 backdrop-blur-xl"
    >
      <div
        ref={listRef}
        className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:thin] overscroll-x-contain sm:px-8 lg:px-12"
      >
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
