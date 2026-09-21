import { useState } from "react";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  UserRoundKey,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button/Button";
import { Checkbox } from "@/shared/components/ui/Checkbox/Checkbox";
import { Input } from "@/shared/components/ui/Input/Input";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";

import { useNavigate } from "react-router-dom";
import { useAuth } from "@/shared/auth";
import { useToast } from "@/shared/components/feedback/Toast/useToast";

interface LoginPageProps {
  email?: string;
  password?: string;

  onEmailChange?: (value: string) => void;
  onPasswordChange?: (value: string) => void;

  onSubmit?: () => void;
  onRegister?: () => void;
  onForgotPassword?: () => void;

  onGoogleLogin?: () => void;
  onAppleLogin?: () => void;

  emailError?: string;
  passwordError?: string;

  isLoading?: boolean;
}

export function LoginPage({
  email,
  password,

  onEmailChange,
  onPasswordChange,

  onSubmit,
  // onRegister,
  onForgotPassword,

  onGoogleLogin,
  onAppleLogin,

  emailError,
  passwordError,

  isLoading = false,
}: LoginPageProps) {
  const navigate = useNavigate();
  const auth = useAuth();
  const toast = useToast();
  const [submitError, setSubmitError] = useState("");

  const onCreateAccount = () => {
    navigate("/register");
  };
  /* =========================================================
     LOCAL FORM STATE
  ========================================================= */

  const [localEmail, setLocalEmail] = useState("");
  const [localPassword, setLocalPassword] = useState("");

  const [rememberMe, setRememberMe] =
    useState<boolean>(false);

  /*
   * If the parent provides a value, use it.
   * Otherwise, use the local state.
   */
  const currentEmail = email ?? localEmail;
  const currentPassword =
    password ?? localPassword;

  /* =========================================================
     HANDLERS
  ========================================================= */

  function handleEmailChange(value: string) {
    setLocalEmail(value);
    onEmailChange?.(value);
  }

  function handlePasswordChange(value: string) {
    setLocalPassword(value);
    onPasswordChange?.(value);
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (onSubmit) { onSubmit(); return; }
    setSubmitError("");
    try {
      const step = await auth.login(currentEmail, currentPassword);
      toast.success("Connexion réussie");
      navigate(step === "done" ? "/" : `/auth/${step}`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Connexion impossible.");
    }
  }

  function handleRememberMeChange(
    checked: boolean | "indeterminate",
  ) {
    setRememberMe(checked === true);
  }

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <AuthHeader />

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
            lg:py-12
          "
        >

          {/* ===================================================
              LOGIN CARD
          =================================================== */}

          <div
            className="
              w-full
              max-w-md

              sm:rounded-2xl
              sm:border
              sm:border-slate-200/80
              sm:bg-white
              sm:p-8
              sm:shadow-[0_12px_40px_rgba(15,23,42,0.06)]

              lg:max-w-lg
              lg:p-9
            "
          >

            {/* =================================================
                INTRO
            ================================================= */}

            <div className="text-center">

              {/* =================================================
                  LOGIN ICON
              ================================================= */}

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
                <UserRoundKey
                  className="h-5 w-5"
                  strokeWidth={1.8}
                />
              </div>

              {/* =================================================
                  TITLE
              ================================================= */}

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
                Connexion
              </h1>

              {/* =================================================
                  SUBTITLE
              ================================================= */}

              <p
                className="
                  mt-1.5
                  text-sm
                  leading-6
                  text-slate-500
                "
              >
                Bon retour parmi nous !
              </p>

            </div>

            {/* =================================================
                FORM
            ================================================= */}

            <form
              onSubmit={handleSubmit}
              className="
                mt-7
                space-y-5
              "
            >
              {submitError && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{submitError}</p>}

              {/* =================================================
                  EMAIL
              ================================================= */}

              <Input
                label="Adresse e-mail"
                type="email"
                value={currentEmail}
                placeholder="Entrez votre adresse e-mail"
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

              <Input
                label="Mot de passe"
                type="password"
                value={currentPassword}
                placeholder="Entrez votre mot de passe"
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

              {/* =================================================
                  REMEMBER ME + FORGOT PASSWORD
              ================================================= */}

              <div
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  gap-3
                "
              >

                {/* Remember me */}

                <Checkbox
                  id="remember-me"
                  checked={rememberMe}
                  onCheckedChange={handleRememberMeChange}
                  label={
                    <span
                      className="
                        text-xs
                        leading-5
                        text-slate-600
                      "
                    >
                      Se souvenir de moi
                    </span>
                  }
                  variant="success"
                  size="sm"
                  error={undefined}
                />

                {/* Forgot password */}

                <button
                  type="button"
                  onClick={onForgotPassword ?? (() => toast.info("Bientôt disponible", "La récupération du mot de passe sera disponible avec le backend."))}
                  className="
                    shrink-0
                    text-[11px]
                    font-medium
                    text-emerald-700
                    transition-colors

                    hover:text-emerald-900
                    hover:underline
                    hover:underline-offset-4

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-emerald-600
                    focus-visible:ring-offset-2

                    sm:text-xs
                  "
                >
                  Mot de passe oublié ?
                </button>

              </div>

              {/* =================================================
                  SUBMIT
              ================================================= */}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading
                  ? "Connexion..."
                  : "Se connecter"}

                {!isLoading && (
                  <ArrowRight className="h-4 w-4" />
                )}
              </Button>

            </form>

            {/* =================================================
                SOCIAL DIVIDER
            ================================================= */}

            <div
              className="
                my-6
                flex
                items-center
                gap-3
              "
            >

              <div className="h-px flex-1 bg-slate-200" />

              <span
                className="
                  shrink-0
                  text-[11px]
                  font-medium
                  text-slate-400
                "
              >
                ou continuer avec
              </span>

              <div className="h-px flex-1 bg-slate-200" />

            </div>

            {/* =================================================
                SOCIAL LOGIN
            ================================================= */}

            <div
              className="
                flex
                w-full
                flex-col
                gap-2.5
              "
            >

              {/* =================================================
                  GOOGLE
              ================================================= */}

              <button
                type="button"
                onClick={onGoogleLogin ?? (() => toast.info("Bientôt disponible", "La connexion Google sera disponible avec le backend."))}
                className="
                  inline-flex
                  h-10
                  w-full
                  items-center
                  justify-center
                  gap-2.5
                  rounded-lg
                  border
                  border-slate-200
                  bg-white
                  px-4
                  text-sm
                  font-medium
                  text-slate-700
                  transition-all
                  duration-200

                  hover:-translate-y-0.5
                  hover:border-slate-300
                  hover:bg-slate-50
                  hover:shadow

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-600
                  focus-visible:ring-offset-2
                "
              >
                <GoogleIcon />

                <span>
                  Continuer avec Google
                </span>
              </button>

              {/* =================================================
                  APPLE
              ================================================= */}

              <button
                type="button"
                onClick={onAppleLogin ?? (() => toast.info("Bientôt disponible", "La connexion Apple sera disponible avec le backend."))}
                className="
                  inline-flex
                  h-10
                  w-full
                  items-center
                  justify-center
                  gap-2.5
                  rounded-lg
                  border
                  border-slate-200
                  bg-white
                  px-4
                  text-sm
                  font-medium
                  text-slate-700
                  transition-all
                  duration-200

                  hover:-translate-y-0.5
                  hover:border-slate-300
                  hover:bg-slate-50
                  hover:shadow

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-600
                  focus-visible:ring-offset-2
                "
              >
                <AppleIcon />

                <span>
                  Continuer avec Apple
                </span>
              </button>

            </div>

            {/* =================================================
                REGISTER
            ================================================= */}

            <p
              className="
                mt-7
                text-center
                text-sm
                text-slate-500
              "
            >
              Pas encore de compte ?{" "}

              <button
                type="button"
                onClick={onCreateAccount}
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
                Créer un compte
              </button>
            </p>

            {/* =================================================
                TRUST MESSAGE
            ================================================= */}

            <div
              className="
                mx-auto
                mt-6
                flex
                max-w-sm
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
                utilisées uniquement pour votre
                expérience HERITIA.
              </span>
            </div>

          </div>
        </main>
      </div>
    </AuthLayout>
  );
}

/* =============================================================
   GOOGLE ICON
============================================================= */

function GoogleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        fill="#4285F4"
        d="M21.35 12.27c0-.71-.06-1.39-.18-2.05H12v3.88h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.22Z"
      />

      <path
        fill="#34A853"
        d="M12 21.75c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.53A9.75 9.75 0 0 0 12 21.75Z"
      />

      <path
        fill="#FBBC05"
        d="M6.54 13.83A5.86 5.86 0 0 1 6.23 12c0-.64.11-1.26.31-1.83V7.64H3.3A9.75 9.75 0 0 0 2.25 12c0 1.57.38 3.05 1.05 4.36l3.24-2.53Z"
      />

      <path
        fill="#EA4335"
        d="M12 6.14c1.43 0 2.72.49 3.73 1.45l2.8-2.8C16.84 3.22 14.63 2.25 12 2.25A9.75 9.75 0 0 0 3.3 7.64l3.24 2.53c.77-2.31 2.92-4.03 5.46-4.03Z"
      />
    </svg>
  );
}

/* =============================================================
   APPLE ICON
============================================================= */

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 fill-current"
    >
      <path d="M16.77 12.8c.02 2.1 1.84 2.8 1.86 2.81-.02.05-.29.99-.96 1.96-.58.84-1.18 1.67-2.13 1.69-.93.02-1.23-.55-2.3-.55-1.08 0-1.41.53-2.3.57-.92.03-1.62-.91-2.2-1.75-1.2-1.72-2.11-4.86-.88-6.99.61-1.06 1.71-1.73 2.9-1.75.91-.02 1.77.61 2.3.61.53 0 1.53-.76 2.58-.65.44.02 1.67.18 2.46 1.34-.06.04-1.47.86-1.45 2.71ZM15.08 7.68c.48-.58.81-1.39.72-2.2-.7.03-1.54.47-2.04 1.05-.45.52-.84 1.35-.73 2.14.78.06 1.57-.4 2.05-.99Z" />
    </svg>
  );
}
