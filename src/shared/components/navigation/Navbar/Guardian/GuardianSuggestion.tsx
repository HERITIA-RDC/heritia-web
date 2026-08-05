import {
  ArrowUpRight,
} from "lucide-react";

import type { GuardianSuggestionData } from "./GuardianSuggestions";

interface GuardianSuggestionProps {
  suggestion: GuardianSuggestionData;
  onSelect?: (prompt: string) => void;
}

export function GuardianSuggestion({
  suggestion,
  onSelect,
}: GuardianSuggestionProps) {
  const Icon = suggestion.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect?.(suggestion.prompt)}
      className="
        group

        flex
        min-h-23
        w-full
        items-start
        gap-3

        rounded-2xl

        border
        border-slate-200

        bg-white

        p-3

        text-left

        transition-all
        duration-200

        hover:-translate-y-0.5
        hover:border-emerald-200
        hover:bg-emerald-50/60
        hover:shadow-sm

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-emerald-500
        focus-visible:ring-offset-2
      "
    >
      <span
        className="
          flex
          h-9
          w-9
          shrink-0
          items-center
          justify-center

          rounded-xl

          bg-slate-100

          text-slate-600

          transition-all
          duration-200

          group-hover:bg-emerald-100
          group-hover:text-emerald-700
        "
      >
        <Icon className="h-4.5 w-4.5" />
      </span>

      <span className="min-w-0 flex-1">
        <span
          className="
            flex
            items-center
            justify-between
            gap-2
          "
        >
          <span
            className="
              text-sm
              font-semibold

              text-slate-800

              transition-colors

              group-hover:text-emerald-700
            "
          >
            {suggestion.title}
          </span>

          <ArrowUpRight
            className="
              h-4
              w-4
              shrink-0

              text-slate-300

              transition-all
              duration-200

              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              group-hover:text-emerald-600
            "
          />
        </span>

        <span
          className="
            mt-1

            block

            text-xs
            leading-relaxed

            text-slate-500
          "
        >
          {suggestion.description}
        </span>
      </span>
    </button>
  );
}