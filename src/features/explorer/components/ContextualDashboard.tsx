import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { ExplorerExperience } from "./ExplorerExperience";
import { topicById } from "../data/explorer-catalog";
import { HistorySection } from "../modules/history/HistorySection";
import { KingdomsSection } from "../modules/kingdoms/KingdomsSection";
import { PeoplesSection } from "../modules/peoples/PeoplesSection";
import { LanguagesSection } from "../modules/languages/LanguagesSection";
import { TerritoriesSection } from "../modules/territories/TerritoriesSection";
import { CultureSection } from "../modules/culture/CultureSection";
import { HeritageSection } from "../modules/heritage/HeritageSection";
import { NatureSection } from "../modules/nature/NatureSection";
import type { ExplorerTopic } from "../types/explorer.types";

const availability: Record<string, string> = {
  history:
    "Les récits et périodes documentés rejoindront cette chronologie progressivement.",
  kingdoms:
    "Les royaumes documentés apparaîtront ici au fil des recherches HERITIA.",
  peoples:
    "Les témoignages et fiches des communautés seront publiés avec leur contexte.",
  languages:
    "Les données linguistiques validées seront intégrées à cet espace.",
  territories:
    "Les fiches de lieux et données cartographiques attendent leur validation.",
  heritage:
    "Les notices de collection seront publiées avec leurs références de provenance.",
  culture:
    "Les pratiques et récits validés seront présentés avec leurs communautés sources.",
  nature:
    "Les fiches d’espèces et de milieux seront intégrées avec leurs références.",
};

const chronologyDestination: Record<string, string> = {
  history: "/chronologie",
  kingdoms: "/chronologie/royaumes",
  "colonial-era-independence": "/chronologie/periode-coloniale",
};

function DomainComposition({
  topic,
  onSelect,
}: {
  topic: ExplorerTopic;
  onSelect: (id: string) => void;
}) {
  switch (topic.domain) {
    case "history":
      return <HistorySection onSelect={onSelect} activeId={topic.id} />;
    case "kingdoms":
      return <KingdomsSection onSelect={onSelect} active />;
    case "peoples":
      return <PeoplesSection onSelect={onSelect} active />;
    case "languages":
      return <LanguagesSection onSelect={onSelect} active />;
    case "territories":
      return <TerritoriesSection onSelect={onSelect} active />;
    case "heritage":
      return <HeritageSection onSelect={onSelect} activeId={topic.id} />;
    case "culture":
      return <CultureSection onSelect={onSelect} activeId={topic.id} />;
    case "nature":
      return <NatureSection onSelect={onSelect} active />;
  }
}

export function ContextualDashboard({
  topic,
  onSelect,
}: {
  topic: ExplorerTopic;
  onSelect: (id: string) => void;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      key={topic.id}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {topic.source.nature === "cadrage" && (
        <DomainComposition topic={topic} onSelect={onSelect} />
      )}
      <ExplorerExperience key={topic.id} topic={topic} />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pb-20">
        <section
          aria-labelledby="explorer-connections-title"
          className="border-t border-slate-200 pt-7"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            Explorer les liens
          </p>
          <h2
            id="explorer-connections-title"
            className="mt-3 text-2xl font-bold tracking-tight text-slate-900"
          >
            Où poursuivre ?
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600">
            Ces chemins sont des rapprochements éditoriaux. Les relations entre
            des entités précises devront être établies par les sources.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {topic.relatedTopicIds.map((id) => {
              const related = topicById.get(id);
              return related ? (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelect(id)}
                  className="min-h-11 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-700 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  {related.title} ↗
                </button>
              ) : null;
            })}
          </div>
          {chronologyDestination[topic.id] && (
            <Link
              to={chronologyDestination[topic.id]}
              className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              Voir dans la chronologie →
            </Link>
          )}
        </section>
        <div>
          {topic.source.nature === "contenu" ? (
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                Publication validée
              </p>
              <h2 className="mt-3 text-xl font-bold text-[var(--heritia-blue)]">{topic.source.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Ce contenu provient du circuit de publication central HERITIA.
              </p>
            </div>
          ) : (
            <EmptyState
              compact
              eyebrow="Collection en préparation"
              title={`${topic.title} : contenus à documenter`}
              description={availability[topic.domain]}
            />
          )}
          <p className="mt-3 text-xs leading-5 text-slate-500">
            Cadre des thèmes : {topic.source.title}. Les faits détaillés
            nécessitent des références historiques distinctes.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
