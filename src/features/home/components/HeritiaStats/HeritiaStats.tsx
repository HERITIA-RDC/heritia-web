import {
  BookOpenCheck,
  Building2,
  DatabaseZap,
  Gem,
  Landmark,
  MessageCircle,
  Newspaper,
  RefreshCw,
  Route,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { PublicHeritiaStats } from "@/services/public-content.api";

interface HeritiaStatsProps {
  stats?: PublicHeritiaStats;
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

interface StatItem {
  label: string;
  value: number;
  icon: LucideIcon;
  iconClass: string;
  cellClass: string;
}

const numberFormatter = new Intl.NumberFormat("fr-CD");
const dateFormatter = new Intl.DateTimeFormat("fr-CD", {
  dateStyle: "medium",
  timeStyle: "short",
});

function statItems(stats: PublicHeritiaStats): StatItem[] {
  return [
    {
      label: "Membres actifs",
      value: stats.activeMembers,
      icon: Users,
      iconClass: "border-teal-200 bg-teal-50 text-teal-700",
      cellClass: "bg-white",
    },
    {
      label: "Institutions enregistrées",
      value: stats.institutions,
      icon: Building2,
      iconClass: "border-amber-200 bg-amber-50 text-amber-700",
      cellClass: "bg-white",
    },
    {
      label: "Communautés référencées",
      value: stats.communities,
      icon: MessageCircle,
      iconClass: "border-violet-200 bg-violet-50 text-violet-700",
      cellClass: "bg-white",
    },
    {
      label: "Contributions publiées",
      value: stats.publishedContributions,
      icon: BookOpenCheck,
      iconClass: "border-blue-200 bg-blue-50 text-blue-700",
      cellClass: "bg-white",
    },
    {
      label: "Expéditions publiées",
      value: stats.publishedExpeditions,
      icon: Route,
      iconClass: "border-orange-200 bg-orange-50 text-orange-700",
      cellClass: "bg-white",
    },
    {
      label: "Articles publiés",
      value: stats.publishedArticles,
      icon: Newspaper,
      iconClass: "border-rose-200 bg-rose-50 text-rose-700",
      cellClass: "bg-white",
    },
    {
      label: "Ressources du musée",
      value: stats.publishedMuseumResources,
      icon: Landmark,
      iconClass: "border-cyan-200 bg-cyan-50 text-cyan-700",
      cellClass: "bg-white",
    },
    {
      label: "Trésors publiés",
      value: stats.publishedWeeklyTreasures,
      icon: Gem,
      iconClass: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700",
      cellClass: "bg-white",
    },
  ];
}

export function HeritiaStats({ stats, loading, error, onRetry }: HeritiaStatsProps) {
  return (
    <section
      aria-labelledby="heritia-stats-title"
      className="mx-auto mb-12 mt-10 w-[90%] max-w-7xl lg:mb-16 lg:mt-14 lg:w-[82%] xl:w-[80%]"
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        <div className="relative overflow-hidden bg-gradient-to-r from-[#14483f] to-[#28566b] px-6 pb-9 pt-7 text-white sm:px-8 sm:pb-10 sm:pt-8 lg:px-10 lg:pb-11">
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="heritia-stats-title" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                HERITIA en quelques chiffres
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-6 text-slate-200/90 sm:text-base sm:leading-7">
                La mémoire collective grandit à travers des membres, des contenus
                et des organisations réellement enregistrés dans HERITIA.
              </p>
            </div>

            <div className="flex max-w-max items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white backdrop-blur-sm">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-300 opacity-40 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2.5 rounded-full bg-cyan-300" />
              </span>
              <div>
                <p className="font-semibold text-white">Source HERITIA Admin</p>
                {stats ? (
                  <time className="mt-0.5 block text-slate-200/80" dateTime={stats.generatedAt}>
                    Synchronisé le {dateFormatter.format(new Date(stats.generatedAt))}
                  </time>
                ) : (
                  <span className="mt-0.5 block text-slate-200/80">Synchronisation en cours</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="relative -mt-3 mx-4 mb-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:mx-6 sm:mb-6 lg:mx-8 lg:grid-cols-4" aria-label="Chargement des chiffres HERITIA" aria-busy="true">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="flex min-h-28 animate-pulse items-center gap-3 bg-white px-4 py-4 sm:px-5">
                <span className="block size-9 shrink-0 rounded-full bg-slate-100" />
                <span className="min-w-0 flex-1">
                  <span className="block h-7 w-14 rounded-md bg-slate-100" />
                  <span className="mt-2 block h-3 w-24 max-w-full rounded bg-slate-100" />
                </span>
              </div>
            ))}
          </div>
        ) : stats ? (
          <dl className="relative -mt-3 mx-4 mb-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:mx-6 sm:mb-6 lg:mx-8 lg:grid-cols-4">
            {statItems(stats).map(({ label, value, icon: Icon, iconClass, cellClass }) => (
              <div
                key={label}
                className={`flex min-h-28 items-center gap-3.5 px-4 py-4 transition-colors sm:px-5 ${cellClass}`}
              >
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl border ${iconClass}`}>
                  <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dd className="text-2xl font-bold tabular-nums tracking-tight text-slate-900 sm:text-3xl">
                    {numberFormatter.format(value)}
                  </dd>
                  <dt className="mt-0.5 text-[11px] font-medium leading-4 text-slate-600 sm:text-xs sm:leading-5">
                    {label}
                  </dt>
                </div>
              </div>
            ))}
          </dl>
        ) : error ? (
          <div className="relative -mt-4 mx-4 mb-5 flex flex-col items-start justify-between gap-5 rounded-xl border border-slate-200 bg-white px-5 py-6 sm:mx-6 sm:flex-row sm:items-center sm:px-7 lg:mx-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-900 text-white">
                <DatabaseZap className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-slate-900">Les chiffres sont momentanément indisponibles.</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">Aucune estimation n’est affichée afin de préserver l’exactitude des données.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Réessayer
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
