import { Building2, ChevronDown, ChevronUp } from "lucide-react";
import { useState, type FormEvent } from "react";

import { DocumentUploadField } from "@/features/authentication/components/DocumentUploadField";
import { InstitutionSearchField } from "@/features/authentication/components/InstitutionSearchField";
import { useAuth } from "@/shared/auth";
import type {
  InstitutionSummary,
  PlayerProfileType,
} from "@/shared/auth/auth.types";
import { useToast } from "@/shared/components/feedback/Toast/useToast";

const fieldClassName =
  "mt-2 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10";

export function InstitutionAffiliationCard() {
  const {
    playerOverview,
    requestInstitutionAffiliation,
  } = useAuth();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [profileType, setProfileType] = useState<"pupil" | "student">(
    "pupil",
  );
  const [institution, setInstitution] = useState<InstitutionSummary | null>(
    null,
  );
  const [unregistered, setUnregistered] = useState(false);
  const [institutionName, setInstitutionName] = useState("");
  const [institutionCity, setInstitutionCity] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [className, setClassName] = useState("");
  const [studyField, setStudyField] = useState("");
  const [program, setProgram] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [studentNumber, setStudentNumber] = useState("");
  const [enrollmentProof, setEnrollmentProof] = useState<File | null>(null);
  const [learnerCard, setLearnerCard] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (
    !playerOverview
    || playerOverview.profileType !== "independent"
    || playerOverview.affiliation.status !== "NONE"
  ) {
    return null;
  }

  function changeProfile(next: PlayerProfileType) {
    if (next !== "pupil" && next !== "student") return;
    setProfileType(next);
    setInstitution(null);
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const selectedInstitutionName = unregistered
      ? institutionName.trim()
      : institution?.name ?? "";

    if (!selectedInstitutionName) {
      setError("Sélectionnez votre établissement ou indiquez son nom complet.");
      return;
    }

    if (!educationLevel.trim() || !studentNumber.trim()) {
      setError("Le niveau d'études et le matricule sont obligatoires.");
      return;
    }

    if (profileType === "pupil" && !className.trim()) {
      setError("Indiquez votre classe actuelle.");
      return;
    }

    if (
      profileType === "student"
      && (!program.trim() || !academicYear.trim())
    ) {
      setError("Indiquez votre filière et votre année académique.");
      return;
    }

    if (!enrollmentProof) {
      setError("Ajoutez un justificatif d'inscription récent.");
      return;
    }

    setSubmitting(true);

    try {
      await requestInstitutionAffiliation({
        profileType,
        institutionRegistrationMode: unregistered
          ? "UNREGISTERED"
          : "REGISTERED",
        institutionId: institution?.id,
        institutionName: selectedInstitutionName,
        institutionCity: unregistered
          ? institutionCity.trim() || undefined
          : institution?.city,
        educationLevel: educationLevel.trim(),
        className: profileType === "pupil" ? className.trim() : undefined,
        studyField: studyField.trim() || undefined,
        program: profileType === "student" ? program.trim() : undefined,
        academicYear:
          profileType === "student" ? academicYear.trim() : undefined,
        studentNumber: studentNumber.trim(),
        documents: [
          {
            kind: "ENROLLMENT_PROOF",
            file: enrollmentProof,
          },
          ...(learnerCard
            ? [{ kind: "LEARNER_CARD" as const, file: learnerCard }]
            : []),
        ],
      });
      toast.success(
        "Rattachement enregistré",
        unregistered
          ? "Votre établissement déclaré pourra être rapproché d'une institution HERITIA ultérieurement."
          : "Votre établissement a été notifié et peut maintenant vérifier vos informations.",
      );
      setOpen(false);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "La demande de rattachement n'a pas pu être enregistrée.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-emerald-200 bg-white">
      <div className="flex flex-col gap-4 bg-emerald-50/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-white">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-semibold text-[var(--heritia-blue)]">
              Rejoindre un établissement
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-emerald-900/75">
              Ce choix transforme votre profil en joueur institutionnel. Votre
              progression et votre historique restent attachés au même compte.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-700 bg-white px-4 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100"
          aria-expanded={open}
        >
          {open ? "Fermer" : "Commencer"}
          {open
            ? <ChevronUp className="h-4 w-4" aria-hidden="true" />
            : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <form onSubmit={submit} className="space-y-6 border-t p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Profil institutionnel
              <select
                value={profileType}
                onChange={(event) => changeProfile(event.target.value as PlayerProfileType)}
                className={fieldClassName}
              >
                <option value="pupil">Élève</option>
                <option value="student">Étudiant</option>
              </select>
            </label>
            <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-700 sm:self-end">
              <input
                type="checkbox"
                checked={unregistered}
                onChange={(event) => {
                  setUnregistered(event.target.checked);
                  setInstitution(null);
                }}
                className="h-4 w-4 accent-emerald-700"
              />
              Mon établissement n'est pas encore enregistré dans HERITIA
            </label>
          </div>

          {unregistered ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Nom complet de l'établissement
                <input
                  value={institutionName}
                  onChange={(event) => setInstitutionName(event.target.value)}
                  className={fieldClassName}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Ville
                <input
                  value={institutionCity}
                  onChange={(event) => setInstitutionCity(event.target.value)}
                  className={fieldClassName}
                />
              </label>
            </div>
          ) : (
            <InstitutionSearchField
              type={profileType === "pupil" ? "SCHOOL" : "UNIVERSITY"}
              selected={institution}
              onSelect={setInstitution}
            />
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <AffiliationField
              label="Niveau d'études"
              value={educationLevel}
              onChange={setEducationLevel}
            />
            {profileType === "pupil" ? (
              <AffiliationField
                label="Classe"
                value={className}
                onChange={setClassName}
              />
            ) : (
              <AffiliationField
                label="Année académique"
                value={academicYear}
                onChange={setAcademicYear}
              />
            )}
            <AffiliationField
              label={profileType === "pupil" ? "Section ou option" : "Domaine d'études"}
              value={studyField}
              onChange={setStudyField}
            />
            {profileType === "student" && (
              <AffiliationField
                label="Filière ou programme"
                value={program}
                onChange={setProgram}
              />
            )}
            <AffiliationField
              label="Matricule"
              value={studentNumber}
              onChange={setStudentNumber}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DocumentUploadField
              label="Justificatif d'inscription"
              description="Attestation récente ou document officiel équivalent."
              required
              value={enrollmentProof}
              onChange={setEnrollmentProof}
            />
            <DocumentUploadField
              label="Carte d'élève ou d'étudiant"
              description="Ajoutez-la si votre établissement vous en a délivré une."
              value={learnerCard}
              onChange={setLearnerCard}
            />
          </div>

          <p className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
            Votre profil apparaîtra immédiatement dans l'espace de
            l'établissement sélectionné. La vérification des justificatifs
            restera distincte du rattachement.
          </p>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="flex justify-end">
            <button
              disabled={submitting}
              className="min-h-11 rounded-xl bg-emerald-900 px-5 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
            >
              {submitting ? "Enregistrement en cours" : "Confirmer le rattachement"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

function AffiliationField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-sm font-medium text-slate-700">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={fieldClassName}
      />
    </label>
  );
}
