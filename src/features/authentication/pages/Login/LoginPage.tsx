import { useState } from "react";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button/Button";
import { Input } from "@/shared/components/ui/Input/Input";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";

import heritiaLogo from "@/assets/images/logo-Herita-blanc.ico";

interface LoginPageProps {
  email?: string;
  password?: string;

  onEmailChange?: (value: string) => void;
  onPasswordChange?: (value: string) => void;

  onSubmit?: () => void;
  onRegister?: () => void;
  onForgotPassword?: () => void;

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
  onRegister,
  onForgotPassword,

  emailError,
  passwordError,

  isLoading = false,
}: LoginPageProps) {
  /* =========================================================
     LOCAL FORM STATE
  ========================================================= */

  const [localEmail, setLocalEmail] = useState("");
  const [localPassword, setLocalPassword] = useState("");

  /*
   * If a parent provides email/password, we use them.
   * Otherwise, the page manages its own state.
   */
  const currentEmail = email ?? localEmail;
  const currentPassword = password ?? localPassword;

  /* =========================================================
     HANDLERS
  ========================================================= */

  function handleEmailChange(
    value: string,
  ) {
    setLocalEmail(value);
    onEmailChange?.(value);
  }

  function handlePasswordChange(
    value: string,
  ) {
    setLocalPassword(value);
    onPasswordChange?.(value);
  }

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    onSubmit?.();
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
            py-10

            sm:px-6
            sm:py-14
          "
        >
          <div className="w-full max-w-md">

            {/* =================================================
                INTRO
            ================================================= */}

            <div className="text-center">

              {/* Login icon */}

              <div
                className="
                  mx-auto
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-2xl
                  bg-emerald-50
                  text-emerald-700
                "
              >
                <LockKeyhole className="h-5 w-5" />
              </div>

              {/* Title */}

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
                Heureux de vous revoir
              </h1>

              {/* Description */}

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
                Connectez-vous à votre compte HERITIA
                pour continuer votre exploration de
                notre mémoire collective.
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

                <div
                  className="
                    mb-2
                    flex
                    items-center
                    justify-end
                  "
                >
                  <button
                    type="button"
                    onClick={onForgotPassword}
                    className="
                      text-xs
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
                    "
                  >
                    Mot de passe oublié ?
                  </button>
                </div>

                <Input
                  label="Mot de passe"
                  type="password"
                  value={currentPassword}
                  placeholder="Votre mot de passe"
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
              Vous n'avez pas encore de compte ?{" "}

              <button
                type="button"
                onClick={onRegister}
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
                mt-7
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