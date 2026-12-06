import koriImage from "@/assets/images/kori.jpg";
import artImage from "@/assets/images/peuple, traditions et arts/art.jpg";
import { ExplorerSection, TopicButton } from "../../components/ExplorerSection";

export function HeritageSection({
  onSelect,
  activeId,
}: {
  onSelect: (id: string) => void;
  activeId?: string;
}) {
  return (
    <ExplorerSection
      id="patrimoine"
      eyebrow="Patrimoine & arts"
      title="Voir les traces, chercher leur histoire"
      description="Objets, œuvres et archives seront présentés avec leur provenance, leurs détenteurs et leurs contextes lorsque ces informations seront validées."
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <div className="relative min-h-80 overflow-hidden rounded-3xl bg-stone-100">
          <img
            src={activeId === "arts" ? artImage : koriImage}
            alt={
              activeId === "arts"
                ? "Peignes décorés présentés comme illustration, sans provenance attribuée"
                : "Masques présentés comme illustration, sans provenance attribuée"
            }
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex flex-col justify-center border-y border-slate-200 py-8 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            Collection en préparation
          </p>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            Une image ne raconte pas tout.
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Les futures notices distingueront le patrimoine matériel des
            pratiques et créations vivantes. Aucun objet précis n’est identifié
            par cette illustration.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {activeId !== "heritage" && (
              <TopicButton onClick={() => onSelect("heritage")}>
                Patrimoine
              </TopicButton>
            )}
            {activeId !== "arts" && (
              <TopicButton onClick={() => onSelect("arts")}>Arts</TopicButton>
            )}
          </div>
        </div>
      </div>
    </ExplorerSection>
  );
}
