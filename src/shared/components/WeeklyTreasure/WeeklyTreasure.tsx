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
 * Design sobre et charismatique aux tons Bleu Fleuve & Ardoise.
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
        "group relative isolate w-full max-w-none overflow-hidden bg-[#0c1f2e] text-white border-y border-slate-800",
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
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0c1f2e] via-[#0c1f2e]/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#0c1f2e]/40 lg:to-[#0c1f2e]"
          />
        </div>

        <div className="grid min-w-0 gap-7 px-5 py-8 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,1.4fr)_minmax(250px,0.6fr)] lg:gap-10 lg:px-11 lg:py-10">
          <div className="flex min-w-0 flex-col justify-center">
            <div className="flex items-center justify-between gap-4">
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-950/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-300">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-blue-400"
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
                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-800/60 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                  isFavorite && "border-blue-400/60 bg-blue-950 text-blue-300",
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
              className="mt-4 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              {treasure.title}
            </h2>

            <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {treasure.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-2">
                <BookOpen
                  aria-hidden="true"
                  className="h-4 w-4 text-blue-400"
                />
                {treasure.category.label}
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock3
                  aria-hidden="true"
                  className="h-4 w-4 text-blue-400"
                />
                {treasure.readingTime}
              </span>

              {treasure.period && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays
                    aria-hidden="true"
                    className="h-4 w-4 text-blue-400"
                  />
                  {treasure.period}
                </span>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onDiscover?.(treasure)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-all hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Consulter le trésor</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onFavorite?.(treasure)}
                aria-pressed={isFavorite}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/40 px-4 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Bookmark
                  aria-hidden="true"
                  className={cn("h-4 w-4", isFavorite && "fill-current")}
                />
                <span>{isFavorite ? "Enregistré" : "Mettre en favori"}</span>
              </button>
            </div>
          </div>

          <aside className="flex min-w-0 flex-col justify-center border-t border-slate-800 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-300">
              Éclairage éditorial
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              {treasure.summary}
            </p>

            {treasure.quickInfo.length > 0 && (
              <ul className="mt-4 space-y-2">
                {treasure.quickInfo.map((info) => (
                  <li
                    key={info}
                    className="flex items-start gap-2.5 text-xs leading-5 text-slate-400"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                    />
                    <span>{info}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex items-center gap-2 text-[11px] font-medium text-slate-400">
              <CalendarHeart
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-blue-400"
              />
              <span>Sélection patrimoniale renouvelée chaque semaine</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
