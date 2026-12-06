import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Award, CircleCheck, CircleDashed, CircleOff, Compass, Copy, LockKeyhole, Route } from "lucide-react";
import { useAuth } from "@/shared/auth";
import { playerApi, playerMediaUrl, type PlayerPersonalProfile } from "@/shared/auth/player-api";
import { Avatar } from "@/shared/components/ui/Avatar";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import logoPattern from "@/assets/images/logo-Herita2.png";
import { useExpeditions } from "@/features/expeditions/hooks/useExpeditions";
import { useJourney, type ExpeditionStatus } from "../contexts/JourneyContext";
import { PageHeading, Panel } from "../components/UserParts";

function PassportMetric({ label, value, icon: Icon }: {
  label: string;
  value: number | string;
  icon: typeof Compass;
}) {
  return (
    <div className="flex min-h-[84px] flex-col justify-between rounded-xl border border-[var(--heritia-blue-line)] bg-white/80 px-3 py-2">
      <span className="text-[11px] font-semibold leading-4 text-[var(--heritia-blue)]">{label}</span>
      <div className="flex items-end justify-between gap-2">
        <strong className="text-[32px] font-semibold leading-none tabular-nums text-[var(--heritia-green)]">{value}</strong>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--heritia-blue-wash)] text-[var(--heritia-blue)]"><Icon className="size-5" aria-hidden="true" /></span>
      </div>
    </div>
  );
}

export function PersonalPassportPage() {
  const { user, playerOverview, playerOverviewStatus, profileDetails } = useAuth();
  const journey = useJourney();
  const { resource: expeditionResource } = useExpeditions();
  const toast = useToast();
  const [identity, setIdentity] = useState<PlayerPersonalProfile>();
  const passport = playerOverview?.culturalPassport;
  const statistics = playerOverview?.statistics;
  const completed = journey.expeditions.filter((item) => journey.expeditionStatus(item) === "completed");
  const earned = journey.badges.filter((item) => journey.badgeStatus(item) === "unlocked");
  const fragments = journey.expeditions.map((expedition) => ({ expedition, status: journey.expeditionStatus(expedition) }));
  const fragmentGroups: { label: string; icon: typeof Compass; statuses: ExpeditionStatus[]; empty: string }[] = [
    { label: "Disponibles", icon: CircleDashed, statuses: ["available", "active"], empty: "Aucun fragment accessible pour le moment." },
    { label: "Trouvés", icon: CircleCheck, statuses: ["completed"], empty: "Aucun fragment trouvé pour le moment." },
    { label: "Verrouillés", icon: LockKeyhole, statuses: ["locked"], empty: "Aucun fragment verrouillé." },
    { label: "Non disponibles", icon: CircleOff, statuses: [], empty: "L’API ne fournit pas encore cet état." },
  ];
  const institution = playerOverview?.affiliation.institution?.name
    ?? playerOverview?.affiliation.declaredInstitutionName;
  const profileLabel = playerOverview?.profileType === "student"
    ? "Étudiant"
    : playerOverview?.profileType === "pupil" ? "Élève" : "Indépendant";

  useEffect(() => {
    let active = true;
    void playerApi.getPersonalProfile()
      .then((profile) => { if (active) setIdentity(profile); })
      .catch(() => { /* Le nom du compte reste affiché si le profil détaillé est indisponible. */ });
    return () => { active = false; };
  }, [user?.id]);

  async function copyPassportNumber() {
    if (!passport) return;
    try {
      await navigator.clipboard.writeText(passport.passportNumber);
      toast.success("Numéro du passeport copié");
    } catch {
      toast.error("La copie du numéro a échoué");
    }
  }

  return (
    <div className="min-w-0 space-y-7">
      <PageHeading eyebrow="Un carnet à faire vivre" title="Passeport culturel" description="Votre identité et vos découvertes se rejoignent dans ce document personnel HERITIA." />
      <div className="grid min-w-0 items-start gap-5 lg:gap-6 xl:grid-cols-[minmax(0,452px)_minmax(0,1fr)]">
      <section aria-label="Passeport culturel" className="relative isolate mx-auto w-full max-w-[452px] overflow-hidden rounded-[24px] border border-[var(--heritia-blue-line)] bg-white px-4 py-5 text-[var(--heritia-blue)] sm:px-4 xl:col-start-1 xl:mx-0">
        <div className="pointer-events-none absolute -inset-14 -z-10 rotate-[15deg] opacity-[.065]" aria-hidden="true" style={{ backgroundImage: `url(${logoPattern})`, backgroundRepeat: "repeat", backgroundSize: "46px 46px" }} />
        <header>
          <h2 className="text-[20px] font-semibold tracking-tight">Heritia-RDC</h2>
          <p className="mt-2 max-w-[390px] text-xs font-medium leading-[18px] text-[var(--heritia-blue-soft)]">Trésor à niveau progressif · Parcours culturel · Expéditions publiées parcourues</p>
        </header>
        <div className="my-4 h-px w-2/3 bg-[var(--heritia-blue-line)]" />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(104px,148px)] gap-3 sm:gap-5">
          <dl className="min-w-0 space-y-4 pl-1 text-xs leading-[18px] text-[var(--heritia-blue-soft)]">
            <div>
              {identity?.lastName && <div><dt className="inline">Nom : </dt><dd className="inline font-semibold">{identity.lastName}</dd></div>}
              {identity?.firstName && <div><dt className="inline">Prénom : </dt><dd className="inline font-semibold">{identity.firstName}</dd></div>}
              {!identity?.firstName && !identity?.lastName && <div><dt className="inline">Titulaire : </dt><dd className="inline font-semibold">{user?.name ?? "—"}</dd></div>}
            </div>
            <div><dt className="inline">Profil : </dt><dd className="inline font-semibold">{profileLabel}</dd></div>
            {institution && <div><dt className="inline">{playerOverview?.affiliation.institution?.type === "UNIVERSITY" || profileDetails?.type === "student" ? "Université" : "Établissement"} : </dt><dd className="inline font-semibold">{institution}</dd></div>}
            <div><dt className="inline">Section : </dt><dd className="inline font-semibold">{playerOverview?.playerMode === "PLAYER" ? "Joueur" : "Explorateur"}</dd></div>
          </dl>
          <div className="min-w-0 text-right">
            <div className="mb-5 flex flex-wrap items-center justify-end gap-1 text-sm font-semibold">
              <span>id:</span>
              {passport ? <button type="button" onClick={() => void copyPassportNumber()} className="inline-flex items-center gap-1 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--heritia-green)]" title="Copier le numéro du passeport" aria-label={`Copier le numéro du passeport ${passport.passportNumber}`}>{passport.passportNumber}<Copy className="size-3.5" aria-hidden="true" /></button> : <span className="text-xs">{playerOverviewStatus === "loading" ? "Chargement…" : "En attente"}</span>}
            </div>
            <Avatar src={identity?.photoUrl ? playerMediaUrl(identity.photoUrl) : user?.avatar} name={user?.name} alt={`Photo de profil de ${user?.name ?? "joueur"}`} size="xl" shape="square" className="!aspect-square !h-auto !w-full !max-w-[148px] !overflow-hidden !rounded-[15px]" />
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <PassportMetric label="Étapes traversées" value={journey.loading ? "…" : journey.error ? "—" : journey.completedCount} icon={Route} />
          <PassportMetric label="Niveau" value={statistics?.level ?? "—"} icon={Compass} />
          <PassportMetric label="Distinctions" value={statistics?.badgesEarned ?? journey.badgeCount} icon={Award} />
        </div>
      </section>
      <section aria-labelledby="passport-fragments" className="min-w-0 xl:col-start-2">
        <h2 id="passport-fragments" className="text-lg font-semibold text-[var(--heritia-blue)]">Mes fragments</h2>
        <p className="mt-1 text-sm text-[var(--heritia-blue-soft)]">Les fragments suivent les expéditions publiées et votre progression enregistrée.</p>
        {(expeditionResource.status === "loading" || journey.loading) && <p role="status" className="mt-4 text-sm text-[var(--heritia-blue-soft)]">Chargement des fragments…</p>}
        {expeditionResource.status === "error" && <p role="alert" className="mt-4 text-sm text-red-700">Fragments indisponibles pour le moment.</p>}
        {journey.error && <p role="alert" className="mt-4 text-sm text-red-700">Votre progression est indisponible pour le moment.</p>}
        {!journey.loading && !journey.error && (expeditionResource.status === "ready" || expeditionResource.status === "empty") && <div className="mt-4 grid min-w-0 gap-3 min-[520px]:grid-cols-2 min-[1800px]:grid-cols-4">
          {fragmentGroups.map(({ label, icon: Icon, statuses, empty }) => {
            const items = fragments.filter(({ status }) => statuses.includes(status));
            const unavailable = statuses.length === 0;
            return <div key={label} className="rounded-2xl border border-[var(--heritia-blue-line)] bg-white p-4">
              <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full border border-dashed border-[var(--heritia-green)]/45 bg-[var(--heritia-green-soft)]/50 text-[var(--heritia-green)]"><Icon className="size-5" aria-hidden="true" /></span><div><h3 className="text-sm font-semibold">{label}</h3><p className="text-xs text-[var(--heritia-blue-soft)]">{unavailable ? "—" : `${items.length} fragment${items.length > 1 ? "s" : ""}`}</p></div></div>
              {items.length ? <ul className="mt-4 space-y-2 text-xs text-[var(--heritia-blue-soft)]">{items.map(({ expedition, status }) => <li key={expedition.id} className="rounded-lg border border-[var(--heritia-blue-line)] bg-[var(--heritia-surface)] px-3 py-2"><span className="font-semibold text-[var(--heritia-blue)]">{expedition.title}</span>{status === "active" && <span className="block text-[var(--heritia-green)]">En cours</span>}</li>)}</ul> : <p className="mt-4 text-xs leading-5 text-[var(--heritia-blue-soft)]">{empty}</p>}
            </div>;
          })}
        </div>}
      </section>
      <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:col-span-2">
        <Panel>
          <h2 className="text-lg font-semibold">Parcours et progression</h2>
          <p className="mt-3 text-sm text-[var(--heritia-blue-soft)]">{completed.length} expédition{completed.length > 1 ? "s" : ""} terminée{completed.length > 1 ? "s" : ""} · {statistics?.experiencePoints ?? "—"} points d’expérience</p>
          {passport && <p className="mt-2 text-xs text-[var(--heritia-blue-soft)]">Passeport délivré le {new Date(passport.issuedAt).toLocaleDateString("fr-CD")}</p>}
          <Link to="/profile/life-map" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--heritia-green)]">Voir ma Carte de vie</Link>
        </Panel>
        <Panel>
          <h2 className="text-lg font-semibold">Distinctions portées</h2>
          {earned.length ? <div className="mt-4 flex flex-wrap gap-2">{earned.map((badge) => <span key={badge.id} className="rounded-full bg-[var(--heritia-green-soft)] px-3 py-1 text-xs font-semibold text-[var(--heritia-green-ink)]">{badge.name}</span>)}</div> : <p className="mt-3 text-sm text-[var(--heritia-blue-soft)]">Votre première distinction apparaîtra après un parcours accompli.</p>}
        </Panel>
      </div>
      </div>
    </div>
  );
}
