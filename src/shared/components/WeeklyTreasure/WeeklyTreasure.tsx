import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarDays,
  CalendarHeart,
  Clock3,
} from "lucide-react";

import { SafeImage } from "@/shared/components/media/SafeImage";
import { cn } from "@/shared/utils/cn";

export interface WeeklyTreasureData {
  id: string;
  title: string;
  description: string;
  image: string;
  category: {
    label: string;
  };
  readingTime: string;
  period?: string;
  summary: string;
  quickInfo: string[];
  href: string;
  featuredLabel?: string;
}

interface WeeklyTreasureProps {
  treasure: WeeklyTreasureData;
  className?: string;
  onDiscover?: (treasure: WeeklyTreasureData) => void;
  onFavorite?: (treasure: WeeklyTreasureData) => void;
  isFavorite?: boolean;
}

/**
 * Affiche éditoriale du Trésor de la semaine.
 * Le contenu photographique porte la couleur ; le cadre suit le vert HERITIA.
 */
export function WeeklyTreasure({
  treasure,
  className,
  onDiscover,
  onFavorite,
  isFavorite = false,
}: WeeklyTreasureProps) {
  const titleId = `weekly-treasure-${treasure.id}`;

  return (
    <section
      data-scroll-reveal="scale-in"
      aria-labelledby={titleId}
      className={cn(
        "group relative isolate w-full max-w-none overflow-hidden border-y border-emerald-900 bg-[var(--heritia-green-deep)] text-white",
        className,
      )}
    >
      <div className="grid lg:min-h-[360px] lg:grid-cols-[32%_68%]">
        <div className="relative h-60 overflow-hidden sm:h-72 lg:h-auto lg:min-h-[360px]">
          <SafeImage
            src={treasure.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[var(--heritia-green-deep)] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[var(--heritia-green-deep)]"
          />
        </div>

        <div className="grid min-w-0 gap-7 px-5 py-8 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,1.4fr)_minmax(250px,0.6fr)] lg:gap-10 lg:px-11 lg:py-10">
          <div className="flex min-w-0 flex-col justify-center">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-emerald-100">
                {treasure.featuredLabel ?? "Trésor de la semaine"}
              </p>

              <button
                type="button"
                onClick={() => onFavorite?.(treasure)}
                aria-label={
                  isFavorite
                    ? "Retirer ce trésor des favoris"
                    : "Ajouter ce trésor aux favoris"
                }
                aria-pressed={isFavorite}
                className={cn(
                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  isFavorite && "bg-white/25",
                )}
              >
                <Bookmark
                  aria-hidden="true"
                  className={cn("h-4 w-4", isFavorite && "fill-current")}
                />
              </button>
            </div>

            <h2
              id={titleId}
              className="mt-4 max-w-3xl text-2xl font-medium leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              {treasure.title}
            </h2>

            <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-emerald-50 sm:text-base">
              {treasure.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-emerald-50">
              <span className="inline-flex items-center gap-2">
                <BookOpen
                  aria-hidden="true"
                  className="h-4 w-4 text-emerald-200"
                />
                {treasure.category.label}
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock3
                  aria-hidden="true"
                  className="h-4 w-4 text-emerald-200"
                />
                {treasure.readingTime}
              </span>

              {treasure.period && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays
                    aria-hidden="true"
                    className="h-4 w-4 text-emerald-200"
                  />
                  {treasure.period}
                </span>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onDiscover?.(treasure)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-[var(--heritia-blue)] transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Consulter le trésor</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onFavorite?.(treasure)}
                aria-pressed={isFavorite}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Bookmark
                  aria-hidden="true"
                  className={cn("h-4 w-4", isFavorite && "fill-current")}
                />
                <span>{isFavorite ? "Enregistré" : "Mettre en favori"}</span>
              </button>
            </div>
          </div>

          <aside className="flex min-w-0 flex-col justify-center border-t border-white/20 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-sm font-medium text-emerald-100">
              Éclairage éditorial
            </p>

            <p className="mt-3 text-sm leading-6 text-emerald-50">
              {treasure.summary}
            </p>

            {treasure.quickInfo.length > 0 && (
              <ul className="mt-4 space-y-2">
                {treasure.quickInfo.map((info) => (
                  <li
                    key={info}
                    className="flex items-start gap-2.5 text-xs leading-5 text-emerald-100"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-200"
                    />
                    <span>{info}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex items-center gap-2 text-xs text-emerald-100">
              <CalendarHeart
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-emerald-200"
              />
              <span>Sélection patrimoniale renouvelée chaque semaine</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
