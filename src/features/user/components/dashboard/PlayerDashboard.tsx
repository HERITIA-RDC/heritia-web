import {
  Activity,
  ArrowRight,
  Award,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  CircleDashed,
  FileText,
  Gamepad2,
  RefreshCw,
  Route,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

import { useCommunities } from "@/features/communities/context/CommunitiesContext";
import { AUTH_INTERESTS } from "@/features/authentication/data/interests";
import { RDC_PROVINCES } from "@/features/authentication/data/provinces";
import { ConfirmDialog } from "@/shared/components/feedback/ConfirmDialog";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import { useAuth } from "@/shared/auth";
import { getProfileSummary } from "@/shared/profile";
import { useJourney } from "../../contexts/JourneyContext";

const contributionLabels = {
  draft: "Brouillon",
  submitted: "Soumise",
  "under-review": "En révision",
  approved: "Approuvée",
  rejected: "Refusée",
} as const;

function Metric({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
}) {
  return (
    <article data-scroll-reveal="fade-up" className="rounded-[24px] border border-[var(--heritia-blue-line)] bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <p className="max-w-32 text-sm leading-tight text-[var(--heritia-blue-soft)]">{label}</p>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--heritia-green-wash)] text-[var(--heritia-green)]">{icon}</span>
      </div>
      <strong className="mt-4 block text-2xl font-semibold text-[var(--heritia-blue)]">{value}</strong>
    </article>
  );
}

function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
      <section data-scroll-reveal="fade-up" className={`rounded-[24px] border border-[var(--heritia-blue-line)] bg-white p-5 sm:p-6 ${className}`}>
      {children}
    </section>
  );
}

export function PlayerDashboard() {
  const {
    user,
    interests,
    province,
    profileLabel,
    profileDetails,
    playerOverview,
    playerOverviewStatus,
    playerOverviewError,
    refreshPlayerOverview,
    activatePlayerMode,
  } = useAuth();
  const journey = useJourney();
  const journeyBadges = journey.badges;
  const journeyExpeditions = journey.expeditions;
  const communities = useCommunities();
  const toast = useToast();
  const [activationOpen, setActivationOpen] = useState(false);
  const [activating, setActivating] = useState(false);

  const activeExpedition = journeyExpeditions.find(
    (expedition) => journey.expeditionStatus(expedition) === "active",
  );
  const nextExpedition = journeyExpeditions.find(
    (expedition) => journey.expeditionStatus(expedition) === "available",
  );
  const myContributions = communities.data.contributions.filter(
    (item) => item.author.id === user?.id,
  );
  const favoriteThemes = AUTH_INTERESTS.filter((item) =>
    interests.includes(item.id),
  );
  const provinceName = RDC_PROVINCES.find((item) => item.id === province)?.name;
  const profileSummary = getProfileSummary(profileDetails);
  const statistics = playerOverview?.statistics;
  const independentExplorer =
    playerOverview?.profileType === "independent"
    && playerOverview.playerMode === "EXPLORER";

  async function activateIndependentPlayer() {
    setActivating(true);

    try {
      await activatePlayerMode();
      toast.success(
        "Mode joueur activé",
        "Votre progression est maintenant reliée à ce compte, sans institution imposée.",
      );
    } catch (error) {
      toast.error(
        "Activation impossible",
        error instanceof Error ? error.message : "Réessayez plus tard.",
      );
    } finally {
      setActivating(false);
    }
  }

  return (
    <div className="space-y-6">
      {playerOverviewStatus === "loading" && !playerOverview && (
        <Panel>
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <RefreshCw
              className="h-4 w-4 animate-spin text-emerald-800"
              aria-hidden="true"
            />
            Synchronisation de votre compte joueur.
          </div>
        </Panel>
      )}

      {playerOverviewStatus === "error" && (
        <Panel>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-red-900">
                Données du joueur indisponibles
              </h2>
              <p className="mt-1 text-sm leading-6 text-red-700">
                {playerOverviewError}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void refreshPlayerOverview()}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 text-sm font-semibold text-red-800 transition hover:bg-red-50"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Réessayer
            </button>
          </div>
        </Panel>
      )}

      {independentExplorer && (
        <Panel className="border-emerald-200 bg-emerald-50/55">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-white">
                <Gamepad2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-semibold text-[var(--heritia-blue)]">
                  Devenez un Gardien de la Mémoire
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-emerald-900/75">
                  Activez les quiz, expéditions, badges et votre progression
                  persistante. Votre compte reste indépendant et aucune
                  institution ne vous sera attribuée automatiquement.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActivationOpen(true)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-emerald-900 px-5 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              Passer en mode joueur
            </button>
          </div>
        </Panel>
      )}

      {playerOverview && playerOverview.affiliation.status !== "NONE" && (
        <Panel>
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold text-[var(--heritia-blue)]">
                {playerOverview.affiliation.institution?.name
                  ?? playerOverview.affiliation.declaredInstitutionName
                  ?? "Établissement déclaré"}
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {affiliationMessage(playerOverview.affiliation.status)}
              </p>
              {playerOverview.documentVerificationStatus !== "NOT_REQUIRED" && (
                <p className="mt-2 text-xs font-semibold text-slate-500">
                  Justificatifs : {documentStatusLabel(
                    playerOverview.documentVerificationStatus,
                  )}
                </p>
              )}
            </div>
          </div>
        </Panel>
      )}

      <header className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--heritia-green-line)] bg-[var(--heritia-green-soft)] px-3 py-1 text-xs text-[var(--heritia-green-ink)]"><span className="size-1.5 rounded-full bg-[var(--heritia-green)]" />Espace personnel</span>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--heritia-blue)] sm:text-3xl">Bienvenue, {user?.name?.trim().split(/\s+/)[0] ?? "Explorateur"}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--heritia-blue-soft)]">La progression des expéditions est actuellement conservée sur cet appareil. La synchronisation avec votre compte est en cours de développement.</p>
          {profileLabel && <p className="mt-1 text-xs text-[var(--heritia-blue-soft)]">{profileLabel}</p>}
        </div>
        <Link to="/explorer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--heritia-green)] px-5 text-sm font-semibold text-white hover:bg-[var(--heritia-green-hover)]">Voir les contenus <ArrowRight className="size-4" /></Link>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric icon={<Route className="h-5 w-5" />} label="Expéditions commencées" value={statistics?.expeditionsStarted ?? "—"} />
        <Metric icon={<CheckCircle2 className="h-5 w-5" />} label="Expéditions terminées" value={statistics?.expeditionsCompleted ?? "—"} />
        <Metric icon={<BookOpenCheck className="h-5 w-5" />} label="Activités terminées" value={statistics?.activitiesCompleted ?? "—"} />
        <Metric icon={<Award className="h-5 w-5" />} label="Badges obtenus" value={statistics?.badgesEarned ?? "—"} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)]">
        <div className="space-y-5">
          <Panel>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold text-[var(--heritia-blue)]">
                Parcours en cours
              </h2>
              <Link to="/profile/expeditions" className="text-xs font-bold text-emerald-800 hover:underline">
                Voir les expéditions
              </Link>
            </div>
            {activeExpedition ? (
              <div className="mt-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-emerald-700">À poursuivre</p>
                    <h3 className="mt-1 text-xl font-semibold text-[var(--heritia-blue)]">{activeExpedition.title}</h3>
                  </div>
                  <strong className="text-sm text-emerald-900">
                    {journey.expeditionProgress(activeExpedition)} %
                  </strong>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-700"
                    style={{ width: `${journey.expeditionProgress(activeExpedition)}%` }}
                  />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{activeExpedition.summary}</p>
                <Link to="/profile/expeditions" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-900 hover:underline">
                  Continuer le parcours <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5">
                <h3 className="text-sm font-semibold text-slate-900">Aucune expédition active</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {nextExpedition
                    ? `Le parcours « ${nextExpedition.title} » est disponible.`
                    : "Les parcours disponibles apparaîtront ici."}
                </p>
                <Link to="/profile/expeditions" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-900 hover:underline">
                  Découvrir les parcours <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </Panel>

          <Panel>
            <h2 className="text-base font-semibold text-[var(--heritia-blue)]">
              Activité récente
            </h2>
            {journey.state.events.length ? (
              <ol className="mt-5 divide-y divide-slate-100">
                {journey.state.events.slice(0, 4).map((event) => {
                  const expedition = journeyExpeditions.find((item) => item.id === event.expeditionId);
                  return (
                    <li key={event.id} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                        <Activity className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {event.type === "start" ? "Expédition commencée" : "Étape terminée"}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {expedition?.title ?? "Parcours culturel"} · {new Date(event.at).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <p className="mt-5 text-sm leading-6 text-slate-600">Votre activité apparaîtra après le démarrage d’une expédition.</p>
            )}
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[var(--heritia-blue)]">
                Contributions
              </h2>
              <strong className="text-xl text-[var(--heritia-blue)]">
                {communities.status === "loading" ? "—" : myContributions.length}
              </strong>
            </div>
            {communities.status === "loading" ? (
              <p className="mt-4 text-sm text-slate-500">Chargement des contributions…</p>
            ) : communities.status === "error" ? (
              <p className="mt-4 text-sm leading-6 text-red-700">{communities.errorMessage}</p>
            ) : myContributions.length ? (
              <ul className="mt-4 space-y-3">
                {myContributions.slice(0, 3).map((item) => (
                  <li key={item.id} className="rounded-xl bg-slate-50 p-3">
                    <p className="truncate text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{contributionLabels[item.status]}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-6 text-slate-600">Aucune contribution enregistrée pour ce compte.</p>
            )}
            <Link to="/communautes/contribuer" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-900 hover:underline">
              Nouvelle contribution <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Panel>

          <Panel>
            <div className="flex items-center gap-3">
              <CircleDashed className="h-5 w-5 text-slate-400" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[var(--heritia-blue)]">Quiz et évaluations</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Aucun résultat validé n’est encore relié à votre profil.
            </p>
            <Link to="/profile/quiz" className="mt-4 inline-flex text-sm font-semibold text-[var(--heritia-green)] hover:underline">Voir mes résultats</Link>
          </Panel>

          <Panel>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[var(--heritia-blue)]">Mon profil</h2>
              <Link to="/profile/account" className="text-xs font-bold text-[var(--heritia-green)] hover:underline">Voir le profil</Link>
            </div>
            {profileSummary.length ? (
              <dl className="mt-4 space-y-3">
                {profileSummary.slice(0, 4).map((item) => (
                  <div key={item.label}>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{item.label}</dt>
                    <dd className="mt-1 text-sm text-slate-800">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-4 text-sm text-slate-600">Complétez vos informations personnelles.</p>
            )}
            {(favoriteThemes.length > 0 || provinceName) && (
              <div className="mt-5 border-t border-slate-100 pt-4">
                {provinceName && <p className="text-xs text-slate-500">Province : <strong className="text-slate-800">{provinceName}</strong></p>}
                {favoriteThemes.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {favoriteThemes.slice(0, 3).map((item) => (
                      <span key={item.id} className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-900">{item.label}</span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Panel>
        </div>
      </div>

      <Panel>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <FileText className="mt-0.5 h-5 w-5 text-emerald-800" aria-hidden="true" />
            <div>
              <h2 className="font-semibold text-[var(--heritia-blue)]">Passeport culturel</h2>
              <p className="mt-1 text-sm text-slate-600">
                {journey.badgeCount} badge{journey.badgeCount === 1 ? "" : "s"} obtenu{journey.badgeCount === 1 ? "" : "s"} sur {journeyBadges.length} disponibles.
              </p>
            </div>
          </div>
          <Link to="/profile/passport" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 text-sm font-bold text-white hover:bg-emerald-800">
            Ouvrir le Passeport <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Panel>

      <ConfirmDialog
        open={activationOpen}
        title="Activer le mode joueur ?"
        description="Cette activation conserve votre compte, votre historique et vos préférences. Elle initialise une progression indépendante sans rattachement institutionnel."
        confirmLabel={activating ? "Activation en cours" : "Activer le mode joueur"}
        cancelLabel="Annuler"
        onOpenChange={setActivationOpen}
        onConfirm={activateIndependentPlayer}
      />
    </div>
  );
}

function affiliationMessage(status: "DECLARED" | "VERIFIED" | "REVOKED") {
  if (status === "VERIFIED") {
    return "Votre rattachement a été vérifié par votre établissement.";
  }

  if (status === "REVOKED") {
    return "Ce rattachement n'est plus actif. Contactez l'établissement si cette situation est incorrecte.";
  }

  return "Votre rattachement est enregistré. L'établissement doit encore vérifier vos informations scolaires.";
}

function documentStatusLabel(
  status:
    | "PENDING_REVIEW"
    | "VERIFIED"
    | "REVISION_REQUIRED"
    | "REJECTED",
) {
  const labels = {
    PENDING_REVIEW: "en cours d'examen par l'établissement",
    VERIFIED: "vérifiés",
    REVISION_REQUIRED: "document à remplacer",
    REJECTED: "non validés",
  } as const;

  return labels[status];
}
