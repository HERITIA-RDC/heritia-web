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
 * Affiche éditoriale compacte du Trésor de la semaine.
 * Sur grand écran, l'image occupe 30 % et l'ensemble du contenu 70 %.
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
      aria-labelledby={titleId}
      className={cn(
        "group relative isolate w-full max-w-none overflow-hidden bg-[#0f5f4d] text-white",
        className,
      )}
    >
      <div className="grid lg:min-h-[340px] lg:grid-cols-[30%_70%]">
        <div className="relative h-56 overflow-hidden sm:h-72 lg:h-auto lg:min-h-[340px]">
          <SafeImage
            src={treasure.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-[#0f5f4d]/45 via-transparent to-black/5 lg:bg-linear-to-r lg:from-transparent lg:via-[#0f5f4d]/20 lg:to-[#0f5f4d]"
          />
        </div>

        <div className="grid min-w-0 gap-7 px-5 py-7 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(240px,0.65fr)] lg:gap-9 lg:px-10 lg:py-8 xl:px-12">
          <div className="flex min-w-0 flex-col justify-center">
            <div className="flex items-center justify-between gap-4">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-300">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-orange-400"
                />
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
                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 motion-reduce:transition-none",
                  isFavorite && "border-orange-300/60 bg-orange-400/15 text-orange-200",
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
              className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-4xl"
            >
              {treasure.title}
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-6 text-emerald-50/80">
              {treasure.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/75">
              <span className="inline-flex items-center gap-2">
                <BookOpen
                  aria-hidden="true"
                  className="h-4 w-4 text-orange-300"
                />
                {treasure.category.label}
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock3
                  aria-hidden="true"
                  className="h-4 w-4 text-orange-300"
                />
                {treasure.readingTime}
              </span>

              {treasure.period && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays
                    aria-hidden="true"
                    className="h-4 w-4 text-orange-300"
                  />
                  {treasure.period}
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onDiscover?.(treasure)}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f5f4d] motion-reduce:transition-none"
              >
                Ouvrir le trésor
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onFavorite?.(treasure)}
                aria-pressed={isFavorite}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-white/65 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 motion-reduce:transition-none"
              >
                <Bookmark
                  aria-hidden="true"
                  className={cn("h-4 w-4", isFavorite && "fill-current")}
                />
                {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
              </button>
            </div>
          </div>

          <aside className="flex min-w-0 flex-col justify-center border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-300">
              À découvrir cette semaine
            </p>

            <p className="mt-3 text-sm leading-6 text-emerald-50/75">
              {treasure.summary}
            </p>

            {treasure.quickInfo.length > 0 && (
              <ul className="mt-4 space-y-2">
                {treasure.quickInfo.map((info) => (
                  <li
                    key={info}
                    className="flex items-start gap-2.5 text-xs leading-5 text-white/65"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400"
                    />
                    <span>{info}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex items-center gap-2 text-[11px] font-medium text-white/50">
              <CalendarHeart
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-orange-300"
              />
              <span>Un nouveau trésor chaque semaine</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
