import { useState } from "react";
import { ArrowRight, Calendar, Clock, Crown, Flame, Landmark, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

interface EpochItem {
  id: string;
  slug: string;
  title: string;
  period: string;
  badge: string;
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
    badge: "bg-blue-100 text-blue-900 border-blue-200",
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
    badge: "bg-amber-100 text-amber-900 border-amber-200",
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
    badge: "bg-red-100 text-red-900 border-red-200",
    description:
      "Face à l'exploitation brutale de l'État Indépendant du Congo puis du régime colonial belge, les peuples congolais ont forgé d'incessantes résistances spirituelles et politiques.",
    highlights: ["Résistances armées", "Éveil kimbanguiste", "Luttes ouvrières & syndicales"],
    icon: Landmark,
  },
  {
    id: "independence",
    slug: "independance",
    title: "Indépendance & Souveraineté",
    period: "30 Juin 1960 — 1990",
    badge: "bg-emerald-100 text-emerald-900 border-emerald-200",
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
    badge: "bg-purple-100 text-purple-900 border-purple-200",
    description:
      "Une nation d'une créativité sans égale : inscription de la Rumba au patrimoine mondial de l'UNESCO, dynamisme de la jeunesse et préservation vivante de notre mémoire commune.",
    highlights: ["Rumba Congolaise UNESCO", "Renaissance des arts", "Mémoire Numérique"],
    icon: Sparkles,
  },
];

export function TimelineTeaser() {
  const [selectedEpochIndex, setSelectedEpochIndex] = useState(1);
  const activeEpoch = EPOCHS[selectedEpochIndex] ?? EPOCHS[0];

  return (
    <section
      aria-label="Frise chronologique et repères historiques"
      className="relative border-y border-emerald-950/10 bg-[#f7f9f6] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
            <span className="h-px w-8 bg-emerald-700/60" aria-hidden="true" />
            <Clock className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <span>Continuum historique & millénaires</span>
            <span className="h-px w-8 bg-emerald-700/60" aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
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
            <div className="absolute left-[10%] right-[10%] top-6 h-0.5 bg-emerald-200" aria-hidden="true" />

            <div className="relative grid grid-cols-5 gap-4">
              {EPOCHS.map((epoch, index) => {
                const isCurrent = index === selectedEpochIndex;
                const Icon = epoch.icon;
                return (
                  <button
                    key={epoch.id}
                    type="button"
                    onClick={() => setSelectedEpochIndex(index)}
                    className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-xl p-2 transition-all"
                  >
                    {/* Circle Node */}
                    <div
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isCurrent
                          ? "border-emerald-700 bg-emerald-700 text-white shadow-lg scale-110"
                          : "border-emerald-300 bg-white text-emerald-800 group-hover:border-emerald-600 group-hover:bg-emerald-50"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Period Label */}
                    <span className="mt-3 text-[11px] font-bold uppercase tracking-wider text-emerald-900/70">
                      {epoch.period}
                    </span>

                    {/* Title */}
                    <span
                      className={`mt-1 text-xs font-semibold leading-snug transition-colors ${
                        isCurrent ? "text-emerald-950 font-bold" : "text-slate-600 group-hover:text-emerald-900"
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
          <div className="mt-8 overflow-hidden rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-sm transition-all sm:p-9 lg:mt-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${activeEpoch.badge}`}>
                    {activeEpoch.period}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Époque {selectedEpochIndex + 1} sur {EPOCHS.length}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
                  {activeEpoch.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeEpoch.description}
                </p>

                {/* Key Highlights */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                    Repères clés documentés :
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeEpoch.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-emerald-50 border border-emerald-200/60 px-3 py-1 text-xs font-semibold text-emerald-800"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/chronologie"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-900 hover:-translate-y-0.5"
                  >
                    <span>Explorer toute la chronologie</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/explorer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:border-emerald-600"
                  >
                    <span>Découvrir les récits associés</span>
                  </Link>
                </div>
              </div>

              {/* Mobile Epoch Selector Pills */}
              <div className="border-t border-slate-100 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Sélectionner une période :
                </p>
                <div className="flex flex-col gap-2">
                  {EPOCHS.map((epoch, index) => {
                    const isSelected = index === selectedEpochIndex;
                    return (
                      <button
                        key={epoch.id}
                        type="button"
                        onClick={() => setSelectedEpochIndex(index)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-left transition-all ${
                          isSelected
                            ? "bg-emerald-800 text-white font-bold shadow-sm"
                            : "bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-900"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold">{epoch.title}</p>
                          <p className={`text-[11px] ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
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
