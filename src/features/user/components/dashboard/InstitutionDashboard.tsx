import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  FileCheck2,
  FileText,
  Link2,
  MapPin,
  Pencil,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

import { useCommunities } from "@/features/communities/context/CommunitiesContext";
import type { ContributionStatus } from "@/features/communities/types/communities.types";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import { useAuth } from "@/shared/auth";
import {
  ProfileDetailsModal,
  documentsFromProfile,
  linksFromProfile,
} from "@/shared/profile";
import type { InstitutionProfileDetails, VerificationStatus } from "@/shared/profile/profile.types";

const contributionLabels: Record<ContributionStatus, string> = {
  draft: "Brouillon",
  submitted: "Soumise",
  "under-review": "En révision",
  approved: "Approuvée",
  rejected: "Refusée",
};

const documentLabels: Record<VerificationStatus, string> = {
  pending: "En attente",
  verified: "Vérifié",
  rejected: "Refusé",
};

const institutionLabels = {
  school: "Établissement scolaire",
  university: "Université",
  museum: "Musée",
} as const;

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 ${className}`}>{children}</section>;
}

function Metric({ label, value, icon }: { label: string; value: ReactNode; icon: ReactNode }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">{icon}</span>
        <strong className="text-2xl font-bold text-[var(--heritia-blue)]">{value}</strong>
      </div>
      <p className="mt-4 text-xs font-semibold text-slate-500">{label}</p>
    </article>
  );
}

function isInstitution(details: unknown): details is InstitutionProfileDetails {
  if (!details || typeof details !== "object" || !("type" in details)) return false;
  return ["school", "university", "museum"].includes(String(details.type));
}

export function InstitutionDashboard() {
  const { user, profileType, profileDetails, updateProfileDetails } = useAuth();
  const communities = useCommunities();
  const toast = useToast();
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const details = isInstitution(profileDetails) ? profileDetails : undefined;
  const documents = documentsFromProfile(details);
  const links = linksFromProfile(details);
  const myContributions = communities.data.contributions.filter((item) => item.author.id === user?.id);
  const pendingContributions = myContributions.filter((item) => item.status === "submitted" || item.status === "under-review").length;
  const approvedContributions = myContributions.filter((item) => item.status === "approved").length;
  const documentState = documents.some((item) => item.status === "rejected")
    ? { label: "Document à corriger", className: "border-red-200 bg-red-50 text-red-700" }
    : documents.some((item) => item.status === "pending")
      ? { label: "Vérification en attente", className: "border-amber-200 bg-amber-50 text-amber-700" }
      : documents.length > 0
        ? { label: "Documents vérifiés", className: "border-emerald-200 bg-emerald-50 text-emerald-700" }
        : { label: "Documents à fournir", className: "border-slate-200 bg-slate-50 text-slate-600" };

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--heritia-blue)] text-white sm:h-16 sm:w-16">
              <Building2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-emerald-800">
                {details ? institutionLabels[details.type] : "Profil institutionnel"}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
                {details?.institutionName || user?.name || "Votre institution"}
              </h1>
              {details?.address && (
                <p className="mt-2 flex items-start gap-2 text-sm text-slate-500">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {details.address}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-3 py-1.5 text-[11px] font-bold ${documentState.className}`}>
              {documentState.label}
            </span>
            <button type="button" onClick={() => setProfileModalOpen(true)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800">
              <Pencil className="h-4 w-4" aria-hidden="true" /> Modifier le profil
            </button>
          </div>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Contributions totales" value={communities.status === "loading" ? "—" : myContributions.length} icon={<FileText className="h-5 w-5" />} />
        <Metric label="En attente ou en révision" value={communities.status === "loading" ? "—" : pendingContributions} icon={<Clock3 className="h-5 w-5" />} />
        <Metric label="Contributions approuvées" value={communities.status === "loading" ? "—" : approvedContributions} icon={<CheckCircle2 className="h-5 w-5" />} />
        <Metric label="Documents fournis" value={documents.length} icon={<ShieldCheck className="h-5 w-5" />} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)]">
        <div className="space-y-5">
          <Panel>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-[var(--heritia-blue)]">Identité institutionnelle</h2>
              <button type="button" onClick={() => setProfileModalOpen(true)} className="text-xs font-bold text-emerald-800 hover:underline">Modifier</button>
            </div>
            {details ? (
              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Nom officiel</dt><dd className="mt-1 text-sm text-slate-800">{details.institutionName}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Année de création</dt><dd className="mt-1 text-sm text-slate-800">{details.foundedYear}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Numéro officiel</dt><dd className="mt-1 text-sm text-slate-800">{details.registrationNumber}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Boîte postale</dt><dd className="mt-1 text-sm text-slate-800">{details.postalBox || "Non renseignée"}</dd></div>
                <div className="sm:col-span-2"><dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</dt><dd className="mt-1 text-sm leading-6 text-slate-700">{details.description}</dd></div>
              </dl>
            ) : (
              <p className="mt-5 text-sm leading-6 text-slate-600">Complétez les informations officielles de votre établissement.</p>
            )}
            {links.length > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Liens associés</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {links.map((link) => (
                    <a key={link.id} href={link.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100">
                      <Link2 className="h-4 w-4" aria-hidden="true" /> {link.label || "Lien institutionnel"}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </Panel>

          <Panel>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-[var(--heritia-blue)]">Suivi des contributions</h2>
              <Link to="/communautes/mes-contributions" className="text-xs font-bold text-emerald-800 hover:underline">Voir tout</Link>
            </div>
            {communities.status === "loading" ? (
              <p className="mt-5 text-sm text-slate-500">Chargement des contributions…</p>
            ) : communities.status === "error" ? (
              <p className="mt-5 text-sm leading-6 text-red-700">{communities.errorMessage}</p>
            ) : myContributions.length ? (
              <ul className="mt-5 divide-y divide-slate-100">
                {myContributions.slice(0, 5).map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="mt-1 text-xs text-slate-500">{new Date(item.createdAt).toLocaleDateString("fr-FR")}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700">{contributionLabels[item.status]}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5">
                <h3 className="text-sm font-semibold text-slate-900">Aucune contribution</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Les propositions envoyées par ce compte seront suivies ici.</p>
                <Link to="/communautes/contribuer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-900 hover:underline">
                  Commencer une contribution <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </Panel>
        </div>

        <div className="space-y-5">
          <section className="rounded-2xl bg-[var(--heritia-blue)] p-5 text-white sm:p-6">
            <h2 className="text-xs font-bold uppercase tracking-[.16em] text-emerald-100">Actions rapides</h2>
            <div className="mt-5 space-y-3">
              <Link to="/communautes/contribuer" className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-semibold hover:bg-white/10">
                <span className="flex items-center gap-3"><Plus className="h-4 w-4 text-emerald-300" /> Nouvelle contribution</span><ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/communautes/mes-contributions" className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-semibold hover:bg-white/10">
                <span className="flex items-center gap-3"><FileText className="h-4 w-4 text-emerald-300" /> Mes contributions</span><ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/profile/settings" className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-semibold hover:bg-white/10">
                <span className="flex items-center gap-3"><Building2 className="h-4 w-4 text-emerald-300" /> Profil et identité</span><ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          <Panel>
            <div className="flex items-start gap-3">
              <FileCheck2 className="mt-0.5 h-5 w-5 text-emerald-800" aria-hidden="true" />
              <div>
                <h2 className="font-semibold text-[var(--heritia-blue)]">Documents privés</h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">Un document fourni n’est considéré vérifié qu’après validation.</p>
              </div>
            </div>
            {documents.length ? (
              <ul className="mt-5 space-y-3">
                {documents.map((document) => (
                  <li key={document.id} className="rounded-xl border border-slate-200 p-3">
                    <p className="truncate text-sm font-semibold text-slate-900">{document.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{documentLabels[document.status]}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-sm leading-6 text-slate-600">Aucun justificatif n’a encore été fourni.</p>
            )}
            <button type="button" onClick={() => setProfileModalOpen(true)} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-emerald-900 text-sm font-bold text-emerald-900 hover:bg-emerald-50">
              Ajouter un document
            </button>
          </Panel>
        </div>
      </div>

      {profileType && (
        <ProfileDetailsModal
          open={profileModalOpen}
          profileType={profileType}
          initialValue={profileDetails}
          onOpenChange={setProfileModalOpen}
          onConfirm={(draft) => {
            updateProfileDetails(draft.details);
            toast.success("Profil institutionnel enregistré");
          }}
        />
      )}
    </div>
  );
}
