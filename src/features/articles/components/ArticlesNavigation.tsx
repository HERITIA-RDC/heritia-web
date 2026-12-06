import { Link } from "react-router-dom";

import { cn } from "@/shared/utils/cn";

import type {
  ArticleCategory,
  ArticleSectionSlug,
} from "../types/articles.types";

interface ArticlesNavigationProps {
  categories: ArticleCategory[];
  activeSection?: ArticleSectionSlug;
}

export function ArticlesNavigation({
  categories,
  activeSection,
}: ArticlesNavigationProps) {
  const destinations = [
    { label: "Vue générale", href: "/articles", slug: undefined },
    ...categories.map((category) => ({
      label: category.label,
      href: `/articles/${category.slug}`,
      slug: category.slug,
    })),
  ];

  return (
    <nav
      aria-label="Rubriques Articles"
      className="heritia-context-navigation border-y border-slate-200/80 bg-white/95 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-14 items-center gap-7 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {destinations.map((destination) => {
            const active = destination.slug === activeSection;

            return (
              <Link
                key={destination.href}
                to={destination.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-14 shrink-0 items-center whitespace-nowrap text-sm font-semibold text-slate-500 transition-colors hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2",
                  active && "text-emerald-900",
                )}
              >
                {destination.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-emerald-600 transition-transform",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
