import lumumbaImage from "@/assets/images/lumumbaP.jpg";
import { ExplorerSection } from "../../components/ExplorerSection";

type HistoryPath = {
  id: string;
  number: string;
  title: string;
  question: string;
};

// Ces chemins éditoriaux ne datent aucun fait absent des sources.
const paths: HistoryPath[] = [
  {
    id: "history",
    number: "01",
    title: "Les grandes périodes",
    question: "Quels récits permettent de suivre le temps ?",
  },
  {
    id: "kingdoms",
    number: "02",
    title: "Royaumes & civilisations",
    question: "Quelles traces relient sociétés et territoires ?",
  },
  {
    id: "colonial-era-independence",
    number: "03",
    title: "Colonisation & indépendance",
    question: "Comment croiser événements et témoignages ?",
  },
];

export function HistorySection({
  onSelect,
  activeId,
}: {
  onSelect: (id: string) => void;
  activeId?: string;
}) {
  return (
    <ExplorerSection
      id="histoire"
      eyebrow="01 — Mémoire & temps"
      title="Remonter le fil de l’histoire"
      description="Une chronologie à construire à partir des récits et de leurs sources. Entrez par une période, puis suivez les liens vers les lieux et les voix."
      className="bg-[var(--heritia-surface)]"
    >
      {activeId === "colonial-era-independence" && (
        <div className="relative mb-10 min-h-72 overflow-hidden rounded-3xl bg-slate-900 sm:min-h-96">
          <img
            src={lumumbaImage}
            loading="lazy"
            decoding="async"
            alt="Patrice Lumumba saluant une foule"
            className="absolute inset-0 h-full w-full object-cover object-[center_38%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <p className="absolute bottom-7 left-7 right-7 max-w-xl text-2xl font-bold tracking-tight text-white sm:bottom-10 sm:left-10 sm:text-3xl">
            Colonisation & indépendance
          </p>
        </div>
      )}
      <div className="relative border-l-2 border-emerald-900/25 pl-7 sm:pl-10">
        {paths.map((path) => (
          <button
            key={path.id}
            type="button"
            onClick={() => onSelect(path.id)}
            aria-current={activeId === path.id ? "true" : undefined}
            className={`group relative block w-full border-b border-stone-300 py-8 text-left last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${activeId === path.id ? "text-emerald-900" : ""}`}
          >
            <span
              aria-hidden="true"
              className="absolute -left-[calc(1.75rem+7px)] top-11 h-3 w-3 rounded-full border-2 border-emerald-800 bg-[var(--heritia-surface)] transition group-hover:bg-emerald-800 sm:-left-[calc(2.5rem+7px)]"
            />
            <span className="grid gap-2 sm:grid-cols-[5rem_1fr_auto] sm:items-baseline sm:gap-6">
              <span className="text-sm font-bold tracking-widest text-emerald-700">
                {path.number}
              </span>
              <span>
                <span className="block text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {path.title}
                </span>
                <span className="mt-2 block text-sm leading-6 text-slate-600">
                  {path.question}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="text-2xl text-emerald-800 transition group-hover:translate-x-1"
              >
                ↗
              </span>
            </span>
          </button>
        ))}
      </div>
    </ExplorerSection>
  );
}
