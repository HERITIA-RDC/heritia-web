import { ExplorerSection, TopicButton } from "../../components/ExplorerSection";

interface KingdomInquiry {
  label: string;
  relatedTopicId: string;
  question: string;
}

// Les liens représentent des pistes d'enquête, pas des relations historiques prouvées.
const inquiries: KingdomInquiry[] = [
  {
    label: "Territoires",
    relatedTopicId: "geography",
    question: "Où situer les traces ?",
  },
  {
    label: "Peuples",
    relatedTopicId: "peoples",
    question: "Qui en transmet les récits ?",
  },
  {
    label: "Langues",
    relatedTopicId: "languages",
    question: "Quelles voix les racontent ?",
  },
];

export function KingdomsSection({
  onSelect,
  active = false,
}: {
  onSelect: (id: string) => void;
  active?: boolean;
}) {
  return (
    <ExplorerSection
      id="royaumes"
      eyebrow="02 — Royaumes & civilisations"
      title="Suivre les traces des royaumes"
      description="Un royaume se comprend dans ses liens avec les territoires, les peuples et les langues. Ces pistes ouvrent un chemin d’enquête sans attribuer de faits non documentés."
    >
      <div className="grid gap-10 border-y border-slate-200 py-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-14">
        <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl border border-emerald-900/10 bg-[var(--heritia-surface)] p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-emerald-900/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-emerald-900/10"
          />
          <span className="relative text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            Dossier à construire
          </span>
          <div className="relative">
            <h3 className="max-w-md text-2xl font-bold leading-tight tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
              Une histoire, plusieurs chemins
            </h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              Les futures fiches relieront périodes, territoires et héritages à
              leurs références.
            </p>
            {!active && (
              <div className="mt-7">
                <TopicButton onClick={() => onSelect("kingdoms")}>
                  Ouvrir le contexte Royaumes
                </TopicButton>
              </div>
            )}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            Choisir une piste
          </p>
          <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
            {inquiries.map((item, index) => (
              <button
                key={item.relatedTopicId}
                type="button"
                onClick={() => onSelect(item.relatedTopicId)}
                className="group flex w-full items-center gap-5 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <span className="text-xs font-bold text-emerald-700">
                  0{index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-emerald-800">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-lg font-semibold text-slate-900 sm:text-xl">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-xl text-emerald-800 transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </ExplorerSection>
  );
}
