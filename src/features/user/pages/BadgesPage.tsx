import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { journeyBadges, journeyExpeditions } from "../data/journey-catalog";
import { useJourney } from "../contexts/JourneyContext";
import {
  DemoNote,
  PageHeading,
  Panel,
  SectionTitle,
} from "../components/UserParts";

const statusLabel = {
  unlocked: "Débloqué",
  progress: "En progression",
  locked: "Verrouillé",
} as const;

export function BadgesPage() {
  const journey = useJourney();
  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Distinctions du voyage"
        title="Mes badges"
        description="Chaque distinction évoque une rencontre avec un savoir. Voyez celles déjà révélées et celles qui restent à découvrir."
      />
      <div className="rounded-3xl border border-amber-200 bg-[#f5f0e4] p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-amber-900">
          Collection personnelle
        </p>
        <p className="mt-3 font-serif text-3xl font-semibold text-emerald-950 sm:text-4xl">
          {journey.badgeCount} distinction{journey.badgeCount > 1 ? "s" : ""}{" "}
          révélée{journey.badgeCount > 1 ? "s" : ""}
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-700">
          Les cinq noms de badges proviennent du Manifeste HERITIA. Les règles
          interactives présentées ici sont uniquement celles du prototype local.
        </p>
      </div>
      {!journey.badgeCount && (
        <EmptyState
          title="Votre collection commence ici"
          description="Parcourez les distinctions ci-dessous et commencez une expédition de démonstration pour révéler la première."
          className="rounded-2xl border border-slate-200 bg-white"
        />
      )}
      <DemoNote>
        Catalogue de démonstration : les conditions des trois premiers badges
        servent à tester le lien entre expéditions et Passeport. Les deux autres
        conditions ne sont pas encore définies.
      </DemoNote>
      <Panel>
        <SectionTitle
          title="Toutes les distinctions"
          href="/profile/expeditions"
          link="Voir les expéditions"
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {journeyBadges.map((badge, index) => {
            const status = journey.badgeStatus(badge);
            const expedition = journeyExpeditions.find(
              (item) => item.id === badge.expeditionId,
            );
            const progress = expedition
              ? journey.expeditionProgress(expedition)
              : 0;
            return (
              <motion.div key={badge.id} layout className="min-w-0">
                {status === "locked" && (
                  <EmptyState
                    compact
                    variant="locked"
                    title="Distinction à révéler"
                    className="mb-2"
                  />
                )}
                <article
                  className={`relative overflow-hidden rounded-2xl border p-5 ${status === "unlocked" ? "border-amber-300 bg-gradient-to-br from-[#fff8e7] to-white shadow-md" : "border-slate-200 bg-slate-50/70"}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full border-4 text-xl font-bold ${status === "unlocked" ? "border-amber-300 bg-emerald-900 text-amber-100" : "border-slate-200 bg-white text-emerald-900"}`}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${status === "unlocked" ? "bg-amber-100 text-amber-900" : status === "progress" ? "bg-emerald-100 text-emerald-900" : "bg-slate-200 text-slate-700"}`}
                    >
                      {statusLabel[status]}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-slate-950">
                    {badge.name}
                  </h3>
                  <p className="mt-2 min-h-14 text-sm leading-6 text-slate-600">
                    {badge.description}
                  </p>
                  {expedition ? (
                    <>
                      <p className="mt-4 text-xs font-medium text-slate-600">
                        {status === "unlocked"
                          ? "Parcours achevé"
                          : `Prototype : terminer « ${expedition.title} »`}
                      </p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-emerald-700 transition-[width] motion-reduce:transition-none"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        {progress} % des étapes de démonstration
                      </p>
                      <Link
                        to="/profile/expeditions"
                        className="mt-4 inline-block text-sm font-semibold text-emerald-800 hover:underline"
                      >
                        Voir le parcours
                      </Link>
                    </>
                  ) : (
                    <p className="mt-4 text-xs text-slate-500">
                      Condition de déblocage à définir.
                    </p>
                  )}
                </article>
              </motion.div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
