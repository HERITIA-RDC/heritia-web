import { useMemo, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  LockKeyhole,
  Mail,
  UserPlus,
  UserRound,
  CircleX,
} from "lucide-react";

import { useNavigate } from "react-router-dom"
import { useAuth } from "@/shared/auth";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import { ConfirmDialog } from "@/shared/components/feedback/ConfirmDialog";
import {
  PROFILE_OPTIONS,
  ProfileDetailsModal,
  isUserProfileType,
  normalizeProfileType,
  type ProfileDetailsDraft,
  type UserProfileType,
} from "@/shared/profile";

import { Button } from "@/shared/components/ui/Button/Button";
import { Checkbox } from "@/shared/components/ui/Checkbox/Checkbox";
import { Input } from "@/shared/components/ui/Input/Input";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";

/* =========================================================
   TYPES
========================================================= */

interface RegisterPageProps {
  name?: string;
  firstName?: string;
  email?: string;
  age?: string;
  sex?: string;
  profile?: string;
  password?: string;
  confirmPassword?: string;
  acceptedTerms?: boolean;

  onNameChange?: (value: string) => void;
  onFirstNameChange?: (value: string) => void;
  onEmailChange?: (value: string) => void;
  onAgeChange?: (value: string) => void;
  onSexChange?: (value: string) => void;
  onProfileChange?: (value: string) => void;
  onPasswordChange?: (value: string) => void;
  onConfirmPasswordChange?: (value: string) => void;
  onAcceptedTermsChange?: (value: boolean) => void;

  onSubmit?: () => void;
  onLogin?: () => void;

  nameError?: string;
  firstNameError?: string;
  emailError?: string;
  ageError?: string;
  sexError?: string;
  profileError?: string;
  passwordError?: string;
  confirmPasswordError?: string;
  termsError?: string;

  isLoading?: boolean;
}

/* =========================================================
   PROFILE OPTIONS
========================================================= */

const sexOptions = [
  {
    value: "homme",
    label: "Homme",
  },
  {
    value: "femme",
    label: "Femme",
  },
  {
    value: "prefer-not-to-say",
    label: "Vaut mieux ne pas le dire",
  },
  {
    value: "autre",
    label: "Autre",
  },
];

/* =========================================================
   PASSWORD STRENGTH
========================================================= */

function getPasswordStrength(password: string) {
  
  if (!password) {
    return {
      score: 0,
      label: "Faible",
    };
  }

  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 2) {
    return {
      score: 1,
      label: "Faible",
    };
  }

  if (score <= 3) {
    return {
      score: 2,
      label: "Moyen",
    };
  }

  if (score <= 5) {
    return {
      score: 3,
      label: "Fort",
    };
  }

  return {
    score: 4,
    label: "Très fort",
  };
}

/* =========================================================
   COMPONENT
========================================================= */

export function RegisterPage({
  name,
  firstName,
  email,
  age,
  sex,
  profile,
  password,
  confirmPassword,
  acceptedTerms,

  onNameChange,
  onFirstNameChange,
  onEmailChange,
  onAgeChange,
  onSexChange,
  onProfileChange,
  onPasswordChange,
  onConfirmPasswordChange,
  onAcceptedTermsChange,

  onSubmit,
  // onLogin,

  nameError,
  firstNameError,
  emailError,
  ageError,
  sexError,
  profileError,
  passwordError,
  confirmPasswordError,
  termsError,

  isLoading = false,
}: RegisterPageProps) {

   const navigate = useNavigate();
  const auth = useAuth();
  const toast = useToast();
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const busy = isLoading || auth.isLoading || submitting;
  const [profileDraft, setProfileDraft] = useState<ProfileDetailsDraft>();
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileChangeOpen, setProfileChangeOpen] = useState(false);
  const [pendingProfileType, setPendingProfileType] = useState<UserProfileType>();

  const onLogin = () => {
    navigate("/auth/login");
  };
  /* =========================================================
     LOCAL FORM STATE
  ========================================================= */

  const [localName, setLocalName] = useState("");
  const [localFirstName, setLocalFirstName] = useState("");
  const [localEmail, setLocalEmail] = useState("");
  const [localAge, setLocalAge] = useState("");
  const [localSex, setLocalSex] = useState("");
  const [localProfile, setLocalProfile] = useState("");
  const [localPassword, setLocalPassword] = useState("");
  const [localConfirmPassword, setLocalConfirmPassword] =
    useState("");
  const [localAcceptedTerms, setLocalAcceptedTerms] =
    useState(false);

  /* =========================================================
     CURRENT VALUES
  ========================================================= */

  const currentName = name ?? localName;
  const currentFirstName = firstName ?? localFirstName;
  const currentEmail = email ?? localEmail;
  const currentAge = age ?? localAge;
  const currentSex = sex ?? localSex;
  const currentProfile = normalizeProfileType(profile ?? localProfile) ?? "";
  const currentPassword = password ?? localPassword;
  const currentConfirmPassword =
    confirmPassword ?? localConfirmPassword;
  const currentAcceptedTerms =
    acceptedTerms ?? localAcceptedTerms;

  /* =========================================================
     PASSWORD STRENGTH
  ========================================================= */

  const passwordStrength = useMemo(
    () => getPasswordStrength(currentPassword),
    [currentPassword],
  );

  /* =========================================================
     HANDLERS
  ========================================================= */

  function handleNameChange(value: string) {
    setLocalName(value);
    onNameChange?.(value);
  }

  function handleFirstNameChange(value: string) {
    setLocalFirstName(value);
    onFirstNameChange?.(value);
  }

  function handleEmailChange(value: string) {
    setLocalEmail(value);
    onEmailChange?.(value);
  }

  function handleAgeChange(value: string) {
    setLocalAge(value);
    onAgeChange?.(value);
  }

  function handleSexChange(value: string) {
    setLocalSex(value);
    onSexChange?.(value);
  }

  function selectProfile(profileType: UserProfileType) {
    setLocalProfile(profileType);
    onProfileChange?.(profileType);
    setProfileModalOpen(true);
  }

  function handleProfileChange(value: string) {
    if (!isUserProfileType(value)) return;

    if (profileDraft && profileDraft.details.type !== value) {
      setPendingProfileType(value);
      setProfileChangeOpen(true);
      return;
    }

    selectProfile(value);
  }

  function handlePasswordChange(value: string) {
    setLocalPassword(value);
    onPasswordChange?.(value);
  }

  function handleConfirmPasswordChange(value: string) {
    setLocalConfirmPassword(value);
    onConfirmPasswordChange?.(value);
  }

  function handleTermsChange(value: boolean) {
    setLocalAcceptedTerms(value);
    onAcceptedTermsChange?.(value);
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    if (busy) return;

    setSubmitError("");
    const parsedAge = Number(currentAge);
    if (!currentName.trim() || !currentFirstName.trim() || !Number.isInteger(parsedAge) || parsedAge < 5 || parsedAge > 120 || !currentSex || !/^\S+@\S+\.\S+$/.test(currentEmail) || !currentProfile || currentPassword.length < 8 || currentPassword !== currentConfirmPassword || !currentAcceptedTerms) {
      setSubmitError("Vérifiez les champs requis, le mot de passe et l'acceptation des conditions.");
      return;
    }
    if (!profileDraft || profileDraft.details.type !== currentProfile) {
      setSubmitError("Complétez les informations correspondant au profil sélectionné.");
      setProfileModalOpen(true);
      return;
    }
    if (onSubmit) { onSubmit(); return; }
    setSubmitting(true);
    try {
      await auth.register({
        name: currentName,
        firstName: currentFirstName,
        email: currentEmail,
        password: currentPassword,
        age: currentAge,
        sex: currentSex,
        profileType: currentProfile,
        profileDetails: profileDraft.details,
      });
      toast.success("Compte créé", "Poursuivez la vérification de votre adresse.");
      navigate("/auth/verify-email");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Inscription impossible.");
    } finally {
      setSubmitting(false);
    }
  }

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <AuthHeader step={1} totalSteps={3} />

        {/* =====================================================
            MAIN
        ====================================================== */}

        <main
          className="
            flex
            flex-1
            items-center
            justify-center
            px-4
            py-8

            sm:px-6
            sm:py-12

            lg:px-8
            lg:py-10
          "
        >
          <div
            className="
              w-full
              max-w-2xl

              sm:rounded-2xl
              sm:border
              sm:border-slate-200
              sm:bg-white
              sm:p-7
              sm:shadow-sm

              lg:max-w-3xl
              lg:p-9
            "
          >

            {/* =================================================
                INTRO
            ================================================= */}

<div className="text-center">
  <div
    className="
      mx-auto
      flex
      h-11
      w-11
      items-center
      justify-center
      rounded-2xl
      border
      border-emerald-200/60
      bg-emerald-50/70
      text-emerald-700
      shadow-sm
    "
  >
    <UserPlus
      className="h-5 w-5"
      strokeWidth={1.8}
    />
  </div>

  <h1
    className="
      mt-5
      text-2xl
      font-bold
      tracking-tight
      text-slate-950

      sm:text-3xl
    "
  >
    Créez votre compte
  </h1>

  <p
    className="
      mx-auto
      mt-2
      max-w-sm
      text-sm
      leading-6
      text-slate-500
    "
  >
    Rejoignez HERITIA et commencez votre
    voyage à travers l'histoire et le
    patrimoine de la République
    Démocratique du Congo.
  </p>
</div>
            {/* =================================================
                FORM
            ================================================= */}

            <form
              onSubmit={handleSubmit}
              className="
                mt-8
                space-y-5
              "
            >
              {submitError && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{submitError}</p>}

              {/* =================================================
                  IDENTITY
              ================================================= */}

              <div
                className="
                  grid
                  grid-cols-1
                  gap-5

                  sm:grid-cols-2
                "
              >

                {/* NOM */}

                <Input
                  label="Nom"
                  type="text"
                  value={currentName}
                  placeholder="Votre nom"
                  onChange={(event) =>
                    handleNameChange(
                      event.target.value,
                    )
                  }
                  error={nameError}
                  leftIcon={
                    <UserRound className="h-4 w-4" />
                  }
                />

                {/* PRÉNOM */}

                <Input
                  label="Prénom"
                  type="text"
                  value={currentFirstName}
                  placeholder="Votre prénom"
                  onChange={(event) =>
                    handleFirstNameChange(
                      event.target.value,
                    )
                  }
                  error={firstNameError}
                  leftIcon={
                    <UserRound className="h-4 w-4" />
                  }
                />
              </div>

              {/* =================================================
                  AGE + SEX
              ================================================= */}

              <div
                className="
                  grid
                  grid-cols-1
                  gap-5
                  sm:grid-cols-2
                "
              >
                {/* AGE */}

                <Input
                  label="Âge"
                  type="number"
                  min={5}
                  max={120}
                  value={currentAge}
                  placeholder="Âge"
                  onChange={(event) =>
                    handleAgeChange(
                      event.target.value,
                    )
                  }
                  error={ageError}
                  leftIcon={
                    <CalendarDays className="h-4 w-4" />
                  }
                />

                {/* SEX */}

                <div className="space-y-2">
                  <label
                    htmlFor="heritia-sex"
                    className="
                      block
                      text-sm
                      font-medium
                      text-slate-900
                    "
                  >
                    Sexe
                  </label>

                  <div className="relative">
                    <div
                      className="
                        pointer-events-none
                        absolute
                        inset-y-0
                        left-4
                        z-10
                        flex
                        items-center
                        text-slate-500
                      "
                    >
                      <UserRound className="h-4 w-4" />
                    </div>

                    <select
                      id="heritia-sex"
                      value={currentSex}
                      onChange={(event) =>
                        handleSexChange(
                          event.target.value,
                        )
                      }
                      className="
                        h-11
                        w-full
                        appearance-none
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        pl-11
                        pr-10
                        text-sm
                        text-slate-700
                        outline-none
                        transition-all
                        duration-200
                        focus:border-emerald-600
                        focus:ring-2
                        focus:ring-emerald-600/15
                        data-placeholder:text-slate-400
                      "
                    >
                      <option value="">
                        Sélectionnez
                      </option>

                      {sexOptions.map(
                        (option) => (
                          <option
                            key={option.value}
                            value={option.value}
                          >
                            {option.label}
                          </option>
                        ),
                      )}
                    </select>

                    <div
                      className="
                        pointer-events-none
                        absolute
                        inset-y-0
                        right-4
                        flex
                        items-center
                        text-slate-400
                      "
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 7.5L10 12.5L15 7.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {sexError && (
                    <p
                      className="
                        text-sm
                        text-red-500
                      "
                    >
                      {sexError}
                    </p>
                  )}
                </div>
              </div>

              {/* =================================================
                  PROFILE
              ================================================= */}

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="heritia-profile"
                    className="block text-sm font-medium text-slate-900"
                  >
                    Votre profil
                  </label>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                    Étape requise
                  </span>
                </div>

                <div className="relative">
                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-y-0
                      left-4
                      z-10
                      flex
                      items-center
                      text-slate-500
                    "
                  >
                    <BriefcaseBusiness className="h-4 w-4" />
                  </div>

                  <select
                    id="heritia-profile"
                    value={currentProfile}
                    onChange={(event) =>
                      handleProfileChange(
                        event.target.value,
                      )
                    }
                    className="
                      h-11
                      w-full
                      appearance-none
                      rounded-xl
                      border
                      border-slate-200
                      bg-white
                      pl-11
                      pr-10
                      text-sm
                      text-slate-700
                      outline-none
                      transition-all
                      duration-200
                      focus:border-emerald-600
                      focus:ring-2
                      focus:ring-emerald-600/15
                      data-placeholder:text-slate-400
                    "
                  >
                    <option value="">
                      Sélectionnez votre profil
                    </option>

                    {PROFILE_OPTIONS.map(
                      (option) => (
                        <option
                          key={option.value}
                          value={option.value}
                        >
                          {option.label}
                        </option>
                      ),
                    )}
                  </select>

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-y-0
                      right-4
                      flex
                      items-center
                      text-slate-400
                    "
                  >
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 7.5L10 12.5L15 7.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {currentProfile && profileDraft?.details.type === currentProfile ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 px-3 py-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Profil complété
                    </span>
                    <button
                      type="button"
                      className="text-xs font-semibold text-emerald-800 underline-offset-4 hover:underline"
                      onClick={() => setProfileModalOpen(true)}
                    >
                      Modifier
                    </button>
                  </div>
                ) : currentProfile ? (
                  <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4">
                    <p className="text-sm font-semibold text-red-950">
                      Complétez maintenant les informations de votre profil
                    </p>
                    <p className="mt-1 text-xs leading-5 text-red-800">
                      Une fenêtre dédiée vous demandera uniquement les informations
                      correspondant au profil choisi.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-3 border-red-300 bg-white text-red-950 hover:bg-red-100"
                      onClick={() => setProfileModalOpen(true)}
                    >
                      Renseigner mes informations
                    </Button>
                  </div>
                ) : (
                  <p className="text-xs leading-5 text-slate-500">
                    Choisissez un profil : le formulaire adapté s’ouvrira dans une
                    fenêtre dédiée sans allonger cette page.
                  </p>
                )}

                {(profileError || (submitError && currentProfile && !profileDraft)) && (
                  <p
                    className="
                      text-sm
                      text-red-500
                    "
                  >
                    {profileError ?? "Complétez les informations du profil."}
                  </p>
                )}
              </div>

              {/* =================================================
                  EMAIL
              ================================================= */}

              <Input
                label="Adresse e-mail"
                type="email"
                value={currentEmail}
                placeholder="vous@exemple.com"
                onChange={(event) =>
                  handleEmailChange(
                    event.target.value,
                  )
                }
                error={emailError}
                leftIcon={
                  <Mail className="h-4 w-4" />
                }
              />

              {/* =================================================
                  PASSWORD
              ================================================= */}

              <div>
                <Input
                  label="Mot de passe"
                  type="password"
                  value={currentPassword}
                  placeholder="Créez votre mot de passe"
                  onChange={(event) =>
                    handlePasswordChange(
                      event.target.value,
                    )
                  }
                  error={passwordError}
                  leftIcon={
                    <LockKeyhole className="h-4 w-4" />
                  }
                  showPasswordToggle
                />

                {/* PASSWORD STRENGTH */}

                <div className="mt-3">

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      gap-4
                    "
                  >
                    <span
                      className="
                        text-[11px]
                        font-medium
                        text-slate-500
                      "
                    >
                      Niveau de sécurité
                    </span>

                    <span
                      className="
                        text-[11px]
                        font-semibold
                        text-slate-600
                      "
                    >
                      {passwordStrength.label}
                    </span>
                  </div>

                  <div className="mt-2 flex gap-1.5">
                    {[1, 2, 3, 4].map(
                      (level) => {
                        const active =
                          passwordStrength.score >=
                          level;

                        let color =
                          "bg-slate-200";

                        if (active) {
                          if (level === 1) {
                            color =
                              "bg-red-500";
                          } else if (
                            level === 2
                          ) {
                            color =
                              "bg-amber-500";
                          } else if (
                            level === 3
                          ) {
                            color =
                              "bg-lime-500";
                          } else {
                            color =
                              "bg-emerald-700";
                          }
                        }

                        return (
                          <div
                            key={level}
                            className={`
                              h-1.5
                              flex-1
                              rounded-full
                              transition-all
                              duration-300
                              ${color}
                            `}
                          />
                        );
                      },
                    )}
                  </div>

                  <p
                    className="
                      mt-2
                      text-[11px]
                      leading-5
                      text-slate-400
                    "
                  >
                    Utilisez au moins 8 caractères,
                    avec des majuscules, minuscules,
                    chiffres et caractères spéciaux.
                  </p>
                </div>
              </div>

              {/* =================================================
                  CONFIRM PASSWORD
              ================================================= */}

              <Input
                label="Confirmer le mot de passe"
                type="password"
                value={currentConfirmPassword}
                placeholder="Confirmez votre mot de passe"
                onChange={(event) =>
                  handleConfirmPasswordChange(
                    event.target.value,
                  )
                }
                error={confirmPasswordError}
                leftIcon={
                  <LockKeyhole className="h-4 w-4" />
                }
                showPasswordToggle
              />

              {/* =================================================
    PASSWORD MATCH
================================================= */}

{currentConfirmPassword && (
  <>
    {currentPassword === currentConfirmPassword ? (
      <div
        className="
          -mt-2
          flex
          items-center
          gap-2
          text-xs
          font-medium
          text-emerald-700
        "
      >
        <CheckCircle2 className="h-3.5 w-3.5" />

        <span>
          Les mots de passe correspondent.
        </span>
      </div>
    ) : (
      <div
        className="
          -mt-2
          flex
          items-center
          gap-2
          text-xs
          font-medium
          text-red-600
        "
      >
        <CircleX className="h-3.5 w-3.5" />

        <span>
          Les mots de passe ne correspondent pas.
        </span>
      </div>
    )}
  </>
)}

              {/* =================================================
                  TERMS
              ================================================= */}

              <div className="pt-1">

                <Checkbox
                  id="register-terms"
                  checked={currentAcceptedTerms}
                  onCheckedChange={(checked) =>
                    handleTermsChange(
                      checked === true,
                    )
                  }
                  variant="success"
                  size="sm"
                  label={
                    <span
                      className="
                        text-xs
                        leading-5
                        text-slate-600
                      "
                    >
                      J'accepte les{" "}
                      <button
                        type="button"
                        className="
                          font-medium
                          text-emerald-700
                          hover:text-emerald-900
                          hover:underline
                        "
                      >
                        Conditions d'utilisation
                      </button>{" "}
                      et la{" "}
                      <button
                        type="button"
                        className="
                          font-medium
                          text-emerald-700
                          hover:text-emerald-900
                          hover:underline
                        "
                      >
                        Politique de confidentialité
                      </button>
                      .
                    </span>
                  }
                  error={termsError}
                />

              </div>

              {/* =================================================
                  SUBMIT
              ================================================= */}

              <Button
                type="submit"
                disabled={busy}
                loading={busy}
                className="w-full"
              >
                {busy
                  ? "Création du compte..."
                  : "Créer mon compte"}

                {!busy && (
                  <ArrowRight className="h-4 w-4" />
                )}
              </Button>
            </form>

            {/* =================================================
                LOGIN
            ================================================= */}

            <p
              className="
                mt-7
                text-center
                text-sm
                text-slate-500
              "
            >
              Vous avez déjà un compte ?{" "}

              <button
                type="button"
                onClick={onLogin}
                className="
                  font-semibold
                  text-emerald-700
                  transition-colors

                  hover:text-emerald-900
                  hover:underline
                  hover:underline-offset-4

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-600
                  focus-visible:ring-offset-2
                "
              >
                Se connecter
              </button>
            </p>

            {/* =================================================
                PRIVACY / TRUST
            ================================================= */}

            <div
              className="
                mx-auto
                mt-6
                flex
                max-w-lg
                items-center
                justify-center
                gap-2
                text-center
                text-[11px]
                leading-5
                text-slate-400
              "
            >
              <LockKeyhole
                className="
                  h-3.5
                  w-3.5
                  shrink-0
                "
              />

              <span>
                Vos informations sont protégées et
                utilisées uniquement pour améliorer
                votre expérience sur HERITIA.
              </span>
            </div>

          </div>
        </main>

        {currentProfile && (
          <ProfileDetailsModal
            key={currentProfile}
            open={profileModalOpen}
            profileType={currentProfile}
            initialValue={
              profileDraft?.details.type === currentProfile
                ? profileDraft.details
                : undefined
            }
            onOpenChange={setProfileModalOpen}
            onConfirm={(draft) => {
              setProfileDraft(draft);
              setSubmitError("");
              toast.success(
                "Informations du profil enregistrées",
                "Vous pouvez maintenant terminer votre inscription.",
              );
            }}
          />
        )}

        <ConfirmDialog
          open={profileChangeOpen}
          title="Changer de profil ?"
          description="Les informations déjà saisies pour ce profil seront supprimées. Cette action n'affecte pas les autres champs de l'inscription."
          confirmLabel="Changer de profil"
          cancelLabel="Conserver"
          destructive
          onOpenChange={setProfileChangeOpen}
          onConfirm={() => {
            if (!pendingProfileType) return;
            setProfileDraft(undefined);
            selectProfile(pendingProfileType);
            setPendingProfileType(undefined);
          }}
        />
      </div>
    </AuthLayout>
  );
}
