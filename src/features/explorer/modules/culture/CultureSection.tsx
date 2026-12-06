import cultureImage from "@/assets/images/culture.jpg";
import papaWembaImage from "@/assets/images/Papa wemba.jpg";
import hairImage from "@/assets/images/peuple, traditions et arts/hair.jpg";
import { ExplorerSection } from "../../components/ExplorerSection";

const culturePaths = [
  {
    id: "traditions",
    label: "Traditions",
    prompt: "Pratiques et transmission",
  },
  { id: "music", label: "Musique & danse", prompt: "Expressions et mémoire" },
  {
    id: "gastronomy",
    label: "Gastronomie",
    prompt: "Savoirs et gestes culinaires",
  },
  { id: "cultures", label: "Cultures", prompt: "Diversité des récits" },
] as const;

export function CultureSection({
  onSelect,
  activeId,
}: {
  onSelect: (id: string) => void;
  activeId?: string;
}) {
  const activePath = culturePaths.find((path) => path.id === activeId);
  const orderedPaths = activePath
    ? [activePath, ...culturePaths.filter((path) => path.id !== activeId)]
    : culturePaths;

  return (
    <ExplorerSection
      id="cultures"
      eyebrow="06 — Héritages vivants"
      title="Les cultures en mouvement"
      description="Explorez des expressions et pratiques qui demandent chacune leur propre contexte, leurs voix et leurs références."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        {activeId === "music" ? (
          <div className="relative min-h-80 overflow-hidden rounded-3xl bg-black">
            <img
              src={papaWembaImage}
              loading="lazy"
              decoding="async"
              alt="Papa Wemba en train de chanter sur scène"
              className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 text-white sm:bottom-10 sm:left-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em]">
                Musique & danse
              </p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight">
                Des voix qui traversent les générations
              </h3>
            </div>
          </div>
        ) : activeId === "traditions" ? (
          <div className="relative min-h-80 overflow-hidden rounded-3xl bg-[var(--heritia-blue)]">
            <img
              src={hairImage}
              alt="Portrait artistique montrant une coiffure ornée de peignes"
              width="720"
              height="1068"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/15 to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 text-white sm:bottom-10 sm:left-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em]">
                Traditions
              </p>
              <h3 className="mt-2 max-w-sm text-3xl font-bold tracking-tight">
                Des gestes et des savoirs à transmettre
              </h3>
            </div>
          </div>
        ) : activePath ? (
          <div className="flex min-h-80 flex-col justify-between rounded-3xl border border-emerald-900/10 bg-[var(--heritia-surface)] p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Sujet en cours
            </p>
            <div>
              <h3 className="text-3xl font-bold tracking-tight text-[var(--heritia-blue)]">
                {activePath.label}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
                {activePath.prompt}. Les récits, œuvres et témoignages de ce
                domaine seront présentés avec leurs sources et leurs contextes.
              </p>
            </div>
          </div>
        ) : (
          <div className="relative min-h-80 overflow-hidden rounded-3xl">
            <img
              src={cultureImage}
              loading="lazy"
              decoding="async"
              alt="Portrait artistique illustrant les expressions culturelles"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
            <p className="absolute bottom-8 left-8 right-8 text-3xl font-bold tracking-tight text-white">
              Une mémoire qui se partage
            </p>
          </div>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          {orderedPaths.map((path) => (
            <button
              key={path.id}
              type="button"
              onClick={() => onSelect(path.id)}
              aria-current={path.id === activeId ? "true" : undefined}
              className={`group min-h-40 rounded-3xl border p-6 text-left transition hover:border-emerald-600 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${path.id === activeId ? "border-emerald-700 bg-emerald-50" : "border-slate-200 bg-white"}`}
            >
              {path.id === "music" && activeId !== "music" && (
                <img
                  src={papaWembaImage}
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="mb-5 h-32 w-full rounded-2xl bg-black object-cover object-[center_35%]"
                />
              )}
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Découvrir
              </span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                {path.label}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{path.prompt}</p>
              <span
                aria-hidden="true"
                className="mt-4 block text-emerald-800 transition group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    </ExplorerSection>
  );
}
