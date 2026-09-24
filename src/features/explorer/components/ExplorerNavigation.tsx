import { useLayoutEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ExplorerTopic } from "../types/explorer.types";

interface ExplorerNavigationProps {
  topics: ExplorerTopic[];
  activeId?: string;
}

// Les URL de la Navbar et ce sélecteur ouvrent le même dashboard contextuel.
export function ExplorerNavigation({
  topics,
  activeId,
}: ExplorerNavigationProps) {
  const navigate = useNavigate();
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !active) return;

    const left =
      list.scrollLeft +
      active.getBoundingClientRect().left -
      list.getBoundingClientRect().left -
      (list.clientWidth - active.clientWidth) / 2;
    list.scrollTo({ left });
  }, [activeId]);

  function scrollDomains(direction: -1 | 1) {
    listRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  }

  return (
    <nav
      aria-label="Domaines d’Explorer"
      className="heritia-context-navigation border-y border-slate-200 bg-white/95 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex min-h-16 items-center gap-4 sm:hidden">
          <label
            htmlFor="explorer-domain"
            className="shrink-0 text-xs font-bold uppercase tracking-wider text-emerald-800"
          >
            Explorer
          </label>
          <select
            id="explorer-domain"
            value={activeId ?? "all"}
            onChange={(event) => {
              const selected = topics.find(
                (topic) => topic.id === event.target.value,
              );
              navigate(selected ? `/explorer/${selected.slug}` : "/explorer");
            }}
            className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <option value="all">Vue d’ensemble</option>
            {topics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.title}
              </option>
            ))}
          </select>
        </div>
        <div className="hidden items-center gap-1 sm:flex">
          <button
            type="button"
            onClick={() => scrollDomains(-1)}
            aria-label="Domaines précédents"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-emerald-800 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div
            ref={listRef}
            className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <Link
              to="/explorer"
              aria-current={!activeId ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${!activeId ? "bg-emerald-900 text-white" : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-900"}`}
            >
              Vue d’ensemble
            </Link>
            <span
              aria-hidden="true"
              className="mx-2 h-5 w-px shrink-0 bg-slate-200"
            />
            {topics.map((topic) => (
              <Link
                key={topic.id}
                to={`/explorer/${topic.slug}`}
                aria-current={activeId === topic.id ? "page" : undefined}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${activeId === topic.id ? "bg-emerald-900 text-white" : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-900"}`}
              >
                {topic.title}
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollDomains(1)}
            aria-label="Domaines suivants"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-emerald-800 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
