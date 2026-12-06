import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, ArrowRight, Award, BookOpenCheck, Compass, KeyRound, ShieldCheck, Sparkles, Star, UserRound } from "lucide-react";
import { useAuth } from "@/shared/auth";
import { playerApi, type PlayerSessionInfo } from "@/shared/auth/player-api";
import { guardianProfiles } from "@/features/guardian/data/guardian-profiles";
import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { useGuardian } from "@/features/guardian/context/GuardianContext";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useJourney } from "../contexts/JourneyContext";
import { usePlayerCommunications } from "../communications/PlayerCommunicationsContext";
import { InstitutionAffiliationCard } from "../components/settings/InstitutionAffiliationCard";
import { PageHeading, Panel } from "../components/UserParts";

function Stat({ label, value, icon: Icon }: { label: string; value: string | number; icon: typeof Activity }) {
  return <div className="rounded-2xl border border-[var(--heritia-blue-line)] bg-white p-5"><div className="flex items-start justify-between gap-3 text-sm text-[var(--heritia-blue-soft)]"><span>{label}</span><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--heritia-green-soft)] text-[var(--heritia-green)]"><Icon className="size-[18px]" aria-hidden="true" /></span></div><strong className="mt-3 block text-2xl font-semibold tabular-nums tracking-tight text-[var(--heritia-blue)]">{value}</strong></div>;
}
export function ProgressPage() {
  const { playerOverview, playerOverviewStatus, playerOverviewError, refreshPlayerOverview } = useAuth();
  const stats = playerOverview?.statistics;
  const expeditionData = stats ? [
    { label: "Commencées", value: stats.expeditionsStarted },
    { label: "Terminées", value: stats.expeditionsCompleted },
  ] : [];
  return (
    <div className="space-y-6">
      <PageHeading eyebrow="Centre de progression du joueur" title="Statistiques" description="Votre progression enregistrée par HERITIA API." />
      {playerOverviewStatus === "loading" && !stats && <Panel><p role="status">Chargement de la progression…</p></Panel>}
      {playerOverviewStatus === "error" && <Panel><p role="alert" className="text-red-700">{playerOverviewError ?? "Statistiques indisponibles."}</p><button onClick={() => void refreshPlayerOverview()} className="mt-4 rounded-xl border border-[var(--heritia-blue-line)] px-4 py-2 text-sm">Réessayer</button></Panel>}
      {stats && <>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <Stat label="Points d’expérience" value={stats.experiencePoints} icon={Award} />
          <Stat label="Moyenne aux quiz" value={stats.quizAttempts ? `${Math.round(stats.quizAverage)} %` : "—"} icon={BookOpenCheck} />
          <Stat label="Expéditions terminées" value={stats.expeditionsCompleted} icon={Compass} />
          <Stat label="Badges obtenus" value={stats.badgesEarned} icon={Award} />
          <Stat label="Niveau" value={stats.level} icon={Sparkles} />
        </div>
        <div className="grid min-w-0 gap-5 lg:grid-cols-2">
          <Panel>
            <h2 className="text-lg font-semibold">Progression vers le prochain niveau</h2>
            <p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Niveau {stats.level} · {Math.round(stats.levelProgress)} % de progression</p>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-[var(--heritia-blue-track)]" role="progressbar" aria-valuenow={Math.round(stats.levelProgress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progression du niveau"><div className="h-full rounded-full bg-[var(--heritia-green)]" style={{ width: `${Math.min(100, Math.max(0, stats.levelProgress))}%` }} /></div>
            <p className="mt-5 text-sm text-[var(--heritia-blue-soft)]">{stats.activitiesCompleted} activités terminées · {stats.quizAttempts} quiz tentés.</p>
          </Panel>
          <Panel>
            <h2 className="text-lg font-semibold">Activité des expéditions</h2>
            <p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Expéditions commencées et terminées, toutes périodes confondues.</p>
            {stats.expeditionsStarted || stats.expeditionsCompleted ? (
              <div className="mt-4 h-52 min-w-0" role="img" aria-label={`${stats.expeditionsStarted} expéditions commencées et ${stats.expeditionsCompleted} terminées`}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={expeditionData} margin={{ top: 8, right: 18, left: 4, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--heritia-blue-line)" />
                    <XAxis type="number" allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <YAxis type="category" dataKey="label" width={93} axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: 10, borderColor: "var(--heritia-blue-line)", boxShadow: "none" }} />
                    <Bar dataKey="value" name="Expéditions" fill="var(--heritia-green)" radius={[0, 5, 5, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : <p className="mt-8 text-sm text-[var(--heritia-blue-soft)]">Aucune expédition enregistrée pour le moment.</p>}
          </Panel>
        </div>
        <p className="text-sm leading-6 text-[var(--heritia-blue-soft)]">L’historique mensuel et les scores par catégorie seront proposés lorsque l’API fournira ces données.</p>
      </>}
    </div>
  );
}

export function QuizPage() {
  const { playerOverview } = useAuth(); const stats = playerOverview?.statistics;
  return <div className="space-y-6"><PageHeading eyebrow="Apprentissage" title="Quiz et évaluations" description="Résultats reliés à votre compte joueur." /><div className="grid gap-4 sm:grid-cols-2"><Stat label="Quiz tentés" value={stats?.quizAttempts ?? "—"} icon={BookOpenCheck} /><Stat label="Moyenne" value={stats?.quizAttempts ? `${Math.round(stats.quizAverage)} %` : "—"} icon={Award} /></div><Panel><h2 className="text-lg font-semibold">Historique des résultats</h2><p className="mt-3 text-sm leading-6 text-[var(--heritia-blue-soft)]">Le détail des tentatives et des évaluations n’est pas encore disponible depuis l’API. Les scores affichés ci-dessus proviennent des statistiques du compte.</p></Panel></div>;
}

export function ActivitiesPage() {
  const journey = useJourney();
  return <div className="space-y-6"><PageHeading eyebrow="Votre parcours" title="Activités récentes" description="Les étapes et expéditions enregistrées sur cet appareil pour ce compte." /><Panel><p className="mb-5 rounded-xl border border-[var(--heritia-blue-line)] bg-[var(--heritia-surface)] p-3 text-sm text-[var(--heritia-blue-soft)]">Cet historique local n’est pas encore synchronisé avec votre compte HERITIA.</p>{journey.state.events.length ? <ol className="divide-y divide-[var(--heritia-blue-line)]">{journey.state.events.map((event) => { const expedition = journey.expeditions.find((item) => item.id === event.expeditionId); return <li key={event.id} className="flex items-start gap-3 py-4"><Activity className="mt-0.5 size-5 text-[var(--heritia-green)]" /><div><p className="font-medium">{event.type === "start" ? "Expédition commencée" : "Étape terminée"}</p><p className="text-sm text-[var(--heritia-blue-soft)]">{expedition?.title ?? "Parcours culturel"} · {new Date(event.at).toLocaleDateString("fr-CD")}</p></div></li>; })}</ol> : <div className="py-10 text-center"><p className="font-semibold">Aucune activité locale</p><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Commencez une expédition pour voir vos étapes ici.</p><Link to="/profile/expeditions" className="mt-5 inline-flex rounded-xl bg-[var(--heritia-green)] px-4 py-3 text-sm font-semibold text-white">Découvrir les expéditions</Link></div>}</Panel></div>;
}

export { FavoritesPage } from "./FavoritesPage";

export function SecurityPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState<PlayerSessionInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    playerApi.listSessions().then((result) => {
      if (active) setSessions(result.items);
    }).catch((cause) => {
      if (active) setError(cause instanceof Error ? cause.message : "Sessions indisponibles.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  async function revoke(id: string, current: boolean) {
    setBusyId(id);
    setError("");
    try {
      await playerApi.revokeSession(id);
      if (current) {
        signOut();
        navigate("/auth/login", { replace: true });
      } else {
        setSessions((items) => items.filter((item) => item.id !== id));
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Révocation impossible.");
    } finally {
      setBusyId(null);
    }
  }

  async function revokeAll() {
    setBusyId("all");
    setError("");
    try {
      await playerApi.revokeAllSessions();
      signOut();
      navigate("/auth/login", { replace: true });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Révocation impossible.");
      setBusyId(null);
    }
  }

  return <div className="space-y-6"><PageHeading eyebrow="Votre compte" title="Sécurité" description="Vérification de l’e-mail, récupération et sessions connectées." /><div className="grid gap-5 lg:grid-cols-2"><Panel><ShieldCheck className="size-6 text-[var(--heritia-green)]" /><h2 className="mt-3 text-lg font-semibold">Adresse e-mail</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">{user?.email ?? "—"}</p><p className="mt-3 text-sm">{user?.emailVerificationStatus === "VERIFIED" ? "Adresse vérifiée" : "Vérification requise"}</p></Panel><Panel><KeyRound className="size-6 text-[var(--heritia-green)]" /><h2 className="mt-3 text-lg font-semibold">Mot de passe</h2><p className="mt-2 text-sm leading-6 text-[var(--heritia-blue-soft)]">Pour choisir un nouveau mot de passe, utilisez le parcours de récupération sécurisé.</p><Link to="/auth/forgot-password" className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-[var(--heritia-green)] px-4 text-sm font-semibold text-white">Réinitialiser mon mot de passe</Link></Panel></div><Panel><div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="text-lg font-semibold">Sessions actives</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Appareils actuellement connectés à votre compte.</p></div>{sessions.length > 0 && <button type="button" disabled={Boolean(busyId)} onClick={() => void revokeAll()} className="rounded-xl border border-red-200 px-3 py-2 text-sm font-medium text-red-700 disabled:opacity-50">Déconnecter tous les appareils</button>}</div>{loading && <p role="status" className="mt-5 text-sm">Chargement des sessions…</p>}{error && <p role="alert" className="mt-5 text-sm text-red-700">{error}</p>}{!loading && !error && sessions.length === 0 && <p className="mt-5 text-sm text-[var(--heritia-blue-soft)]">Aucune session active.</p>}<ul className="mt-5 divide-y divide-[var(--heritia-blue-line)]">{sessions.map((session) => <li key={session.id} className="flex flex-wrap items-center justify-between gap-4 py-4"><div><p className="font-medium">{session.isCurrent ? "Cet appareil" : "Autre appareil"}</p><p className="mt-1 text-sm text-[var(--heritia-blue-soft)]">{session.userAgent || "Navigateur inconnu"}</p><p className="mt-1 text-xs text-[var(--heritia-blue-soft)]">Connecté le {new Date(session.createdAt).toLocaleString("fr-CD")}</p></div><button type="button" disabled={Boolean(busyId)} onClick={() => void revoke(session.id, session.isCurrent)} className="rounded-xl border border-[var(--heritia-blue-line)] px-3 py-2 text-sm font-medium disabled:opacity-50">{busyId === session.id ? "Déconnexion…" : "Déconnecter"}</button></li>)}</ul></Panel></div>;
}

export function PersonalGuardianPage() {
  const { profile, preferences, savePreferences } = useGuardian();
  const [selected, setSelected] = useState(profile.id.startsWith("avatar-") ? profile.id : "avatar-02");
  const avatars = guardianProfiles.filter((item) => item.id.startsWith("avatar-"));
  const current = avatars.find((item) => item.id === profile.id) ?? avatars[0];

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Votre compagnon culturel"
        title="Mon Gardien de la Mémoire"
        description="Rencontrez le compagnon qui vous accompagne dans la découverte du patrimoine congolais."
      />
      <div className="space-y-5">
        <Panel className="flex flex-wrap items-center gap-4 sm:gap-6">
          <GuardianAvatar profile={current} className="size-24 shrink-0" />
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold text-[var(--heritia-blue-soft)]">Gardien sélectionné</h2>
            <p className="mt-1 text-lg font-semibold">{current.name}</p>
            <p className="mt-1 text-sm text-[var(--heritia-blue-soft)]">Votre photo de profil reste distincte de votre Gardien.</p>
          </div>
          <a href="#guardian-choices" className="inline-flex min-h-10 items-center text-sm font-semibold text-[var(--heritia-green)]">Changer de Gardien</a>
        </Panel>
        <Panel>
          <h2 className="text-lg font-semibold">Un Gardien qui vous ressemble</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--heritia-blue-soft)]">Choisissez l’avatar qui vous accompagnera dans votre aventure. Vous pourrez le changer sans perdre votre progression, vos récompenses ou votre passeport culturel.</p>
          <div id="guardian-choices" role="radiogroup" aria-label="Avatars officiels" className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,138px),1fr))] gap-3">
            {avatars.map((avatar) => (
              <label
                key={avatar.id}
                className="flex min-w-0 cursor-pointer flex-col items-center rounded-xl border border-[var(--heritia-blue-line)] p-2 text-center has-[:checked]:border-[var(--heritia-green)] has-[:checked]:bg-[var(--heritia-green-soft)]/50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--heritia-green)]"
              >
                <input
                  type="radio"
                  name="guardian-avatar"
                  value={avatar.id}
                  checked={selected === avatar.id}
                  onChange={() => setSelected(avatar.id)}
                  className="sr-only"
                />
                <GuardianAvatar profile={avatar} className="h-20 w-20" />
                <span className="mt-2 text-xs font-semibold">{avatar.name}</span>
                <span className="mt-1 text-xs text-[var(--heritia-green)]">
                  {selected === avatar.id ? "Sélectionné" : "Choisir"}
                </span>
              </label>
            ))}
          </div>
          <button
            type="button"
            onClick={() => savePreferences({ ...preferences, profileId: selected })}
            disabled={selected === profile.id}
            className="mt-6 min-h-11 rounded-xl bg-[var(--heritia-green)] px-5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Enregistrer mon Gardien
          </button>
          <p className="mt-3 text-xs text-[var(--heritia-blue-soft)]">
            La synchronisation entre appareils sera disponible lorsque l’API du Gardien le permettra.
          </p>
        </Panel>
      </div>
      <section className="mx-auto max-w-4xl space-y-10 py-4 text-[var(--heritia-blue)]" aria-label="Comprendre le Gardien de la Mémoire">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Qui est le Gardien de la Mémoire ?</h2>
          <p className="leading-7 text-[var(--heritia-blue-soft)]">Le Gardien de la Mémoire est votre compagnon de découverte au sein de HERITIA. Il vous accompagne dans l’exploration du patrimoine historique et culturel congolais, en vous aidant à mieux comprendre les histoires, les peuples, les royaumes, les langues et les traditions qui constituent notre mémoire collective.</p>
          <p className="leading-7 text-[var(--heritia-blue-soft)]">À travers votre parcours, il vous invite à découvrir, à questionner et à approfondir vos connaissances afin de mieux comprendre l’héritage transmis par les générations précédentes.</p>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Pourquoi est-il important ?</h2>
          <p className="leading-7 text-[var(--heritia-blue-soft)]">La mémoire d’un peuple constitue une part essentielle de son identité. Elle rassemble les connaissances, les expériences, les traditions et les histoires qui permettent aux générations de comprendre leurs origines et leur place dans le monde.</p>
          <p className="leading-7 text-[var(--heritia-blue-soft)]">Le Gardien symbolise cette responsabilité de préservation et de transmission. Chaque génération participe à la continuité de notre patrimoine, et chaque connaissance acquise contribue à faire vivre cette mémoire.</p>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Votre compagnon d’exploration</h2>
          <p className="leading-7 text-[var(--heritia-blue-soft)]">Le Gardien vous accompagne tout au long de votre aventure culturelle. Il vous invite à :</p>
          <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 leading-7 text-[var(--heritia-blue-soft)] sm:grid-cols-2">
            <li>Découvrir de nouvelles connaissances.</li>
            <li>Approfondir votre compréhension du patrimoine.</li>
            <li>Poser des questions sur les sujets explorés.</li>
            <li>Participer aux expériences interactives disponibles.</li>
            <li>Développer votre curiosité historique et culturelle.</li>
            <li>Construire votre propre parcours de découverte.</li>
          </ul>
          <p className="text-sm leading-6 text-[var(--heritia-blue-soft)]">Ses réponses accompagnent l’apprentissage et ne remplacent pas la consultation de sources historiques et scientifiques fiables.</p>
        </div>
        <div className="border-t border-[var(--heritia-blue-line)] pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">Notre mémoire, notre responsabilité</h2>
          <p className="mt-4 leading-7 text-[var(--heritia-blue-soft)]">Préserver notre patrimoine, c’est aussi comprendre le présent et préparer la transmission des connaissances aux générations futures. Avec votre Gardien, chaque découverte représente une étape de cette aventure collective.</p>
          <p className="mt-4 font-semibold text-[var(--heritia-green)]">Découvrir, comprendre, préserver et transmettre.</p>
        </div>
      </section>
    </div>
  );
}

export function PersonalSettingsPage() {
  const { user, playerOverview } = useAuth();
  const { notificationSoundEnabled, setNotificationSoundEnabled } = usePlayerCommunications();
  return <div className="space-y-6"><PageHeading eyebrow="Votre compte" title="Paramètres" description="Gérez les options disponibles pour votre espace personnel." />
    <div className="grid gap-5 md:grid-cols-2">
      <Panel><UserRound className="size-5 text-[var(--heritia-green)]" /><h2 className="mt-3 text-lg font-semibold">Identité</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">{user?.name} · {user?.email}</p><Link to="/profile/account" className="mt-4 inline-flex text-sm font-semibold text-[var(--heritia-green)]">Consulter le profil <ArrowRight className="ml-2 size-4" /></Link></Panel>
      <Panel><Star className="size-5 text-[var(--heritia-green)]" /><h2 className="mt-3 text-lg font-semibold">Mon Gardien</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Choisir un avatar officiel et personnaliser votre compagnon.</p><Link to="/profile/guardian" className="mt-4 inline-flex text-sm font-semibold text-[var(--heritia-green)]">Personnaliser <ArrowRight className="ml-2 size-4" /></Link></Panel>
      <Panel><ShieldCheck className="size-5 text-[var(--heritia-green)]" /><h2 className="mt-3 text-lg font-semibold">Sécurité</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Vérification e-mail et réinitialisation du mot de passe.</p><Link to="/profile/settings/security" className="mt-4 inline-flex text-sm font-semibold text-[var(--heritia-green)]">Voir la sécurité <ArrowRight className="ml-2 size-4" /></Link></Panel>
      <Panel><Compass className="size-5 text-[var(--heritia-green)]" /><h2 className="mt-3 text-lg font-semibold">Affiliation</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">{playerOverview?.affiliation.institution?.name ?? playerOverview?.affiliation.declaredInstitutionName ?? "Aucun établissement déclaré"}</p><Link to="/profile/institution" className="mt-4 inline-flex text-sm font-semibold text-[var(--heritia-green)]">Consulter le rattachement <ArrowRight className="ml-2 size-4" /></Link></Panel>
    </div>
    <InstitutionAffiliationCard />
    <Panel><h2 className="text-lg font-semibold">Son des notifications</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Ce réglage est conservé uniquement sur cet appareil.</p><label className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={notificationSoundEnabled} onChange={(event) => setNotificationSoundEnabled(event.target.checked)} className="size-5 accent-[var(--heritia-green)]" />Activer le son des notifications</label></Panel>
    <Panel><h2 className="text-lg font-semibold">Modification du profil</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Modifiez votre nom, votre présentation, votre pays et votre photo de profil depuis la page Mon profil.</p><Link to="/profile/account" className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-[var(--heritia-green)]">Modifier mon profil <ArrowRight className="ml-2 size-4" /></Link></Panel>
  </div>;
}
