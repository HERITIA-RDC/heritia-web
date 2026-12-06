import peopleImage from "@/assets/images/peuple, traditions et arts/peuple.jpg";
import { ExplorerSection, TopicButton } from "../../components/ExplorerSection";

export function PeoplesSection({
  onSelect,
  active = false,
}: {
  onSelect: (id: string) => void;
  active?: boolean;
}) {
  return (
    <ExplorerSection
      id="peuples"
      eyebrow="03 — Voix & transmission"
      title="Des peuples, des langues, des récits"
      description="La diversité se découvre par les voix qui la transmettent. Ces chemins attendent des témoignages et des références contextualisées."
    >
      <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-72 lg:min-h-112">
          <img
            src={peopleImage}
            alt="Habitat et vie communautaire, illustration sans lieu attribué"
            width="736"
            height="1148"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
        <div className="flex flex-col justify-center gap-8 p-7 text-slate-900 sm:p-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
              Rencontrer
            </span>
            <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Peuples & communautés
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              Aborder les histoires des communautés avec leurs contextes et
              leurs sources.
            </p>
            {!active && (
              <div className="mt-6">
                <TopicButton onClick={() => onSelect("peoples")}>
                  Explorer les peuples
                </TopicButton>
              </div>
            )}
          </div>
          <div className="border-t border-slate-200 pt-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
              Écouter
            </span>
            <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Langues & oralité
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              Suivre les langues comme chemins vers les récits et les savoirs.
            </p>
            <div className="mt-6">
              <TopicButton onClick={() => onSelect("languages")}>
                Explorer les langues
              </TopicButton>
            </div>
          </div>
        </div>
      </div>
    </ExplorerSection>
  );
}
