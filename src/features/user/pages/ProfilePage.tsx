import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, FileCheck2, Link2, MapPinned, Pencil } from "lucide-react";
import { Avatar } from "@/shared/components/ui/Avatar";
import { useAuth } from "@/shared/auth";
import { AUTH_INTERESTS } from "@/features/authentication/data/interests";
import { RDC_PROVINCES } from "@/features/authentication/data/provinces";
import peopleImage from "@/assets/images/people.jpg";
import { useCriticalImages } from "@/shared/loading/useCriticalImages";
import { SafeImage } from "@/shared/components/media/SafeImage";
import { RoutePending } from "@/core/router/RoutePending";
import { Panel, SectionTitle, DemoNote } from "../components/UserParts";
import { journeyBadges, journeyExpeditions } from "../data/journey-catalog";
import { useJourney } from "../contexts/JourneyContext";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import {
  ProfileDetailsModal,
  documentsFromProfile,
  getProfileSummary,
  linksFromProfile,
} from "@/shared/profile";

export function ProfilePage() {
  const {
    user,
    interests,
    province,
    profileLabel,
    profileType,
    profileDetails,
    updateProfileDetails,
  } = useAuth();
  const toast = useToast();
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const media = useCriticalImages([peopleImage, user?.avatar ?? ""]);
  const journey = useJourney();
  const favoriteThemes = AUTH_INTERESTS.filter((item) =>
    interests.includes(item.id),
  );
  const provinceName = RDC_PROVINCES.find((item) => item.id === province)?.name;
  const currentExpedition =
    journeyExpeditions.find(
      (item) => journey.expeditionStatus(item) === "active",
    ) ??
    journeyExpeditions.find(
      (item) => journey.expeditionStatus(item) === "available",
    );
  const recentBadge = journeyBadges.find(
    (item) => journey.badgeStatus(item) === "unlocked",
  );
  const latestEvent = journey.state.events[0];
  const profileSummary = getProfileSummary(profileDetails);
  const profileDocuments = documentsFromProfile(profileDetails);
  const profileLinks = linksFromProfile(profileDetails);

  if (!media.ready)
    return (
      <div className="min-h-[60vh]" aria-busy="true">
        <RoutePending dashboard />
      </div>
    );

  return (
    <div className="space-y-7">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white via-white to-emerald-50/60 shadow-[0_24px_60px_-40px_rgba(5,44,36,.55)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -top-40 h-[28rem] w-[28rem] rounded-full border-[30px] border-emerald-800/[.035]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-28 top-24 h-[24rem] w-[24rem] rounded-full border border-emerald-900/10"
        />
        <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(250px,.8fr)]">
          <div className="relative z-10 flex min-w-0 flex-col p-6 sm:p-9 xl:p-11">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.22em] text-emerald-900">
              <span className="h-6 w-1 rounded-full bg-[var(--heritia-memory-accent)]" />{" "}
              Carnet personnel · HERITIA RDC
            </div>
            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
              <Avatar
                src={user?.avatar}
                name={user?.name}
                size="xl"
                shape="circle"
                className="h-24 w-24 border-4 border-white shadow-lg sm:h-28 sm:w-28"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-emerald-800">
                  Votre histoire dans HERITIA
                </p>
                <h1 className="mt-2 break-words text-3xl font-bold leading-tight tracking-tight text-[#102e28] sm:text-4xl xl:text-5xl">
                  {user?.name}
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                  {profileLabel || user?.role} · Membre de HERITIA
                </p>
              </div>
            </div>
            <p className="mt-8 max-w-xl text-sm leading-7 text-slate-700">
              Un parcours qui se construit par les savoirs rencontrés, les
              récits reliés et les patrimoines transmis.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/profile/passport"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Ouvrir mon Passeport{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/profile/settings"
                className="rounded-full border border-emerald-900/25 px-5 py-3 text-sm font-semibold text-emerald-900 hover:bg-white/70"
              >
                Modifier mon identité
              </Link>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden bg-emerald-950 lg:min-h-full">
            <SafeImage
              src={peopleImage}
              alt="Silhouettes en mouvement au coucher du soleil"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#062f29]/70 via-[#062f29]/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/40 bg-[#073e34]/45 p-5 text-white shadow-xl backdrop-blur-[2px] sm:inset-x-8 sm:bottom-8">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-50">
                Passeport culturel
              </p>
              <p className="mt-3 text-2xl font-semibold">
                Niveau {user?.level ?? 1}
              </p>
              <p className="mt-1 text-xs text-emerald-50">
                {journey.completedCount} étape
                {journey.completedCount > 1 ? "s" : ""} découverte
                {journey.completedCount > 1 ? "s" : ""} · {journey.badgeCount}{" "}
                distinction{journey.badgeCount > 1 ? "s" : ""} · démo
              </p>
            </div>
          </div>
        </div>
      </section>

      <DemoNote>
        Le niveau du compte est conservé séparément du parcours interactif de
        démonstration. Les seuils officiels de progression ne sont pas encore
        définis.
      </DemoNote>

      {profileDetails && (
        <div className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
          <Panel>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <SectionTitle title="Informations de votre profil" />
              <button
                type="button"
                onClick={() => setProfileModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-800 px-4 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                Modifier
              </button>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {profileSummary.map((item) => (
                <div
                  key={item.label}
                  className={item.label === "Description" ? "sm:col-span-2" : undefined}
                >
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-900">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            {profileLinks.length > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Liens associés
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profileLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                    >
                      <Link2 className="h-4 w-4" aria-hidden="true" />
                      {link.label || "Lien professionnel"}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </Panel>

          <Panel>
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <SectionTitle title="Documents privés" />
                <p className="-mt-2 text-xs leading-5 text-slate-500">
                  Visibles uniquement dans votre espace. Fournis ne signifie pas vérifiés.
                </p>
              </div>
            </div>
            {profileDocuments.length ? (
              <ul className="mt-5 space-y-3">
                {profileDocuments.map((document) => (
                  <li key={document.id} className="rounded-xl border border-slate-200 p-4">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {document.name}
                    </p>
                    <p className="mt-1 text-xs text-amber-700">
                      Document fourni · En attente de vérification
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-sm text-slate-600">
                Aucun justificatif n'est demandé pour ce type de profil.
              </p>
            )}
          </Panel>
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
        <Panel>
          <SectionTitle
            title="Le fil de votre exploration"
            href="/profile/expeditions"
            link="Voir mes expéditions"
          />
          <div className="relative border-l-2 border-emerald-200 pl-6">
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-emerald-700" />
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              À poursuivre
            </p>
            <h3 className="mt-1 text-xl font-semibold text-slate-950">
              {currentExpedition?.title ?? "Votre prochain parcours"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {currentExpedition?.summary ??
                "De nouveaux chemins seront proposés au fil de vos découvertes."}
            </p>
            <Link
              to="/profile/expeditions"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-800 hover:underline"
            >
              Continuer le voyage{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 border-t border-slate-100 pt-5 text-sm text-slate-600">
            {latestEvent
              ? `Dernière étape enregistrée le ${new Date(latestEvent.at).toLocaleDateString("fr-FR")}.`
              : "Votre carnet attend sa première découverte."}
          </div>
        </Panel>
        <Panel>
          <SectionTitle
            title="Distinctions en chemin"
            href="/profile/badges"
            link="Voir les badges"
          />
          <p className="text-4xl font-semibold tracking-tight text-emerald-900">
            {journey.badgeCount}{" "}
            <span className="text-base font-normal text-slate-600">
              sur {journeyBadges.length} distinctions présentées
            </span>
          </p>
          <div className="mt-5 rounded-xl border border-[var(--heritia-memory-line)] bg-[var(--heritia-memory-wash)] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--heritia-memory-ink)]">
              {recentBadge
                ? "Dernière distinction"
                : "Première distinction à découvrir"}
            </p>
            <p className="mt-2 font-semibold text-slate-900">
              {recentBadge?.name ?? journeyBadges[0].name}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {recentBadge
                ? "Obtenue dans le parcours de démonstration."
                : "Terminez le premier parcours de démonstration pour la révéler."}
            </p>
          </div>
        </Panel>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel>
          <SectionTitle
            title="Vos intérêts, votre regard"
            href="/profile/settings"
            link="Ajuster"
          />
          {favoriteThemes.length ? (
            <div className="flex flex-wrap gap-2">
              {favoriteThemes.map((item) => (
                <span
                  key={item.id}
                  className="rounded-full bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900"
                >
                  {item.label}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-6 text-slate-600">
              Choisissez vos centres d'intérêt pour orienter vos découvertes.
            </p>
          )}
          <p className="mt-6 border-t border-slate-100 pt-5 text-sm text-slate-600">
            Province de référence :{" "}
            <strong className="text-slate-900">
              {provinceName ?? "à renseigner"}
            </strong>
            . Elle n'est pas comptée comme explorée.
          </p>
        </Panel>
        <Panel>
          <SectionTitle
            title="Territoires de mémoire"
            href="/profile/passport"
            link="Voir le Passeport"
          />
          <div className="flex min-h-36 items-center gap-4 rounded-xl border border-dashed border-emerald-200 bg-emerald-50/50 p-4">
            <MapPinned
              className="h-7 w-7 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <p className="text-sm leading-6 text-slate-600">
              Aucun lieu visité n'est encore enregistré. La carte s'enrichira
              avec les futures données de découverte.
            </p>
          </div>
        </Panel>
      </div>

      {profileType && (
        <ProfileDetailsModal
          open={profileModalOpen}
          profileType={profileType}
          initialValue={profileDetails}
          onOpenChange={setProfileModalOpen}
          onConfirm={(draft) => {
            updateProfileDetails(draft.details);
            toast.success(
              "Informations du profil enregistrées",
              "Votre espace personnel reflète maintenant ces changements.",
            );
          }}
        />
      )}
    </div>
  );
}
