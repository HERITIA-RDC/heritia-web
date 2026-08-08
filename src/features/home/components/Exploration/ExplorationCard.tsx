import {
  BookOpen,
  Compass,
  Crown,
  Flag,
  Landmark,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { ExplorationItem } from "../../types/home.types";

interface ExplorationCardProps {
  item: ExplorationItem;
  onClick?: (item: ExplorationItem) => void;
}

const iconMap: Record<string, LucideIcon> = {
  compass: Compass,
  crown: Crown,
  landmark: Landmark,
  "file-text": BookOpen,
  flag: Flag,
  users: Users,
};

const colorMap: Record<
  ExplorationItem["category"],
  string
> = {
  explorer:
    "bg-emerald-700 text-white",
  chronologie:
    "bg-amber-500 text-white",
  musee:
    "bg-[#7A5136] text-white",
  articles:
    "bg-emerald-600 text-white",
  expeditions:
    "bg-orange-500 text-white",
  communautes:
    "bg-violet-500 text-white",
};

export function ExplorationCard({
  item,
  onClick,
}: ExplorationCardProps) {
  const Icon = iconMap[item.icon] ?? Compass;

  return (
    <button
      type="button"
      onClick={() => onClick?.(item)}
      className="
        group
        flex
        min-h-44
        w-full
        flex-col
        items-center
        rounded-2xl
        border
        border-slate-200
        bg-white
        px-5
        py-6
        text-center
        transition-all
        duration-300

        hover:-translate-y-1
        hover:border-emerald-200
        hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]

        focus:outline-none
        focus:ring-2
        focus:ring-emerald-500/30
      "
    >
      <span
        className={`
          mb-4
          flex
          h-14
          w-14
          shrink-0
          items-center
          justify-center
          rounded-full
          transition-transform
          duration-300

          group-hover:scale-110

          ${colorMap[item.category]}
        `}
      >
        <Icon className="h-6 w-6" />
      </span>

      <h3 className="text-base font-bold text-slate-900">
        {item.title}
      </h3>

      <p className="mt-2 max-w-44 text-sm leading-5 text-slate-500">
        {item.description}
      </p>
    </button>
  );
}