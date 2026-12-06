import { ExplorerSection, TopicButton } from "../../components/ExplorerSection";

type LanguageLens = { number: string; title: string; description: string };

// Ces angles structurent de futures fiches linguistiques et audio sourcées.
const lenses: LanguageLens[] = [
  {
    number: "01",
    title: "Écouter",
    description: "Accueillir des voix et en préciser la provenance.",
  },
  {
    number: "02",
    title: "Situer",
    description: "Relier une langue aux lieux et aux communautés documentés.",
  },
  {
    number: "03",
    title: "Transmettre",
    description: "Faire place aux récits et savoirs qui circulent.",
  },
];

export function LanguagesSection({
  onSelect,
  active = false,
}: {
  onSelect: (id: string) => void;
  active?: boolean;
}) {
  return (
    <ExplorerSection
      id="langues"
      eyebrow="04 — Langues & oralité"
      title="Écouter ce qui se transmet"
      description="La future collection linguistique réunira des fiches et, lorsque disponibles, des enregistrements dont l’origine sera indiquée."
      className="bg-[var(--heritia-surface)]"
    >
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div className="pb-2">
          <p className="max-w-sm text-2xl font-bold leading-snug tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
            Une langue ouvre sur des personnes, des lieux et des mémoires.
          </p>
          {!active && (
            <div className="mt-8">
              <TopicButton onClick={() => onSelect("languages")}>
                Explorer les langues
              </TopicButton>
            </div>
          )}
        </div>
        <ol className="border-t border-stone-300">
          {lenses.map((lens) => (
            <li
              key={lens.number}
              className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-stone-300 py-5 sm:grid-cols-[3.5rem_10rem_1fr] sm:items-baseline"
            >
              <span className="text-xs font-bold text-emerald-700">
                {lens.number}
              </span>
              <span className="text-xl font-semibold text-slate-900">
                {lens.title}
              </span>
              <span className="col-start-2 text-sm leading-6 text-slate-600 sm:col-start-3">
                {lens.description}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </ExplorerSection>
  );
}
