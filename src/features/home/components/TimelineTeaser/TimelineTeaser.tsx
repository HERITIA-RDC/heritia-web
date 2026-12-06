import { useState } from "react";
import { ArrowRight, Calendar, Crown, Flame, Landmark, Compass } from "lucide-react";
import { Link } from "react-router-dom";

interface EpochItem {
  id: string;
  slug: string;
  title: string;
  period: string;
  description: string;
  highlights: string[];
  icon: typeof Crown;
}

const EPOCHS: EpochItem[] = [
  {
    id: "origins",
    slug: "origines",
    title: "Aux Origines & Métallurgies",
    period: "~20 000 av. J.-C. — IXe siècle",
    description:
      "Des civilisations lacustres des Grands Lacs aux pionniers de la métallurgie. Le célèbre bâton d'Ishango témoigne des premières réflexions arithmétiques de l'humanité.",
    highlights: ["Bâton d'Ishango", "Premiers peuplements", "Fours métallurgiques"],
    icon: Flame,
  },
  {
    id: "kingdoms",
    slug: "royaumes",
    title: "L'Ère des Grands Royaumes",
    period: "XIVe — XIXe siècle",
    description:
      "L'apogée des royaumes Kongo, Luba, Kuba, Lunda et des principautés marchandes. Sociétés fondées sur le droit coutumier, la haute métallurgie et un art de cour mondialement célébré.",
    highlights: ["Royaume Kongo", "Empire Luba", "Art royal Kuba", "Empire Lunda"],
    icon: Crown,
  },
  {
    id: "resistance",
    slug: "resistances",
    title: "Résistances & Époque Coloniale",
    period: "1885 — 1959",
    description:
      "Face à l'exploitation de l'État Indépendant du Congo puis du régime colonial belge, les peuples congolais ont forgé d'incessantes résistances spirituelles, culturelles et politiques.",
    highlights: ["Résistances armées", "Éveil kimbanguiste", "Luttes ouvrières & syndicales"],
    icon: Landmark,
  },
  {
    id: "independence",
    slug: "independance",
    title: "Indépendance & Souveraineté",
    period: "30 Juin 1960 — 1990",
    description:
      "La proclamation de l'indépendance nationale portée par Patrice Lumumba et les pères fondateurs. Les premières décennies d'édification d'un grand État souverain au cœur de l'Afrique.",
    highlights: ["30 Juin 1960", "Patrice Lumumba", "Unité nationale"],
    icon: Calendar,
  },
  {
    id: "contemporary",
    slug: "contemporain",
    title: "Le Congo Contemporain",
    period: "1990 — Aujourd'hui",
    description:
      "Une nation d'une créativité sans égale : inscription de la Rumba au patrimoine mondial de l'UNESCO, dynamisme de la jeunesse et préservation vivante de notre mémoire commune.",
    highlights: ["Rumba Congolaise UNESCO", "Renaissance des arts", "Mémoire Numérique"],
    icon: Compass,
  },
];

export function TimelineTeaser() {
  const [selectedEpochIndex, setSelectedEpochIndex] = useState(1);
  const activeEpoch = EPOCHS[selectedEpochIndex] ?? EPOCHS[0];

  return (
    <section
      data-scroll-reveal="fade-up"
      aria-label="Frise chronologique et repères historiques"
      className="relative bg-[var(--heritia-surface)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-emerald-800">Repères historiques</p>

          <h2 className="mt-4 text-3xl font-medium tracking-tight text-[var(--heritia-blue)] sm:text-4xl">
            Cinq millénaires d'histoire en repères
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            L'histoire de la République Démocratique du Congo s'inscrit dans un continuum ininterrompu.
            Parcourez les époques charnières qui ont forgé notre identité collective.
          </p>
        </div>

        {/* Timeline Navigation Dots / Bar */}
        <div className="mt-12">
          {/* Milestone Tabs for Desktop */}
          <div className="relative hidden lg:block">
            {/* Horizontal Line */}
            <div className="absolute left-[10%] right-[10%] top-6 h-0.5 bg-slate-200" aria-hidden="true" />

            <div className="relative grid grid-cols-5 gap-4">
              {EPOCHS.map((epoch, index) => {
                const isCurrent = index === selectedEpochIndex;
                const Icon = epoch.icon;
                return (
                  <button
                    key={epoch.id}
                    type="button"
                    onClick={() => setSelectedEpochIndex(index)}
                    className="group flex flex-col items-center rounded-xl p-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    {/* Circle Node */}
                    <div
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isCurrent
                          ? "border-emerald-800 bg-emerald-800 text-white"
                          : "border-slate-300 bg-white text-slate-700 group-hover:border-emerald-600 group-hover:bg-slate-50"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Period Label */}
                    <span className="mt-3 text-xs text-slate-500">
                      {epoch.period}
                    </span>

                    {/* Title */}
                    <span
                      className={`mt-1 text-xs font-semibold leading-snug transition-colors ${
                        isCurrent ? "text-[var(--heritia-blue)] font-medium" : "text-slate-600 group-hover:text-emerald-900"
                      }`}
                    >
                      {epoch.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Epoch Detailed Card */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-9 lg:mt-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-block rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
                    {activeEpoch.period}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Époque {selectedEpochIndex + 1} sur {EPOCHS.length}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-medium tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
                  {activeEpoch.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeEpoch.description}
                </p>

                {/* Key Highlights */}
                <div className="mt-6">
                  <h4 className="text-sm font-medium text-slate-700">
                    Repères documentés
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeEpoch.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/chronologie"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-800 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-900"
                  >
                    <span>Explorer toute la chronologie</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/explorer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <span>Découvrir les récits associés</span>
                  </Link>
                </div>
              </div>

              {/* Mobile Epoch Selector Pills */}
              <div className="border-t border-slate-200 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <p className="mb-3 text-sm font-medium text-slate-600">
                  Sélectionner une période
                </p>
                <div className="flex flex-col gap-2">
                  {EPOCHS.map((epoch, index) => {
                    const isSelected = index === selectedEpochIndex;
                    return (
                      <button
                        key={epoch.id}
                        type="button"
                        onClick={() => setSelectedEpochIndex(index)}
                        className={`flex items-center justify-between rounded-lg px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? "bg-emerald-800 text-white font-medium"
                            : "bg-white text-slate-700 border border-slate-200 hover:border-emerald-300 hover:text-emerald-900"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold">{epoch.title}</p>
                          <p className={`text-xs ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
                            {epoch.period}
                          </p>
                        </div>
                        <ArrowRight className={`h-4 w-4 shrink-0 ${isSelected ? "text-white" : "text-slate-400"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
