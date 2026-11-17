import {
  ArrowUpRight,
  BookOpen,
  Clock3,
  Compass,
  Crown,
  Flag,
  Landmark,
  Languages,
  ScrollText,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

import type { ExplorationItem } from "../../types/home.types";

interface ExplorationCardProps {
  item: ExplorationItem;
  index: number;
}

const iconMap: Record<string, LucideIcon> = {
  compass: Compass,
  crown: Crown,
  "clock-3": Clock3,
  landmark: Landmark,
  languages: Languages,
  "scroll-text": ScrollText,
  "users-round": UsersRound,
  "file-text": BookOpen,
  flag: Flag,
  users: Users,
};

const colorMap: Record<
  ExplorationItem["category"],
  { icon: string; hover: string; number: string }
> = {
  explorer: {
    icon: "bg-emerald-700 text-white shadow-emerald-900/25",
    hover: "hover:border-emerald-300",
    number: "text-emerald-700",
  },
  histoires: {
    icon: "bg-orange-600 text-white shadow-orange-900/25",
    hover: "hover:border-orange-300",
    number: "text-orange-700",
  },
  royaumes: {
    icon: "bg-amber-600 text-white shadow-amber-900/25",
    hover: "hover:border-amber-300",
    number: "text-amber-700",
  },
  peuples: {
    icon: "bg-teal-700 text-white shadow-teal-900/25",
    hover: "hover:border-teal-300",
    number: "text-teal-700",
  },
  langues: {
    icon: "bg-violet-700 text-white shadow-violet-900/25",
    hover: "hover:border-violet-300",
    number: "text-violet-700",
  },
  chronologie: {
    icon: "bg-rose-700 text-white shadow-rose-900/25",
    hover: "hover:border-rose-300",
    number: "text-rose-700",
  },
  musee: {
    icon: "bg-cyan-700 text-white shadow-cyan-900/25",
    hover: "hover:border-cyan-300",
    number: "text-cyan-700",
  },
  articles: {
    icon: "bg-lime-700 text-white shadow-lime-900/25",
    hover: "hover:border-lime-300",
    number: "text-lime-700",
  },
  expeditions: {
    icon: "bg-blue-700 text-white shadow-blue-900/25",
    hover: "hover:border-blue-300",
    number: "text-blue-700",
  },
  communautes: {
    icon: "bg-fuchsia-700 text-white shadow-fuchsia-900/25",
    hover: "hover:border-fuchsia-300",
    number: "text-fuchsia-700",
  },
};

export function ExplorationCard({ item, index }: ExplorationCardProps) {
  const Icon = iconMap[item.icon] ?? Compass;
  const color = colorMap[item.category];

  return (
    <Link
      to={item.href}
      className={`group relative flex min-h-[12.5rem] w-full flex-col overflow-hidden rounded-[1.2rem] border border-slate-200/90 bg-white px-3 pb-4 pt-4 text-left shadow-[0_16px_45px_-38px_rgba(15,23,42,0.8)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_55px_-36px_rgba(15,23,42,0.48)] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:min-h-52 sm:rounded-[1.4rem] sm:px-5 sm:pb-5 sm:pt-6 ${color.hover}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-xl shadow-lg transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transform-none sm:size-14 sm:rounded-2xl ${color.icon}`}
        >
          <Icon className="size-5 sm:size-6" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <span className={`text-xs font-bold tracking-[0.16em] ${color.number}`} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-4 text-sm font-bold tracking-tight text-slate-950 sm:mt-5 sm:text-lg">
        {item.title}
      </h3>

      <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
        {item.description}
      </p>

      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 transition-colors group-hover:text-emerald-800 sm:pt-5 sm:text-xs sm:tracking-[0.13em]">
        Découvrir
        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" aria-hidden="true" />
      </span>
    </Link>
  );
}
