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

export function ExplorationCard({ item }: ExplorationCardProps) {
  const Icon = iconMap[item.icon] ?? Compass;

  return (
    <Link
      to={item.href}
      className="heritia-home-card relative z-0 flex min-h-48 w-full flex-col rounded-2xl border border-[var(--heritia-blue-line)] bg-white p-5 text-left hover:z-10 active:z-10 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--heritia-green)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="pt-1 text-base font-semibold leading-snug text-[var(--heritia-blue)]">
          {item.title}
        </h3>
        <span
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--heritia-blue-wash)] text-[var(--heritia-blue)]"
        >
          <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-[var(--heritia-blue-soft)]">
        {item.description}
      </p>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[var(--heritia-green)]">
        Découvrir
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>
    </Link>
  );
}
