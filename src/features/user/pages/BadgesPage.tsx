import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  FragmentFrame,
  type FragmentState,
} from "@/shared/components/progression";
import { useJourney } from "../contexts/JourneyContext";
import { heritiaMotion } from "@/shared/motion/heritiaMotion";
import { EmptyState, Loader } from "@/shared/components/feedback";
import { useExpeditions } from "@/features/expeditions/hooks/useExpeditions";
import {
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
  const { resource, reload } = useExpeditions();
  const journeyBadges = journey.badges;
  const journeyExpeditions = journey.expeditions;
  const reducedMotion = useReducedMotion();
  if (resource.status === "loading") {
    return <Loader label="Chargement des distinctions" />;
  }
  if (resource.status === "error") {
    return (
      <EmptyState
        title="Les distinctions sont indisponibles"
        description={resource.message}
        action={{ label: "Réessayer", onClick: reload }}
      />
    );
  }
  const badgesInProgress = journeyBadges.filter(
    (badge) => journey.badgeStatus(badge) === "progress",
  ).length;
  const completedExpeditions = journeyExpeditions.filter(
    (expedition) => journey.expeditionStatus(expedition) === "completed",
  ).length;
  const collectionStats = [
    {
      value: journey.badgeCount,
      label: "Révélées",
      shortLabel: "Révélées",
      accent: "text-[var(--heritia-blue)]",
    },
    {
      value: badgesInProgress,
      label: "En cours",
      shortLabel: "En cours",
      accent: "text-[var(--heritia-memory-ink)]",
    },
    {
      value: completedExpeditions,
      label: "Expéditions",
      shortLabel: "Expéditions",
      accent: "text-[var(--heritia-blue)]",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Distinctions du voyage"
        title="Mes badges"
        description="Chaque distinction évoque une rencontre avec un savoir. Voyez celles déjà révélées et celles qui restent à découvrir."
      />
      <section className="relative overflow-hidden rounded-3xl border border-[var(--heritia-memory-line)] bg-gradient-to-br from-[var(--heritia-memory-wash)] via-white to-emerald-50/70 p-6 shadow-[0_24px_70px_-42px_rgba(6,78,59,.48)] sm:p-8 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,.85fr)] lg:items-center lg:gap-10">
        <span
          aria-hidden="true"
          className="absolute -left-24 -top-28 h-64 w-64 rounded-full border-[28px] border-[var(--heritia-memory-accent)]/5"
        />
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[var(--heritia-memory-ink)]">
            Collection personnelle
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight text-[var(--heritia-blue)] sm:text-4xl">
            Une mémoire qui grandit à chaque parcours
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-700">
            Chaque distinction conserve la trace d’un savoir rencontré. Votre
            collection se révèle au rythme des expéditions réellement achevées.
          </p>
          <dl className="mt-6 grid grid-cols-3 gap-2 sm:max-w-xl sm:gap-3">
            {collectionStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`rounded-lg border px-3 py-3.5 sm:px-4 ${index === 1 ? "border-[var(--heritia-memory-line)]/70 bg-[var(--heritia-memory-wash)]/45" : "border-emerald-900/10 bg-white/55"}`}
              >
                <dt className="text-[9px] font-bold uppercase tracking-[.12em] text-slate-600 sm:text-[10px]">
                  {stat.label}
                </dt>
                <dd className={`mt-2 text-2xl font-semibold ${stat.accent}`}>
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div
          aria-hidden="true"
          className="relative mx-auto mt-9 aspect-square w-full max-w-[280px] sm:max-w-[320px] lg:mt-0"
        >
          <div className="absolute inset-[8%] rounded-full border border-[var(--heritia-memory-line)]/55" />
          <div className="absolute inset-[22%] rounded-full border border-dashed border-emerald-700/30" />
          <div className="absolute inset-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--heritia-memory-line)] to-transparent" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-emerald-700/30 to-transparent" />
          <motion.div
            data-memory-orbit="true"
            className="absolute inset-[5%]"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: heritiaMotion.duration.orbit,
              repeat: Infinity,
              ease: heritiaMotion.ease.linear,
            }}
          >
            {collectionStats.map((stat, index) => {
              const positions = [
                "left-1/2 top-0 -translate-x-1/2",
                "bottom-[9%] right-[2%]",
                "bottom-[9%] left-[2%]",
              ];
              return (
                <div
                  key={stat.label}
                  data-memory-satellite="true"
                  className={`absolute ${positions[index]}`}
                >
                  <motion.span
                    animate={reducedMotion ? undefined : { rotate: -360 }}
                    whileHover={reducedMotion ? undefined : { scale: 1.07 }}
                    transition={{
                      rotate: {
                        duration: heritiaMotion.duration.orbit,
                        repeat: Infinity,
                        ease: heritiaMotion.ease.linear,
                      },
                      scale: {
                        duration: heritiaMotion.duration.short,
                        ease: heritiaMotion.ease.calm,
                      },
                    }}
                    className="flex h-14 w-14 flex-col items-center justify-center rounded-full border border-white/90 bg-white/55 text-center shadow-[0_8px_22px_-15px_rgba(6,78,59,.65)] backdrop-blur-[3px] sm:h-16 sm:w-16"
                  >
                    <strong className={`text-base leading-none ${stat.accent}`}>
                      {stat.value}
                    </strong>
                    <span className="mt-1 max-w-12 text-[7px] font-bold uppercase leading-[1.1] tracking-[.08em] text-slate-600 sm:text-[8px]">
                      {stat.shortLabel}
                    </span>
                  </motion.span>
                </div>
              );
            })}
          </motion.div>
          <div className="absolute inset-[34%] flex items-center justify-center rounded-full border border-emerald-300/70 bg-white/65 text-center shadow-[0_14px_35px_-22px_rgba(6,78,59,.7)] backdrop-blur-[4px]">
            <span className="text-[10px] font-bold uppercase leading-4 tracking-[.16em] text-[var(--heritia-blue)]">
              Mémoire
              <br />
              HERITIA
            </span>
          </div>
        </div>
      </section>
      <Panel>
        <SectionTitle
          title="Toutes les distinctions"
          href="/profile/expeditions"
          link="Voir les expéditions"
        />
        {journeyBadges.length === 0 ? (
          <EmptyState
            compact
            title="Aucune distinction publiée"
            description="Les badges apparaîtront lorsqu’une expédition publiée leur associera une récompense."
          />
        ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {journeyBadges.map((badge, index) => {
            const status = journey.badgeStatus(badge);
            const expedition = journeyExpeditions.find(
              (item) => item.id === badge.expeditionId,
            );
            const progress = expedition
              ? journey.expeditionProgress(expedition)
              : 0;
            const fragmentState: FragmentState =
              journey.unlockingBadgeId === badge.id
                ? "unlocking"
                : status === "unlocked"
                  ? "unlocked"
                  : "locked";
            return (
              <motion.div key={badge.id} layout className="min-w-0">
                <FragmentFrame
                  state={fragmentState}
                  label={
                    fragmentState === "unlocking"
                      ? "Mémoire en révélation"
                      : status === "unlocked"
                        ? "Fragment déverrouillé"
                        : status === "progress"
                          ? "Fragment en progression"
                          : "Fragment verrouillé"
                  }
                  onAnimationComplete={journey.finishBadgeUnlock}
                >
                  <article
                    className={`relative overflow-hidden rounded-2xl border p-5 ${status === "unlocked" ? "border-emerald-300 bg-gradient-to-br from-emerald-50 to-white shadow-md shadow-emerald-950/5" : status === "progress" ? "border-emerald-200 bg-white" : "border-slate-200 bg-slate-50/70"}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-full border-4 text-xl font-bold ${status === "unlocked" ? "border-emerald-300 bg-emerald-900 text-white" : status === "progress" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-[var(--heritia-memory-line)] bg-white text-[var(--heritia-memory-ink)]"}`}
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${status === "unlocked" ? "bg-emerald-100 text-emerald-900" : status === "progress" ? "border border-emerald-200 bg-white text-emerald-900" : "bg-[var(--heritia-memory-wash)] text-[var(--heritia-memory-ink)]"}`}
                      >
                        {statusLabel[status]}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-[var(--heritia-blue)]">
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
                            : `Terminer « ${expedition.title} »`}
                        </p>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-emerald-700 transition-[width] motion-reduce:transition-none"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <p className="mt-2 text-xs text-slate-500">
                          {progress} % des étapes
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
                </FragmentFrame>
              </motion.div>
            );
          })}
        </div>
        )}
      </Panel>
    </div>
  );
}
