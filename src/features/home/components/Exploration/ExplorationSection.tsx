import { explorationItems } from "../../data/exploration-items";
import type { ExplorationItem } from "../../types/home.types";

import { ExplorationCard } from "./ExplorationCard";

interface ExplorationSectionProps {
  onExplore?: (item: ExplorationItem) => void;
}

export function ExplorationSection({
  onExplore,
}: ExplorationSectionProps) {
  return (
    <section
      id="exploration"
      className="
        bg-white
        px-4
        py-16
        sm:px-6
        lg:px-8
        lg:py-20
      "
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-emerald-600" />

            <h2
              className="
                text-2xl
                font-bold
                tracking-tight
                text-emerald-900

                sm:text-3xl
              "
            >
              Commencez votre exploration
            </h2>

            <span className="h-px w-8 bg-emerald-600" />
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
            Plongez dans les univers riches et variés de
            l'histoire et de la culture de la République
            Démocratique du Congo.
          </p>
        </div>

        {/* Cards */}

        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-4

            sm:grid-cols-2

            lg:grid-cols-3

            xl:grid-cols-6
          "
        >
          {explorationItems.map((item) => (
            <ExplorationCard
              key={item.id}
              item={item}
              onClick={onExplore}
            />
          ))}
        </div>
      </div>
    </section>
  );
}