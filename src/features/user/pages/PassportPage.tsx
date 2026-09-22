import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, MapPinned } from "lucide-react";
import { Avatar } from "@/shared/components/ui/Avatar";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { useAuth } from "@/shared/auth";
import { cn } from "@/shared/utils/cn";
import { useCriticalImages } from "@/shared/loading/useCriticalImages";
import { RoutePending } from "@/core/router/RoutePending";
import {
  PageHeading,
  Panel,
  SectionTitle,
  DemoNote,
} from "../components/UserParts";
import { useJourney } from "../contexts/JourneyContext";
import {
  journeyBadges,
  journeyExpeditions,
  type JourneyExpedition,
} from "../data/journey-catalog";

type RevealState = "undiscovered" | "partial" | "discovered" | "explored";

// La carte du prototype révèle des traces de parcours, sans leur attribuer
// de territoire géographique tant que les données officielles sont absentes.
function getRevealState(
  expedition: JourneyExpedition,
  journey: ReturnType<typeof useJourney>,
): RevealState {
  const status = journey.expeditionStatus(expedition);

  if (status === "completed") return "explored";
  if (status === "active") {
    return journey.expeditionProgress(expedition) > 0
      ? "discovered"
      : "partial";
  }
  if (status === "available") return "partial";

  return "undiscovered";
}

function getTraceAppearance(
  state: RevealState,
  mapRevealed: boolean,
): { className: string; label: string } {
  if (!mapRevealed || state === "undiscovered") {
    return {
      className: "border-white/70 bg-white/45 text-emerald-900/55",
      label: "Encore inconnue",
    };
  }
  if (state === "explored") {
    return {
      className: "border-emerald-700/25 bg-emerald-800 text-white",
      label: "Expédition terminée",
    };
  }
  if (state === "discovered") {
    return {
      className: "border-emerald-500/30 bg-emerald-100 text-emerald-950",
      label: "En découverte",
    };
  }
  return {
    className: "border-emerald-300 bg-white/75 text-emerald-950",
    label: "Parcours accessible",
  };
}

function MemoryMap({
  expeditions,
}: {
  expeditions: { expedition: JourneyExpedition; state: RevealState }[];
}) {
  const revealed = expeditions.some((item) => item.state === "explored");
  return (
    <section
      className="min-w-0 rounded-3xl border border-emerald-900/10 bg-white p-4 shadow-sm sm:p-6"
      aria-label="Carte de mémoire"
    >
      <div className="flex items-start gap-3">
        <span className="rounded-xl bg-emerald-100 p-2 text-emerald-800">
          <MapPinned className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-emerald-950">
            Votre carte de mémoire
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Les traces du parcours de démonstration se révèlent au fil des
            expéditions. Les lieux et territoires attendent des données dédiées.
          </p>
        </div>
      </div>
      {!revealed && (
        <EmptyState
          compact
          variant="locked"
          title="Carte non encore révélée"
          description="Terminez la première expédition de démonstration pour ouvrir cette représentation de votre parcours."
          className="mt-5"
        />
      )}
      <div className="relative mt-3 overflow-hidden rounded-2xl border border-emerald-200 bg-[#eaf1e9] p-4 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #9fbaa8 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full border-[18px] border-emerald-700/5"
        />
        <div className="relative flex items-center justify-between gap-3 border-b border-emerald-900/10 pb-3">
          <span className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-900">
            Traces du parcours
          </span>
          <Compass className="h-4 w-4 text-emerald-700" aria-hidden="true" />
        </div>
        <div className="relative mt-4 grid gap-3 sm:grid-cols-3">
          {expeditions.map(({ expedition, state }, index) => {
            const appearance = getTraceAppearance(state, revealed);

            return (
              <div
                key={expedition.id}
                className={cn(
                  "min-h-28 rounded-xl border p-3",
                  "transition-colors duration-300 motion-reduce:transition-none",
                  appearance.className,
                )}
              >
                <span className="text-[10px] font-bold tracking-[.18em]">
                  TRACE {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-5 text-sm font-semibold leading-5">
                  {state === "undiscovered" || !revealed
                    ? "À révéler"
                    : expedition.title}
                </p>
                <p className="mt-1 text-[11px]">{appearance.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PassportPage() {
  const { user, profileLabel } = useAuth();
  const media = useCriticalImages([user?.avatar ?? ""]);
  const journey = useJourney();
  const reducedMotion = useReducedMotion();
  const unlocked = journeyBadges.filter(
    (item) => journey.badgeStatus(item) === "unlocked",
  );
  const completed = journeyExpeditions.filter(
    (item) => journey.expeditionStatus(item) === "completed",
  );
  // Le parcours culturel global n'est volontairement jamais quantifié
  // en pourcentage ; seules les étapes concrètes alimentent ce Passeport.
  const mapExpeditions = journeyExpeditions.map((expedition) => ({
    expedition,
    state: getRevealState(expedition, journey),
  }));
  const nextExpedition = journeyExpeditions.find((item) =>
    ["active", "available"].includes(journey.expeditionStatus(item)),
  );
  if (!media.ready)
    return (
      <div className="min-h-[60vh]" aria-busy="true">
        <RoutePending dashboard label="Préparation du Passeport culturel…" />
      </div>
    );
  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Un carnet à faire vivre"
        title="Passeport culturel"
        description="Votre identité et vos découvertes se rejoignent dans ce document personnel HERITIA."
      />
      <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]">
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="relative isolate min-w-0 overflow-hidden rounded-[1.75rem] border border-emerald-700/30 bg-gradient-to-br from-[#0d4b3c] via-[#123f35] to-[#092e2a] p-5 text-white shadow-[0_20px_45px_-28px_rgba(3,37,30,.8)] sm:p-7"
          aria-label="Passeport culturel de l'utilisateur"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full border-[22px] border-emerald-100/[.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, transparent 0 32px, rgba(255,255,255,.06) 33px, transparent 34px)",
            }}
          />
          <div className="relative flex flex-wrap items-start justify-between gap-3 border-b border-white/20 pb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.22em] text-emerald-100">
                HERITIA RDC
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                Passeport culturel
              </h2>
            </div>
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
              La mémoire nous relie
            </span>
          </div>
          <div className="relative mt-5 flex min-w-0 items-center gap-4">
            <Avatar
              src={user?.avatar}
              name={user?.name}
              size="xl"
              shape="circle"
              className="h-20 w-20 shrink-0 border-[3px] border-white/75 shadow-lg sm:h-24 sm:w-24"
            />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-200">
                Titulaire
              </p>
              <p className="mt-1 break-words text-xl font-bold leading-tight sm:text-2xl">
                {user?.name}
              </p>
              <p className="mt-1 text-sm text-emerald-100">
                {profileLabel || user?.role}
              </p>
            </div>
          </div>
          <div className="relative mt-5 grid grid-cols-2 gap-3 border-t border-white/20 pt-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                Niveau du compte
              </p>
              <p className="mt-1 text-xl font-semibold">{user?.level ?? 1}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                Distinctions
              </p>
              <p className="mt-1 text-xl font-semibold">{journey.badgeCount}</p>
            </div>
          </div>
          <div className="relative mt-4 rounded-xl border border-white/15 bg-white/[.07] px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
              Parcours de démonstration
            </p>
            <p className="mt-1 text-sm font-medium">
              {nextExpedition
                ? `À poursuivre : ${nextExpedition.title}`
                : "Expéditions de démonstration parcourues"}
            </p>
            <p className="mt-1 text-xs text-emerald-100">
              {journey.completedCount} étape
              {journey.completedCount > 1 ? "s" : ""} découverte
              {journey.completedCount > 1 ? "s" : ""}
            </p>
          </div>
        </motion.section>
        <MemoryMap expeditions={mapExpeditions} />
      </div>
      <DemoNote>
        Les étapes, distinctions et traces de carte ci-dessous proviennent du
        parcours interactif de démonstration. Les règles officielles de
        progression et les données territoriales restent à définir.
      </DemoNote>
      <div className="grid gap-5 md:grid-cols-2">
        <Panel>
          <SectionTitle
            title="Les étapes traversées"
            href="/profile/expeditions"
            link="Explorer"
          />
          {journey.state.events.length ? (
            <ol className="space-y-4 border-l-2 border-emerald-100 pl-5">
              {journey.state.events.slice(0, 4).map((event) => {
                const expedition = journeyExpeditions.find(
                  (item) => item.id === event.expeditionId,
                );
                const step = expedition?.steps.find(
                  (item) => item.id === event.stepId,
                );
                return (
                  <li key={event.id}>
                    <p className="font-semibold text-slate-900">
                      {step?.title ?? `Départ : ${expedition?.title}`}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {new Date(event.at).toLocaleDateString("fr-FR")}
                    </p>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="text-sm leading-7 text-slate-600">
              Aucune étape enregistrée. Votre première expédition ouvrira ce
              carnet.
            </p>
          )}
        </Panel>
        <Panel>
          <SectionTitle
            title="Distinctions portées"
            href="/profile/badges"
            link="Tous les badges"
          />
          {unlocked.length ? (
            <div className="flex flex-wrap gap-2">
              {unlocked.map((item) => (
                <span
                  key={item.id}
                  className="rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900"
                >
                  {item.name}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-7 text-slate-600">
              Votre première distinction attend la fin d'un parcours de
              découverte.
            </p>
          )}
        </Panel>
      </div>
      <Panel>
        <SectionTitle title="Territoires, patrimoines et parcours" />
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl bg-emerald-50 p-5">
            <p className="text-3xl font-semibold text-emerald-900">
              {completed.length}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              expédition{completed.length > 1 ? "s" : ""} terminée
              {completed.length > 1 ? "s" : ""} dans la démonstration
            </p>
          </div>
          <div className="rounded-xl bg-[#f5f0e4] p-5">
            <p className="text-3xl font-semibold text-emerald-900">—</p>
            <p className="mt-2 text-sm text-slate-600">
              territoires explorés : données non encore disponibles
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-5">
            <p className="text-3xl font-semibold text-emerald-900">—</p>
            <p className="mt-2 text-sm text-slate-600">
              patrimoines consultés : données non encore disponibles
            </p>
          </div>
        </div>
        <Link
          to="/profile/expeditions"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline"
        >
          Poursuivre mon exploration{" "}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Panel>
    </div>
  );
}
