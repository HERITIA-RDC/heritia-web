import { Link } from "react-router-dom";
import type { GuardianContext, GuardianSource } from "../types/guardian.types";

function safeUrl(url?: string) {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return ["https:", "http:"].includes(parsed.protocol) ? url : undefined;
  } catch {
    return undefined;
  }
}
export function GuardianSources({ sources }: { sources: GuardianSource[] }) {
  return (
    <section aria-label="Sources" className="space-y-4">
      <h3 className="text-lg font-semibold text-[var(--heritia-blue)]">
        D’où vient l’information ?
      </h3>
      {!sources.length && (
        <p className="text-sm leading-6 text-slate-600">
          Aucune source n’est fournie pour ce contexte.
        </p>
      )}
      {sources.map((source, index) => {
        const ref = source.reference;
        return (
          <article
            key={`${ref.title}-${index}`}
            className="rounded-2xl border border-slate-200 p-4 text-sm leading-6"
          >
            <p className="font-semibold text-slate-900">{ref.title}</p>
            <p className="text-slate-600">
              {"section" in ref ? ref.section : ref.reference}
            </p>
            <p className="mt-2 text-xs text-emerald-800">
              {"nature" in ref
                ? ref.nature === "cadrage"
                  ? "Document de cadrage · ne constitue pas une preuve historique"
                  : "Référence de contenu"
                : ref.origin === "museum-partner"
                  ? "Donnée d’institution"
                  : "Documentation HERITIA"}
            </p>
            {source.uncertainty && (
              <p className="mt-2 text-xs text-[var(--heritia-memory-ink)]">
                {
                  {
                    incomplete: "Information incomplète",
                    disputed: "Interprétations contradictoires",
                    "oral-tradition": "Tradition orale",
                    interpretation: "Interprétation",
                  }[source.uncertainty]
                }
              </p>
            )}
            {source.note && <p className="mt-2 text-xs">{source.note}</p>}
            {"rights" in ref && ref.rights && (
              <p className="mt-2 text-xs">Droits : {ref.rights}</p>
            )}
            {"license" in ref && ref.license && (
              <p className="text-xs">Licence : {ref.license}</p>
            )}
            {"originalSources" in ref &&
              ref.originalSources?.map((original) => (
                <p key={original.id} className="mt-2">
                  {safeUrl(original.url) ? (
                    <a
                      href={safeUrl(original.url)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-800 underline"
                    >
                      {original.title} ↗
                    </a>
                  ) : (
                    original.title
                  )}
                </p>
              ))}
          </article>
        );
      })}
    </section>
  );
}
export function GuardianConnections({
  context,
  onNavigate,
}: {
  context: GuardianContext;
  onNavigate: () => void;
}) {
  return (
    <section aria-label="Connexions" className="space-y-4">
      <h3 className="text-lg font-semibold text-[var(--heritia-blue)]">
        Suivre les liens
      </h3>
      <p className="text-sm leading-6 text-slate-600">
        {context.currentEntity?.title ?? context.currentModule}
      </p>
      {!context.relatedEntities.length && (
        <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          Aucune relation documentée n’est disponible pour ce contexte.
        </p>
      )}
      <ul className="space-y-3 border-l border-emerald-200 pl-4">
        {context.relatedEntities.map((connection, index) => (
          <li
            key={`${connection.entity.id}-${index}`}
            className="rounded-2xl border border-slate-200 p-4"
          >
            <p className="text-xs text-slate-600">{connection.relation}</p>
            {connection.entity.href ? (
              <Link
                to={connection.entity.href}
                onClick={onNavigate}
                className="mt-1 block break-words text-sm font-semibold text-emerald-900 hover:underline"
              >
                {connection.entity.title} ↗
              </Link>
            ) : (
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {connection.entity.title}
              </p>
            )}
            <p className="mt-2 text-xs text-slate-500">
              {connection.nature === "editorial"
                ? "Lien éditorial entre thèmes, sans relation historique affirmée"
                : "Relation issue de la fiche source"}
            </p>
            {connection.source && (
              <p className="mt-1 text-xs text-slate-500">
                Source : {connection.source.reference.title}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
export function GuardianContextView({ context }: { context: GuardianContext }) {
  const dates = context.currentPeriod?.dates;
  const rows = [
    ["Module", context.currentModule],
    ["Domaine", context.currentDomain],
    ["Sujet", context.currentEntity?.title],
    ["Période", context.currentPeriod?.title],
    [
      "Dates",
      dates
        ? [dates.start, dates.end].filter(Boolean).join(" – ") ||
          dates.precision
        : context.currentObject?.date,
    ],
    ["Précision", dates?.start || dates?.end ? dates.precision : undefined],
    [
      "Territoire",
      context.currentTerritory?.title ?? context.currentObject?.origin,
    ],
    ["Musée", context.currentMuseum?.name],
    ["Collection", context.currentCollection?.title],
    ["Objet", context.currentObject?.title],
    ["Lecture", context.currentReading?.title],
  ].filter(([, value]) => value);
  return (
    <section>
      <h3 className="text-lg font-semibold text-[var(--heritia-blue)]">
        Ce que le Gardien voit
      </h3>
      <dl className="mt-5 space-y-4">
        {rows.map(([label, value]) => (
          <div key={label} className="border-b border-slate-100 pb-3">
            <dt className="text-xs text-slate-500">{label}</dt>
            <dd className="mt-1 break-words text-sm font-semibold text-slate-900">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-xs leading-6 text-slate-600">
        Ce contexte suit votre navigation. Il est distinct de votre conversation
        et de votre progression.
      </p>
    </section>
  );
}
