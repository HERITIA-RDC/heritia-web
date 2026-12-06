import { explorationItems } from "../../data/exploration-items";
import { ExplorationCard } from "./ExplorationCard";
import { StaggerContainer, StaggerItem } from "@/shared/motion/Stagger";

export function ExplorationSection() {
  return (
    <section
      data-scroll-reveal="fade-in"
      id="exploration"
      className="relative bg-[var(--heritia-surface)] px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <h2 className="text-3xl font-medium tracking-tight text-[var(--heritia-blue)] sm:text-4xl">
              Commencez votre exploration
            </h2>
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Choisissez une porte d’entrée et parcourez les récits, les peuples,
            les langues et les lieux qui composent la mémoire congolaise.
          </p>
        </div>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
          {explorationItems.map((item) => (
            <StaggerItem key={item.id}>
              <ExplorationCard item={item} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
