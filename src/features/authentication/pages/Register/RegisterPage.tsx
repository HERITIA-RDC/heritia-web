import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Mail,
  MapPin,
  School,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { useAuth } from "@/shared/auth";
import type {
  InstitutionSummary,
  PlayerProfileType,
  PlayerSex,
} from "@/shared/auth/auth.types";

import { AuthHeader } from "../../components/AuthHeader";
import { AuthLayout } from "../../components/AuthLayout";
import { DocumentUploadField } from "../../components/DocumentUploadField";
import { InstitutionSearchField } from "../../components/InstitutionSearchField";
import { PasswordInput } from "../../components/PasswordInput";
import {
  calculatePasswordStrength,
  PasswordStrength,
} from "../../components/PasswordStrength";

const steps = ["Profil", "Identité", "Justificatifs", "Sécurité"] as const;

const profiles: Array<{
  value: PlayerProfileType;
  label: string;
  description: string;
  icon: typeof UserRound;
}> = [
  {
    value: "independent",
    label: "Utilisateur indépendant",
    description:
      "Je découvre le patrimoine congolais sans établissement. Je pourrai activer le mode joueur indépendant ou rejoindre une institution plus tard.",
    icon: UserRound,
  },
  {
    value: "pupil",
    label: "Élève",
    description:
      "Je suis inscrit dans une école. Mon compte joueur sera automatiquement rattaché à l'établissement sélectionné.",
    icon: School,
  },
  {
    value: "student",
    label: "Étudiant",
    description:
      "Je suis inscrit dans une université. Mon compte joueur sera automatiquement rattaché à l'établissement sélectionné.",
    icon: GraduationCap,
  },
];

const sexOptions: Array<{ value: PlayerSex; label: string }> = [
  { value: "female", label: "Femme" },
  { value: "male", label: "Homme" },
  { value: "other", label: "Autre" },
  { value: "prefer-not-to-say", label: "Je préfère ne pas le préciser" },
];

type Errors = Record<string, string>;

export function RegisterPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [searchParameters] = useSearchParams();
  const oauthContinuationId =
    searchParameters.get("oauthFlow")?.trim() || undefined;
  const [step, setStep] = useState(0);
  const [profileType, setProfileType] = useState<PlayerProfileType | null>(
    null,
  );
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [sex, setSex] = useState<PlayerSex | "">("");
  const [country, setCountry] = useState("");
  const [institution, setInstitution] = useState<InstitutionSummary | null>(
    null,
  );
  const [usesUnregisteredInstitution, setUsesUnregisteredInstitution] =
    useState(false);
  const [unregisteredInstitutionName, setUnregisteredInstitutionName] =
    useState("");
  const [unregisteredInstitutionCity, setUnregisteredInstitutionCity] =
    useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [className, setClassName] = useState("");
  const [studyField, setStudyField] = useState("");
  const [faculty, setFaculty] = useState("");
  const [program, setProgram] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [studentNumber, setStudentNumber] = useState("");
  const [enrollmentProof, setEnrollmentProof] = useState<File | null>(null);
  const [learnerCard, setLearnerCard] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");

  const age = useMemo(() => calculateAge(birthDate), [birthDate]);
  const passwordStrength = useMemo(
    () => calculatePasswordStrength(password),
    [password],
  );
  const learner = profileType === "pupil" || profileType === "student";

  function changeProfile(nextProfile: PlayerProfileType) {
    if (nextProfile !== profileType) {
      setInstitution(null);
      setUsesUnregisteredInstitution(false);
      setUnregisteredInstitutionName("");
      setUnregisteredInstitutionCity("");
      setEnrollmentProof(null);
      setLearnerCard(null);
    }

    setProfileType(nextProfile);
    setErrors({});
  }

  function validateCurrentStep(): boolean {
    const nextErrors: Errors = {};

    if (step === 0 && !profileType) {
      nextErrors.profileType =
        "Choisissez le profil qui correspond à votre situation.";
    }

    if (step === 1) {
      if (!lastName.trim()) nextErrors.lastName = "Indiquez votre nom.";
      if (!firstName.trim()) nextErrors.firstName = "Indiquez votre prénom.";
      if (!/^[a-zA-Z0-9_-]{3,30}$/.test(username)) {
        nextErrors.username =
          "Utilisez 3 à 30 lettres, chiffres, tirets ou soulignements.";
      }
      if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
        nextErrors.email = "Indiquez une adresse e-mail valide.";
      }
      if (age === null || age < 5 || age > 120) {
        nextErrors.birthDate = "Indiquez une date de naissance valide.";
      }
      if (!sex) nextErrors.sex = "Sélectionnez une option.";
      if (!country.trim()) nextErrors.country = "Indiquez votre pays.";

      if (learner && !usesUnregisteredInstitution && !institution) {
        nextErrors.institution =
          "Sélectionnez un établissement vérifié dans les résultats.";
      }

      if (
        learner &&
        usesUnregisteredInstitution &&
        !unregisteredInstitutionName.trim()
      ) {
        nextErrors.unregisteredInstitutionName =
          "Indiquez le nom complet de votre établissement.";
      }

      if (profileType === "pupil") {
        if (!educationLevel.trim()) {
          nextErrors.educationLevel = "Indiquez votre niveau d'études.";
        }
        if (!className.trim()) nextErrors.className = "Indiquez votre classe.";
        if (!studyField.trim()) {
          nextErrors.studyField = "Indiquez votre section ou option.";
        }
        if (!studentNumber.trim()) {
          nextErrors.studentNumber = "Indiquez votre matricule scolaire.";
        }
      }

      if (profileType === "student") {
        if (!faculty.trim()) nextErrors.faculty = "Indiquez votre faculté.";
        if (!program.trim()) nextErrors.program = "Indiquez votre filière.";
        if (!educationLevel.trim()) {
          nextErrors.educationLevel = "Indiquez votre niveau d'études.";
        }
        if (!academicYear.trim()) {
          nextErrors.academicYear = "Indiquez l'année académique.";
        }
        if (!studentNumber.trim()) {
          nextErrors.studentNumber = "Indiquez votre matricule étudiant.";
        }
      }
    }

    if (step === 2 && learner && !enrollmentProof) {
      nextErrors.enrollmentProof = "Ajoutez un justificatif d'inscription.";
    }

    if (step === 3) {
      if (!passwordStrength.isValid) {
        nextErrors.password =
          "Le mot de passe ne respecte pas toutes les règles.";
      }
      if (password !== confirmation) {
        nextErrors.confirmation =
          "Les deux mots de passe ne correspondent pas.";
      }
      if (!acceptedTerms) {
        nextErrors.terms = "Acceptez les conditions pour continuer.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function continueToNextStep() {
    setSubmitError("");

    if (!validateCurrentStep()) {
      return;
    }

    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    if (!validateCurrentStep() || !profileType || !sex) {
      return;
    }

    try {
      const result = await auth.register({
        oauthContinuationId,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: username.trim(),
        email: email.trim().toLowerCase(),
        birthDate,
        sex,
        country: country.trim(),
        profileType,
        institutionRegistrationMode: learner
          ? usesUnregisteredInstitution
            ? "UNREGISTERED"
            : "REGISTERED"
          : undefined,
        institutionId: institution?.id,
        institutionName:
          institution?.name || unregisteredInstitutionName.trim() || undefined,
        institutionCity:
          unregisteredInstitutionCity.trim() || institution?.city || undefined,
        educationLevel: educationLevel.trim() || undefined,
        className: className.trim() || undefined,
        studyField: studyField.trim() || undefined,
        faculty: faculty.trim() || undefined,
        program: program.trim() || undefined,
        academicYear: academicYear.trim() || undefined,
        studentNumber: studentNumber.trim() || undefined,
        documents: [
          ...(enrollmentProof
            ? [{ kind: "ENROLLMENT_PROOF" as const, file: enrollmentProof }]
            : []),
          ...(learnerCard
            ? [{ kind: "LEARNER_CARD" as const, file: learnerCard }]
            : []),
        ],
        password,
      });

      navigate(
        result.status === "authenticated"
          ? "/profile"
          : "/auth/verify-email",
        { replace: true },
      );
    } catch (cause) {
      setSubmitError(
        cause instanceof Error ? cause.message : "Inscription impossible.",
      );
    }
  }

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">
        <AuthHeader step={step + 1} totalSteps={steps.length} />

        <main className="flex flex-1 justify-center px-5 pb-8 pt-2 sm:px-8 lg:px-10">
          <div className="w-full max-w-2xl">
            <header>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                {steps[step]} · Étape {step + 1} sur {steps.length}
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
                {stepTitle(step)}
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {stepDescription(step)}
              </p>
            </header>

            {submitError && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {submitError}
              </p>
            )}

            {oauthContinuationId && (
              <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
                Votre identité Google ou Apple a été vérifiée. Complétez encore
                votre profil, votre établissement et vos justificatifs HERITIA.
              </div>
            )}

            <form onSubmit={submit} className="mt-7">
              {step === 0 && (
                <ProfileStep
                  selected={profileType}
                  onSelect={changeProfile}
                  error={errors.profileType}
                />
              )}

              {step === 1 && (
                <IdentityStep
                  profileType={profileType}
                  firstName={firstName}
                  lastName={lastName}
                  username={username}
                  email={email}
                  birthDate={birthDate}
                  age={age}
                  sex={sex}
                  country={country}
                  institution={institution}
                  usesUnregisteredInstitution={usesUnregisteredInstitution}
                  unregisteredInstitutionName={unregisteredInstitutionName}
                  unregisteredInstitutionCity={unregisteredInstitutionCity}
                  educationLevel={educationLevel}
                  className={className}
                  studyField={studyField}
                  faculty={faculty}
                  program={program}
                  academicYear={academicYear}
                  studentNumber={studentNumber}
                  errors={errors}
                  onFirstName={setFirstName}
                  onLastName={setLastName}
                  onUsername={setUsername}
                  onEmail={setEmail}
                  onBirthDate={setBirthDate}
                  onSex={setSex}
                  onCountry={setCountry}
                  onInstitution={setInstitution}
                  onUsesUnregisteredInstitution={(value) => {
                    setUsesUnregisteredInstitution(value);
                    setInstitution(null);
                  }}
                  onUnregisteredInstitutionName={setUnregisteredInstitutionName}
                  onUnregisteredInstitutionCity={setUnregisteredInstitutionCity}
                  onEducationLevel={setEducationLevel}
                  onClassName={setClassName}
                  onStudyField={setStudyField}
                  onFaculty={setFaculty}
                  onProgram={setProgram}
                  onAcademicYear={setAcademicYear}
                  onStudentNumber={setStudentNumber}
                />
              )}

              {step === 2 && (
                <DocumentsStep
                  profileType={profileType}
                  enrollmentProof={enrollmentProof}
                  learnerCard={learnerCard}
                  onEnrollmentProof={setEnrollmentProof}
                  onLearnerCard={setLearnerCard}
                  error={errors.enrollmentProof}
                />
              )}

              {step === 3 && (
                <SecurityStep
                  password={password}
                  confirmation={confirmation}
                  acceptedTerms={acceptedTerms}
                  errors={errors}
                  onPassword={setPassword}
                  onConfirmation={setConfirmation}
                  onAcceptedTerms={setAcceptedTerms}
                />
              )}

              <div className={`mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center ${step === 0 ? "sm:justify-end" : "sm:justify-between"}`}>
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep((current) => current - 1);
                    }}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    Retour
                  </button>
                ) : null}

                {step < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={continueToNextStep}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 text-sm font-semibold text-white hover:bg-emerald-900"
                  >
                    Continuer
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={auth.isLoading}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 text-sm font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {auth.isLoading ? "Création en cours..." : "Recevoir mon code"}
                    {!auth.isLoading && (
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    )}
                  </button>
                )}
              </div>
            </form>

            {step === 0 && (
              <>
                <p className="mt-6 text-center text-sm text-slate-600">
                  Déjà un compte ? <Link to="/auth/login" className="font-semibold text-[var(--heritia-green)] hover:underline">Se connecter</Link>
                </p>
              </>
            )}

            <p className="mt-6 text-center text-xs leading-5 text-slate-400">
              {profileType === "independent"
                ? "Votre compte indépendant sera actif sans institution. Le mode joueur restera un choix disponible depuis votre tableau de bord."
                : "Après la vérification de votre adresse e-mail, votre compte joueur sera automatiquement rattaché à l'établissement sélectionné."}
            </p>
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}

function ProfileStep({
  selected,
  onSelect,
  error,
}: {
  selected: PlayerProfileType | null;
  onSelect: (profile: PlayerProfileType) => void;
  error?: string;
}) {
  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Choix du profil"
        className="grid gap-3"
      >
        {profiles.map((profile) => {
          const Icon = profile.icon;
          const active = selected === profile.value;

          return (
            <button
              key={profile.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(profile.value)}
              className={`flex items-start gap-4 rounded-2xl border p-4 text-left transition sm:p-5 ${
                active
                  ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/10"
                  : "border-slate-200 bg-white hover:border-emerald-300"
              }`}
            >
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                  active
                    ? "bg-emerald-700 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[var(--heritia-blue)]">
                  {profile.label}
                </span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">
                  {profile.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

interface IdentityStepProps {
  profileType: PlayerProfileType | null;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  birthDate: string;
  age: number | null;
  sex: PlayerSex | "";
  country: string;
  institution: InstitutionSummary | null;
  usesUnregisteredInstitution: boolean;
  unregisteredInstitutionName: string;
  unregisteredInstitutionCity: string;
  educationLevel: string;
  className: string;
  studyField: string;
  faculty: string;
  program: string;
  academicYear: string;
  studentNumber: string;
  errors: Errors;
  onFirstName: (value: string) => void;
  onLastName: (value: string) => void;
  onUsername: (value: string) => void;
  onEmail: (value: string) => void;
  onBirthDate: (value: string) => void;
  onSex: (value: PlayerSex | "") => void;
  onCountry: (value: string) => void;
  onInstitution: (value: InstitutionSummary | null) => void;
  onUsesUnregisteredInstitution: (value: boolean) => void;
  onUnregisteredInstitutionName: (value: string) => void;
  onUnregisteredInstitutionCity: (value: string) => void;
  onEducationLevel: (value: string) => void;
  onClassName: (value: string) => void;
  onStudyField: (value: string) => void;
  onFaculty: (value: string) => void;
  onProgram: (value: string) => void;
  onAcademicYear: (value: string) => void;
  onStudentNumber: (value: string) => void;
}

function IdentityStep(props: IdentityStepProps) {
  const learner =
    props.profileType === "pupil" || props.profileType === "student";

  return (
    <div className="space-y-7">
      <section>
        <SectionTitle icon={UserRound}>Informations personnelles</SectionTitle>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field
            label="Nom"
            value={props.lastName}
            onChange={props.onLastName}
            error={props.errors.lastName}
            autoComplete="family-name"
          />
          <Field
            label="Prénom"
            value={props.firstName}
            onChange={props.onFirstName}
            error={props.errors.firstName}
            autoComplete="given-name"
          />
          <Field
            label="Nom d'utilisateur"
            value={props.username}
            onChange={props.onUsername}
            error={props.errors.username}
            autoComplete="username"
            helper="3 à 30 lettres, chiffres, tirets ou soulignements."
          />
          <Field
            label="Adresse e-mail"
            type="email"
            value={props.email}
            onChange={props.onEmail}
            error={props.errors.email}
            autoComplete="email"
            icon={Mail}
          />
          <Field
            label="Date de naissance"
            type="date"
            value={props.birthDate}
            onChange={props.onBirthDate}
            error={props.errors.birthDate}
            autoComplete="bday"
            icon={CalendarDays}
            helper={
              props.age === null
                ? "Votre âge sera calculé automatiquement."
                : `Âge calculé : ${props.age} ans`
            }
          />
          <SelectField
            label="Sexe"
            value={props.sex}
            onChange={(value) => props.onSex(value as PlayerSex | "")}
            error={props.errors.sex}
            options={sexOptions}
          />
          <div className="sm:col-span-2">
            <Field
              label="Pays"
              value={props.country}
              onChange={props.onCountry}
              error={props.errors.country}
              autoComplete="country-name"
              placeholder="Ex. République démocratique du Congo"
              icon={MapPin}
            />
          </div>
        </div>
      </section>

      {learner && (
        <section className="border-t border-slate-100 pt-7">
          <SectionTitle icon={BookOpen}>
            {props.profileType === "pupil"
              ? "Parcours scolaire"
              : "Parcours universitaire"}
          </SectionTitle>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Cette sélection crée une demande de rattachement. Elle ne donne
            aucun accès privé avant la validation de l'établissement.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <div className="grid grid-cols-1 gap-2 rounded-xl bg-slate-100 p-1 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => props.onUsesUnregisteredInstitution(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                    props.usesUnregisteredInstitution
                      ? "text-slate-600 hover:bg-white/70"
                      : "bg-white text-emerald-800 shadow-sm"
                  }`}
                >
                  Établissement déjà dans HERITIA
                </button>
                <button
                  type="button"
                  onClick={() => props.onUsesUnregisteredInstitution(true)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                    props.usesUnregisteredInstitution
                      ? "bg-white text-emerald-800 shadow-sm"
                      : "text-slate-600 hover:bg-white/70"
                  }`}
                >
                  Mon établissement n'est pas encore inscrit
                </button>
              </div>
            </div>

            {props.usesUnregisteredInstitution ? (
              <div className="grid gap-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:col-span-2 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <p className="text-xs leading-5 text-amber-900">
                    Vous pouvez continuer sans bloquer votre inscription.
                    HERITIA enregistrera le nom déclaré et préparera le
                    rattachement lorsque l'établissement rejoindra la
                    plateforme.
                  </p>
                </div>
                <Field
                  label="Nom complet de l'établissement"
                  value={props.unregisteredInstitutionName}
                  onChange={props.onUnregisteredInstitutionName}
                  error={props.errors.unregisteredInstitutionName}
                  placeholder={
                    props.profileType === "pupil"
                      ? "Ex. Complexe scolaire..."
                      : "Ex. Université..."
                  }
                />
                <Field
                  label="Ville de l'établissement"
                  value={props.unregisteredInstitutionCity}
                  onChange={props.onUnregisteredInstitutionCity}
                  placeholder="Ex. Kinshasa"
                  helper="Facultatif, mais utile pour identifier l'établissement."
                />
              </div>
            ) : (
              <InstitutionSearchField
                type={props.profileType === "pupil" ? "SCHOOL" : "UNIVERSITY"}
                selected={props.institution}
                onSelect={props.onInstitution}
                error={props.errors.institution}
              />
            )}

            {props.profileType === "pupil" ? (
              <>
                <Field
                  label="Niveau d'études"
                  value={props.educationLevel}
                  onChange={props.onEducationLevel}
                  error={props.errors.educationLevel}
                  placeholder="Ex. Secondaire"
                />
                <Field
                  label="Classe"
                  value={props.className}
                  onChange={props.onClassName}
                  error={props.errors.className}
                  placeholder="Ex. 4e secondaire"
                />
                <Field
                  label="Section ou option"
                  value={props.studyField}
                  onChange={props.onStudyField}
                  error={props.errors.studyField}
                  placeholder="Ex. Scientifique"
                />
              </>
            ) : (
              <>
                <Field
                  label="Faculté"
                  value={props.faculty}
                  onChange={props.onFaculty}
                  error={props.errors.faculty}
                  placeholder="Ex. Sciences et technologies"
                />
                <Field
                  label="Filière ou programme"
                  value={props.program}
                  onChange={props.onProgram}
                  error={props.errors.program}
                  placeholder="Ex. Génie logiciel"
                />
                <Field
                  label="Niveau d'études"
                  value={props.educationLevel}
                  onChange={props.onEducationLevel}
                  error={props.errors.educationLevel}
                  placeholder="Ex. Licence 2"
                />
                <Field
                  label="Année académique"
                  value={props.academicYear}
                  onChange={props.onAcademicYear}
                  error={props.errors.academicYear}
                  placeholder="Ex. 2026-2027"
                />
              </>
            )}

            <div
              className={props.profileType === "pupil" ? "" : "sm:col-span-2"}
            >
              <Field
                label={
                  props.profileType === "pupil"
                    ? "Matricule scolaire"
                    : "Matricule étudiant"
                }
                value={props.studentNumber}
                onChange={props.onStudentNumber}
                error={props.errors.studentNumber}
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function DocumentsStep({
  profileType,
  enrollmentProof,
  learnerCard,
  onEnrollmentProof,
  onLearnerCard,
  error,
}: {
  profileType: PlayerProfileType | null;
  enrollmentProof: File | null;
  learnerCard: File | null;
  onEnrollmentProof: (file: File | null) => void;
  onLearnerCard: (file: File | null) => void;
  error?: string;
}) {
  if (profileType === "independent") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 text-center">
        <ShieldCheck
          aria-hidden="true"
          className="mx-auto h-8 w-8 text-emerald-700"
        />
        <h2 className="mt-3 text-base font-semibold text-[var(--heritia-blue)]">
          Aucun justificatif requis
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-emerald-900/70">
          Un utilisateur indépendant peut continuer sans document. Le mode
          joueur indépendant et une future demande de rattachement resteront
          des choix explicites depuis son tableau de bord.
        </p>
      </div>
    );
  }

  const pupil = profileType === "pupil";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
        Les documents sont privés. Ils servent uniquement à vérifier votre
        rattachement et ne sont jamais considérés comme approuvés avant l'examen
        de l'établissement.
      </div>
      <DocumentUploadField
        label={
          pupil
            ? "Justificatif de scolarité"
            : "Justificatif d'inscription universitaire"
        }
        description={
          pupil
            ? "Ajoutez une attestation de scolarité récente ou un document officiel équivalent."
            : "Ajoutez une attestation d'inscription récente ou un document officiel équivalent."
        }
        required
        value={enrollmentProof}
        onChange={onEnrollmentProof}
        error={error}
      />
      <DocumentUploadField
        label={pupil ? "Carte d'élève" : "Carte d'étudiant"}
        description="Ajoutez la carte si votre établissement vous en a délivré une."
        value={learnerCard}
        onChange={onLearnerCard}
      />
    </div>
  );
}

function SecurityStep({
  password,
  confirmation,
  acceptedTerms,
  errors,
  onPassword,
  onConfirmation,
  onAcceptedTerms,
}: {
  password: string;
  confirmation: string;
  acceptedTerms: boolean;
  errors: Errors;
  onPassword: (value: string) => void;
  onConfirmation: (value: string) => void;
  onAcceptedTerms: (value: boolean) => void;
}) {
  return (
    <div>
      <div className="grid gap-5">
        <div>
          <PasswordInput
            id="registration-password"
            label="Mot de passe"
            value={password}
            onChange={(event) => onPassword(event.target.value)}
            autoComplete="new-password"
            minLength={8}
            maxLength={256}
            error={errors.password}
          />
          <PasswordStrength value={password} />
        </div>
        <PasswordInput
          id="registration-password-confirmation"
          label="Confirmer le mot de passe"
          value={confirmation}
          onChange={(event) => onConfirmation(event.target.value)}
          autoComplete="new-password"
          minLength={8}
          maxLength={256}
          error={errors.confirmation}
        />
      </div>

      <label className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-700">
        <input
          type="checkbox"
          checked={acceptedTerms}
          onChange={(event) => onAcceptedTerms(event.target.checked)}
          className="mt-1 h-4 w-4 accent-emerald-700"
        />
        <span>
          J'accepte les <a href="/conditions" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--heritia-green)] underline underline-offset-2">conditions d'utilisation</a> et la <a href="/confidentialite" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--heritia-green)] underline underline-offset-2">politique de confidentialité</a> de HERITIA.
        </span>
      </label>
      {errors.terms && <ErrorText>{errors.terms}</ErrorText>}

      <div className="mt-5 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">
        Un code de vérification sera envoyé à votre adresse e-mail. Le compte
        sera créé après sa validation.
      </div>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  children,
}: {
  icon: typeof UserRound;
  children: string;
}) {
  return (
    <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--heritia-blue)]">
      <Icon aria-hidden="true" className="h-4 w-4 text-emerald-700" />
      {children}
    </h2>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "date";
  autoComplete?: string;
  placeholder?: string;
  helper?: string;
  error?: string;
  icon?: typeof UserRound;
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
  helper,
  error,
  icon: Icon,
}: FieldProps) {
  return (
    <label className="block text-sm font-medium text-slate-800">
      {label}
      <span className="relative mt-1.5 block">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
        )}
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          className={`min-h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${Icon ? "pl-10" : ""} ${error ? "border-red-300 focus:border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-100"}`}
        />
      </span>
      {helper && (
        <span className="mt-1.5 block text-xs text-slate-500">{helper}</span>
      )}
      {error && <ErrorText>{error}</ErrorText>}
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  error?: string;
}) {
  return (
    <label className="block text-sm font-medium text-slate-800">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className={`mt-1.5 min-h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 outline-none focus:ring-2 ${error ? "border-red-300 focus:border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-100"}`}
      >
        <option value="">Sélectionnez une option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <ErrorText>{error}</ErrorText>}
    </label>
  );
}

function ErrorText({ children }: { children: string }) {
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {children}
    </p>
  );
}

function calculateAge(value: string): number | null {
  if (!value) return null;
  const birthDate = new Date(`${value}T00:00:00`);
  if (Number.isNaN(birthDate.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const month = today.getMonth() - birthDate.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate()))
    age -= 1;
  return age;
}

function stepTitle(step: number): string {
  return (
    [
      "Quel profil vous correspond ?",
      "Présentez-vous",
      "Ajoutez vos justificatifs",
      "Sécurisez votre compte",
    ][step] ?? "Créer votre compte"
  );
}

function stepDescription(step: number): string {
  return (
    [
      "Ce choix personnalise votre expérience sans vous accorder de privilège administratif.",
      "Renseignez votre identité et, si nécessaire, votre établissement réel.",
      "Les documents permettent à l'établissement de vérifier votre demande de rattachement.",
      "Choisissez un mot de passe robuste avant la vérification de votre e-mail.",
    ][step] ?? ""
  );
}
