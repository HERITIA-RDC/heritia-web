import {
  BookOpen,
  CalendarDays,
  Landmark,
  Users,
  type LucideIcon,
} from "lucide-react";

import { homeStats } from "../../data/home-stats";

const iconMap: Record<string, LucideIcon> = {
  "book-open": BookOpen,
  users: Users,
  "calendar-days": CalendarDays,
  landmark: Landmark,
};

export function HeritageStats() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2
            className="
              text-2xl
              font-bold
              tracking-tight
              text-emerald-950

              sm:text-3xl
            "
          >
            HERITIA en quelques chiffres
          </h2>

          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Chaque contribution, chaque article et chaque
            découverte enrichissent notre mémoire collective.
          </p>
        </div>

        <div
          className="
            mt-8
            grid
            grid-cols-1
            gap-4

            sm:grid-cols-2

            lg:grid-cols-4
          "
        >
          {homeStats.map((stat) => {
            const Icon = iconMap[stat.icon] ?? BookOpen;

            return (
              <article
                key={stat.id}
                className="
                  flex
                  gap-4
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  p-5
                  shadow-[0_8px_30px_rgba(15,23,42,0.05)]
                  transition-shadow

                  hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]
                "
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <div>
                  <p className="text-2xl font-bold text-emerald-800">
                    {stat.value}
                  </p>

                  <h3 className="mt-0.5 text-sm font-semibold text-slate-900">
                    {stat.label}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {stat.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}