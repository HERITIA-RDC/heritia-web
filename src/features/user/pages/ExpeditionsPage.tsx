import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FragmentFrame } from "@/shared/components/progression";
import { useJourney, type ExpeditionStatus } from "../contexts/JourneyContext";
import { PageHeading } from "../components/UserParts";
import { EmptyState, Loader } from "@/shared/components/feedback";
import { useExpeditions } from "@/features/expeditions/hooks/useExpeditions";

const statusText: Record<ExpeditionStatus, string> = {
  locked: "Verrouillée",
  available: "Disponible",
  active: "En cours",
  completed: "Terminée",
};

export function ExpeditionsPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const journey = useJourney();
  const { resource, reload } = useExpeditions();
  const journeyExpeditions = journey.expeditions;
  const journeyBadges = journey.badges;
  const reducedMotion = useReducedMotion();
  if (resource.status === "loading") {
    return <Loader label="Chargement des expéditions" />;
  }
  if (resource.status === "error") {
    return (
      <EmptyState
        title="Les expéditions sont indisponibles"
        description={resource.message}
        action={{ label: "Réessayer", onClick: reload }}
      />
    );
  }
  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Parcours d'exploration"
        title="Mes expéditions"
        description="Avancez d'une trace à l'autre pour relier mémoire, cultures et patrimoine."
      />
      {journeyExpeditions.length === 0 && (
        <EmptyState
          title="Aucune expédition publiée"
          description="Les parcours validés apparaîtront ici après leur publication par HERITIA."
        />
      )}
      <div className="grid min-w-0 gap-6 min-[700px]:grid-cols-2 min-[1200px]:grid-cols-3">
        {journeyExpeditions.map((expedition, index) => {
          const status = journey.expeditionStatus(expedition);
          const progress = journey.expeditionProgress(expedition);
          const prerequisite = journeyExpeditions.find(
            (item) => item.id === expedition.prerequisiteId,
          );
          const badge = journeyBadges.find(
            (item) => item.id === expedition.badgeId,
          );
          return (
            <motion.article
              key={expedition.id}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.24,
                delay: reducedMotion ? 0 : index * 0.05,
              }}
              className="min-w-0"
            >
              <FragmentFrame
                state={
                  journey.unlockingExpeditionId === expedition.id
                    ? "unlocking"
                    : status === "locked"
                      ? "locked"
                      : "unlocked"
                }
                label={
                  journey.unlockingExpeditionId === expedition.id
                    ? "Mémoire en révélation"
                    : status === "locked"
                      ? "Fragment verrouillé"
                      : "Fragment déverrouillé"
                }
                onAnimationComplete={journey.finishExpeditionUnlock}
              >
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                  <div className="relative h-48 overflow-hidden bg-[var(--heritia-blue)] sm:h-56">
                    <img
                      loading="lazy"
                      src={expedition.image}
                      alt={`Image associée au thème ${expedition.theme}`}
                      className={`h-full w-full object-cover ${status === "locked" ? "saturate-50" : ""}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062e28]/90 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
                      <p className="text-xs font-bold uppercase tracking-[.18em]">
                        {expedition.theme}
                      </p>
                      <span className="rounded-full border border-white/30 bg-[var(--heritia-blue)]/70 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                        {statusText[status]}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h2 className="text-2xl font-semibold text-[var(--heritia-blue)]">
                      {expedition.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {expedition.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      <span>
                        {
                          expedition.steps.filter((step) =>
                            journey.state.completedStepIds.includes(step.id),
                          ).length
                        }{" "}
                        / {expedition.steps.length} étapes
                      </span>
                      <span>{progress} %</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-700 transition-[width] motion-reduce:transition-none"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    {status === "locked" && (
                      <p className="mt-5 rounded-xl bg-slate-100 p-3 text-sm text-slate-700">
                        Terminez « {prerequisite?.title} » pour
                        ouvrir ce parcours.
                      </p>
                    )}
                    {status === "available" && (
                      <button
                        onClick={() => journey.startExpedition(expedition.id)}
                        className="mt-5 rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
                      >
                        Commencer l'expédition
                      </button>
                    )}
                    {status === "active" && (
                      <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                        <h3 className="text-sm font-semibold text-emerald-900">
                          Étapes de découverte
                        </h3>
                        {expedition.steps.map((step) => {
                          const done = journey.state.completedStepIds.includes(
                            step.id,
                          );
                          return (
                            <div
                              key={step.id}
                              className={`rounded-xl border p-4 ${done ? "border-emerald-200 bg-emerald-50" : "border-slate-200"}`}
                            >
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                  <p className="font-semibold text-slate-900">
                                    {step.title}
                                  </p>
                                  <p className="mt-1 text-sm leading-6 text-slate-600">
                                    {step.description}
                                  </p>
                                  {step.content && <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-700">{step.content}</p>}
                                  {step.task && <p className="mt-3 text-sm font-medium text-slate-800">Consigne : {step.task}</p>}
                                  {step.quiz && !done && <label className="mt-3 block text-sm font-medium text-slate-800">{step.quiz}<input type="text" value={answers[step.id] ?? ""} onChange={(event) => setAnswers((current) => ({ ...current, [step.id]: event.target.value }))} maxLength={2000} className="mt-2 block w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Votre réponse" /></label>}
                                </div>
                                <span className="text-xs font-semibold text-emerald-800">
                                  {done ? "Découverte" : "À découvrir"}
                                </span>
                              </div>
                              {!done && (
                                <button
                                  onClick={() =>
                                    journey.completeStep(expedition.id, step.id, answers[step.id])
                                  }
                                  disabled={Boolean(step.quiz && !answers[step.id]?.trim())}
                                  className="mt-3 rounded-full border border-emerald-700 px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-50"
                                >
                                  Valider cette étape
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {status === "completed" && (
                      <p className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-[var(--heritia-blue)]">
                        Parcours terminé. Distinction révélée : {badge?.name}.
                      </p>
                    )}
                    <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                      Distinction associée :{" "}
                      <Link
                        to="/profile/badges"
                        className="font-semibold text-emerald-800 hover:underline"
                      >
                        {badge?.name}
                      </Link>
                    </div>
                  </div>
                </div>
              </FragmentFrame>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
