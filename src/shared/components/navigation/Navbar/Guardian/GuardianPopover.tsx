import {
  ArrowRight,
  Compass,
  Sparkles,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";

import { GuardianSuggestions } from "./GuardianSuggestions";

export interface GuardianPopoverProps {
  onStartChat: () => void;
  onSuggestionSelect?: (prompt: string) => void;
  className?: string;
}

export function GuardianPopover({
  onStartChat,
  onSuggestionSelect,
  className,
}: GuardianPopoverProps) {
  return (
    <div
      className={cn(
        `
        flex
        flex-col
        overflow-hidden

        bg-white

        rounded-3xl

        border
        border-slate-200/80

        shadow-[0_24px_80px_rgba(15,23,42,0.14)]
        `,
        className,
      )}
    >
      {/* Hero */}
      <div
        className="
          relative
          overflow-hidden

          border-b
          border-slate-100

          bg-linear-to-br
          from-emerald-50
          via-white
          to-amber-50

          px-5
          pb-5
          pt-6
        "
      >
        {/* Decorative glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-10
            -top-10

            h-28
            w-28

            rounded-full

            bg-emerald-200/30

            blur-2xl
          "
        />

        <div
          className="
            relative
            flex
            items-start
            gap-4
          "
        >
          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center

              rounded-2xl

              border
              border-emerald-200

              bg-white

              text-emerald-700

              shadow-sm
            "
          >
            <Compass className="h-6 w-6" />
          </div>

          <div className="min-w-0">
            <div
              className="
                mb-1

                flex
                items-center
                gap-2

                text-[11px]
                font-bold
                uppercase
                tracking-[0.18em]

                text-emerald-700
              "
            >
              <Sparkles className="h-3.5 w-3.5" />

              <span>Guide d'HERITIA</span>
            </div>

            <h2
              className="
                text-lg
                font-bold
                tracking-tight

                text-slate-900
              "
            >
              Je suis l'Esprit Sage.
            </h2>

            <p
              className="
                mt-1.5

                text-sm
                leading-relaxed

                text-slate-600
              "
            >
              Gardien des mémoires, des récits et des
              savoirs qui racontent le Congo.
            </p>
          </div>
        </div>

        <div
          className="
            relative

            mt-4

            rounded-2xl

            border
            border-emerald-100

            bg-white/70

            px-4
            py-3
          "
        >
          <p
            className="
              text-sm
              leading-relaxed

              text-slate-600
            "
          >
            Voyageur, choisis ta prochaine découverte.
            Je peux t'accompagner à travers les siècles,
            les peuples, les royaumes et les patrimoines
            de la République Démocratique du Congo.
          </p>
        </div>
      </div>

      {/* Suggestions */}
      <div className="px-4 pb-3 pt-4">
        <div
          className="
            mb-3
            flex
            items-center
            justify-between
          "
        >
          <div>
            <p
              className="
                text-sm
                font-bold

                text-slate-800
              "
            >
              Que souhaites-tu découvrir ?
            </p>

            <p
              className="
                mt-0.5

                text-xs

                text-slate-400
              "
            >
              Commence ton exploration.
            </p>
          </div>
        </div>

        <GuardianSuggestions
          onSelect={onSuggestionSelect}
        />
      </div>

      {/* Chat CTA */}
      <div
        className="
          border-t
          border-slate-100

          bg-slate-50/70

          px-4
          py-4
        "
      >
        <button
          type="button"
          onClick={onStartChat}
          className="
            group

            flex
            w-full
            items-center
            justify-between

            rounded-2xl

            bg-emerald-700

            px-4
            py-3.5

            text-left

            text-white

            shadow-sm

            transition-all
            duration-200

            hover:bg-emerald-800
            hover:shadow-md

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-emerald-500
            focus-visible:ring-offset-2
          "
        >
          <span>
            <span
              className="
                block

                text-sm
                font-bold
              "
            >
              Parler à l'Esprit Sage
            </span>

            <span
              className="
                mt-0.5
                block

                text-xs

                text-emerald-100
              "
            >
              Pose ta propre question.
            </span>
          </span>

          <ArrowRight
            className="
              h-5
              w-5

              transition-transform
              duration-200

              group-hover:translate-x-1
            "
          />
        </button>
      </div>
    </div>
  );
}