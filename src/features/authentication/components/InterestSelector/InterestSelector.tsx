import {
  Check,
  Compass,
} from "lucide-react";

import type { ComponentType } from "react";

import { cn } from "@/shared/utils/cn";

export interface InterestOption {
  id: string;
  label: string;
  description?: string;
  icon?: ComponentType<{
    className?: string;
  }>;
}

interface InterestSelectorProps {
  interests?: InterestOption[];
  options?: InterestOption[];
  selectedInterests: string[];
  onChange: (selectedInterests: string[]) => void;
  className?: string;
  [key: string]: unknown;
}

const defaultInterests: InterestOption[] = [
  {
    id: "history",
    label: "Histoire",
    description: "Les grandes périodes et événements historiques.",
  },
  {
    id: "culture",
    label: "Culture",
    description: "Traditions, pratiques et expressions culturelles.",
  },
  {
    id: "heritage",
    label: "Patrimoine",
    description: "Sites, objets et héritages à préserver.",
  },
  {
    id: "people",
    label: "Personnages",
    description: "Figures qui ont marqué notre histoire.",
  },
  {
    id: "geography",
    label: "Territoires",
    description: "Provinces, villes et paysages de la RDC.",
  },
  {
    id: "traditions",
    label: "Traditions",
    description: "Savoirs, coutumes et héritages transmis.",
  },
];

export function InterestSelector({
  interests,
  options,
  selectedInterests,
  onChange,
  className,
}: InterestSelectorProps) {
  const items =
    interests ??
    options ??
    defaultInterests;

  function toggleInterest(id: string) {
    if (selectedInterests.includes(id)) {
      onChange(
        selectedInterests.filter(
          (interest) => interest !== id,
        ),
      );

      return;
    }

    onChange([
      ...selectedInterests,
      id,
    ]);
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-3 sm:grid-cols-2",
        className,
      )}
    >
      {items.map((interest) => {
        const selected =
          selectedInterests.includes(
            interest.id,
          );

        const Icon =
          interest.icon ?? Compass;

        return (
          <button
            key={interest.id}
            type="button"
            onClick={() =>
              toggleInterest(interest.id)
            }
            aria-pressed={selected}
            className={cn(
              `
                group
                relative
                flex
                min-h-20
                items-center
                gap-3
                rounded-xl
                border
                px-4
                py-3
                text-left
                transition-all
                duration-200
              `,
              selected
                ? `
                    border-emerald-600
                    bg-emerald-50
                    shadow-sm
                  `
                : `
                    border-slate-200
                    bg-white
                    hover:border-emerald-300
                    hover:bg-emerald-50/40
                  `,
            )}
          >
            {/* Icon */}

            <span
              className={cn(
                `
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  transition-colors
                `,
                selected
                  ? "bg-emerald-700 text-white"
                  : `
                      bg-slate-100
                      text-slate-500
                      group-hover:bg-emerald-100
                      group-hover:text-emerald-700
                    `,
              )}
            >
              <Icon className="h-5 w-5" />
            </span>

            {/* Text */}

            <span className="min-w-0 flex-1">
              <span
                className={cn(
                  `
                    block
                    text-sm
                    font-semibold
                  `,
                  selected
                    ? "text-emerald-900"
                    : "text-slate-900",
                )}
              >
                {interest.label}
              </span>

              {interest.description && (
                <span
                  className="
                    mt-0.5
                    block
                    text-xs
                    leading-5
                    text-slate-500
                  "
                >
                  {interest.description}
                </span>
              )}
            </span>

            {/* Selection indicator */}

            <span
              className={cn(
                `
                  flex
                  h-5
                  w-5
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  transition-all
                `,
                selected
                  ? `
                      border-emerald-700
                      bg-emerald-700
                      text-white
                    `
                  : `
                      border-slate-300
                      bg-white
                      text-transparent
                    `,
              )}
            >
              <Check
                className="h-3 w-3"
                strokeWidth={3}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}