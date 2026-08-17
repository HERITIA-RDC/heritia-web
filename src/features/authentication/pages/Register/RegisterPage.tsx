import {
  ArrowRight,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button/Button";
import { Input } from "@/shared/components/ui/Input/Input";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";

interface RegisterPageProps {
  name?: string;
  email?: string;
  password?: string;

  onNameChange?: (value: string) => void;
  onEmailChange?: (value: string) => void;
  onPasswordChange?: (value: string) => void;

  onSubmit?: () => void;
  onLogin?: () => void;

  nameError?: string;
  emailError?: string;
  passwordError?: string;

  isLoading?: boolean;
}

export function RegisterPage({
  name = "",
  email = "",
  password = "",

  onNameChange,
  onEmailChange,
  onPasswordChange,

  onSubmit,
  onLogin,

  nameError,
  emailError,
  passwordError,

  isLoading = false,
}: RegisterPageProps) {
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
                <UserRound className="h-5 w-5" />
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
              onSubmit={(event) => {
                event.preventDefault();
                onSubmit?.();
              }}
              className="mt-8 space-y-5"
            >

              {/* =================================================
                  NAME
              ================================================= */}

              <Input
                label="Nom complet"
                type="text"
                value={name}
                placeholder="Votre nom complet"
                onChange={(event) =>
                  onNameChange?.(event.target.value)
                }
                error={nameError}
                leftIcon={
                  <UserRound className="h-4 w-4" />
                }
                required
              />

              {/* =================================================
                  EMAIL
              ================================================= */}

              <Input
                label="Adresse e-mail"
                type="email"
                value={email}
                placeholder="vous@exemple.com"
                onChange={(event) =>
                  onEmailChange?.(event.target.value)
                }
                error={emailError}
                leftIcon={
                  <Mail className="h-4 w-4" />
                }
                required
              />

              {/* =================================================
                  PASSWORD
              ================================================= */}

              <Input
                label="Mot de passe"
                type="password"
                value={password}
                placeholder="Créez votre mot de passe"
                onChange={(event) =>
                  onPasswordChange?.(
                    event.target.value,
                  )
                }
                error={passwordError}
                leftIcon={
                  <LockKeyhole className="h-4 w-4" />
                }
                showPasswordToggle
                required
              />

              {/* =================================================
                  PASSWORD INFORMATION
              ================================================= */}

              <p
                className="
                  -mt-2
                  text-xs
                  leading-5
                  text-slate-400
                "
              >
                Choisissez un mot de passe suffisamment
                sécurisé pour protéger votre compte.
              </p>

              {/* =================================================
                  SUBMIT
              ================================================= */}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading
                  ? "Création du compte..."
                  : "Créer mon compte"}

                {!isLoading && (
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
                PRIVACY
            ================================================= */}

            <p
              className="
                mx-auto
                mt-6
                max-w-sm
                text-center
                text-[11px]
                leading-5
                text-slate-400
              "
            >
              En créant votre compte, vous acceptez
              les conditions d'utilisation et la
              politique de confidentialité de HERITIA.
            </p>
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}