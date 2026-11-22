import { explorationItems } from "../../data/exploration-items";

import { ExplorationCard } from "./ExplorationCard";

export function ExplorationSection() {
  return (
    <section
      id="exploration"
      className="relative overflow-hidden border-b border-emerald-950/5 bg-[#f6f8f4] px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-24"
    >
      <div className="pointer-events-none absolute -left-28 top-20 size-56 rounded-full border border-emerald-700/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-12 size-44 rounded-full bg-orange-400" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-9 bg-emerald-600" aria-hidden="true" />
            <h2 className="text-3xl font-bold tracking-[-0.035em] text-emerald-950 sm:text-4xl">
              Commencez votre exploration
            </h2>
            <span className="h-px w-9 bg-emerald-600" aria-hidden="true" />
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Choisissez une porte d’entrée et parcourez les récits, les peuples,
            les langues et les lieux qui composent la mémoire congolaise.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-11 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
          {explorationItems.map((item, index) => (
            <ExplorationCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
