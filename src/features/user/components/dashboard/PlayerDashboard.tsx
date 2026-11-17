import {
  Activity,
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  CircleDashed,
  Compass,
  FileText,
  Pencil,
  Route,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

import { useCommunities } from "@/features/communities/context/CommunitiesContext";
import { AUTH_INTERESTS } from "@/features/authentication/data/interests";
import { RDC_PROVINCES } from "@/features/authentication/data/provinces";
import { Avatar } from "@/shared/components/ui/Avatar";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import { useAuth } from "@/shared/auth";
import {
  ProfileDetailsModal,
  getProfileSummary,
} from "@/shared/profile";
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
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
          {icon}
        </span>
        <strong className="text-2xl font-bold tracking-tight text-emerald-950">
          {value}
        </strong>
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[.12em] text-slate-500">
        {label}
      </p>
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
    <section className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 ${className}`}>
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
    profileType,
    profileDetails,
    updateProfileDetails,
  } = useAuth();
  const journey = useJourney();
  const journeyBadges = journey.badges;
  const journeyExpeditions = journey.expeditions;
  const communities = useCommunities();
  const toast = useToast();
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const startedCount = journey.state.startedIds.length;
  const completedExpeditions = journeyExpeditions.filter(
    (expedition) => journey.expeditionStatus(expedition) === "completed",
  ).length;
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

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar
              src={user?.avatar}
              name={user?.name}
              size="xl"
              shape="circle"
              className="h-16 w-16 shrink-0 border-2 border-white ring-1 ring-slate-200 sm:h-20 sm:w-20"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-emerald-800">
                Tableau de bord
              </p>
              <h1 className="mt-1 truncate text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
                {user?.name ?? "Votre espace"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {profileLabel || user?.role} · Niveau {user?.level ?? 1}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/profile/passport"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-50 px-4 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Mon Passeport
            </Link>
            <Link
              to="/profile/settings"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
              Paramètres
            </Link>
          </div>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric icon={<Route className="h-5 w-5" />} label="Expéditions commencées" value={startedCount} />
        <Metric icon={<CheckCircle2 className="h-5 w-5" />} label="Expéditions terminées" value={completedExpeditions} />
        <Metric icon={<BookOpenCheck className="h-5 w-5" />} label="Étapes découvertes" value={journey.completedCount} />
        <Metric icon={<Award className="h-5 w-5" />} label="Badges obtenus" value={journey.badgeCount} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)]">
        <div className="space-y-5">
          <Panel>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-bold uppercase tracking-[.12em] text-emerald-950">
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
                    <h3 className="mt-1 text-xl font-semibold text-slate-950">{activeExpedition.title}</h3>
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
            <h2 className="text-sm font-bold uppercase tracking-[.12em] text-emerald-950">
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
              <h2 className="text-sm font-bold uppercase tracking-[.12em] text-emerald-950">
                Contributions
              </h2>
              <strong className="text-xl text-emerald-950">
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
              <h2 className="text-sm font-bold uppercase tracking-[.12em] text-emerald-950">Quiz et évaluations</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Aucun résultat validé n’est encore relié à votre profil.
            </p>
          </Panel>

          <Panel>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-bold uppercase tracking-[.12em] text-emerald-950">Mon profil</h2>
              {profileType && (
                <button type="button" onClick={() => setProfileModalOpen(true)} className="text-xs font-bold text-emerald-800 hover:underline">
                  Modifier
                </button>
              )}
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
              <h2 className="font-semibold text-slate-950">Passeport culturel</h2>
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

      {profileType && (
        <ProfileDetailsModal
          open={profileModalOpen}
          profileType={profileType}
          initialValue={profileDetails}
          onOpenChange={setProfileModalOpen}
          onConfirm={(draft) => {
            updateProfileDetails(draft.details);
            toast.success("Informations du profil enregistrées");
          }}
        />
      )}
    </div>
  );
}
