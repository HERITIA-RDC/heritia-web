import natureImage from "@/assets/images/bio2.jpg";
import { ExplorerSection, TopicButton } from "../../components/ExplorerSection";

export function NatureSection({
  onSelect,
  active = false,
}: {
  onSelect: (id: string) => void;
  active?: boolean;
}) {
  return (
    <ExplorerSection
      id="nature"
      eyebrow="Nature & biodiversité"
      title="Observer le vivant"
      description="Une porte vers les milieux naturels, les espèces et les savoirs associés. Les fiches localisées attendent leurs données et références."
      className="bg-[var(--heritia-surface)]"
    >
      <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white md:grid-cols-[1fr_0.9fr]">
        <div className="relative min-h-80 bg-slate-100">
          <img
            src={natureImage}
            loading="lazy"
            decoding="async"
            alt="Caméléon illustrant le thème de la biodiversité"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            De l’observation à la connaissance
          </p>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            Relier espèces et territoires
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Les futures découvertes géographiques pourront rejoindre le
            Passeport après validation. Cette image ne situe aucune espèce.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {!active && (
              <TopicButton onClick={() => onSelect("nature")}>
                Explorer la nature
              </TopicButton>
            )}
            <button
              type="button"
              onClick={() => onSelect("geography")}
              className="min-h-11 text-sm font-bold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              Situer les territoires →
            </button>
          </div>
        </div>
      </div>
    </ExplorerSection>
  );
}
