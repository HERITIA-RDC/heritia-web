import {
  ArrowLeft,
  ArrowRight,
  MailCheck,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button/Button";
import { Input } from "@/shared/components/ui/Input/Input";

import { AuthLayout } from "../../components/AuthLayout";
import { AuthHeader } from "../../components/AuthHeader";

interface VerifyEmailPageProps {
  email?: string;
  code?: string;

  onCodeChange?: (value: string) => void;

  onVerify?: () => void;
  onResend?: () => void;
  onBack?: () => void;

  codeError?: string;

  isLoading?: boolean;
  isResending?: boolean;
}

export function VerifyEmailPage({
  email = "",
  code = "",

  onCodeChange,

  onVerify,
  onResend,
  onBack,

  codeError,

  isLoading = false,
  isResending = false,
}: VerifyEmailPageProps) {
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
                ICON
            ================================================= */}

            <div className="text-center">

              <div
                className="
                  mx-auto
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-emerald-50
                  text-emerald-700
                "
              >
                <MailCheck className="h-6 w-6" />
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
                Vérifiez votre adresse e-mail
              </h1>

              {/* =================================================
                  DESCRIPTION
              ================================================= */}

              <p
                className="
                  mx-auto
                  mt-3
                  max-w-sm
                  text-sm
                  leading-6
                  text-slate-500
                "
              >
                Nous avons envoyé un code de
                vérification à
              </p>

              {/* =================================================
                  EMAIL
              ================================================= */}

              <p
                className="
                  mt-1
                  break-all
                  text-sm
                  font-semibold
                  text-slate-900
                "
              >
                {email || "votre adresse e-mail"}
              </p>
            </div>

            {/* =================================================
                VERIFICATION FORM
            ================================================= */}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                onVerify?.();
              }}
              className="mt-8"
            >

              <Input
                label="Code de vérification"
                type="text"
                value={code}
                placeholder="Entrez votre code"
                onChange={(event) =>
                  onCodeChange?.(
                    event.target.value,
                  )
                }
                error={codeError}
                helperText={
                  !codeError
                    ? "Entrez le code reçu dans votre boîte mail."
                    : undefined
                }
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                className="
                  text-center
                  tracking-[0.35em]
                "
              />

              {/* =================================================
                  VERIFY
              ================================================= */}

              <Button
                type="submit"
                disabled={
                  isLoading ||
                  !code.trim()
                }
                className="mt-5 w-full"
              >
                {isLoading
                  ? "Vérification..."
                  : "Vérifier mon adresse"}

                {!isLoading && (
                  <ArrowRight className="h-4 w-4" />
                )}
              </Button>
            </form>

            {/* =================================================
                RESEND
            ================================================= */}

            <div
              className="
                mt-6
                text-center
              "
            >
              <p
                className="
                  text-sm
                  text-slate-500
                "
              >
                Vous n'avez pas reçu le code ?
              </p>

              <button
                type="button"
                onClick={onResend}
                disabled={isResending}
                className="
                  mt-1
                  text-sm
                  font-semibold
                  text-emerald-700
                  transition-colors

                  hover:text-emerald-900
                  hover:underline
                  hover:underline-offset-4

                  disabled:cursor-not-allowed
                  disabled:opacity-50

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-600
                  focus-visible:ring-offset-2
                "
              >
                {isResending
                  ? "Envoi du code..."
                  : "Renvoyer le code"}
              </button>
            </div>

            {/* =================================================
                BACK
            ================================================= */}

            <button
              type="button"
              onClick={onBack}
              className="
                mx-auto
                mt-7
                flex
                items-center
                gap-2
                text-sm
                font-medium
                text-slate-500
                transition-colors

                hover:text-slate-900

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-emerald-600
                focus-visible:ring-offset-2
              "
            >
              <ArrowLeft className="h-4 w-4" />

              Modifier mon adresse e-mail
            </button>

            {/* =================================================
                SECURITY MESSAGE
            ================================================= */}

            <p
              className="
                mx-auto
                mt-7
                max-w-sm
                text-center
                text-[11px]
                leading-5
                text-slate-400
              "
            >
              Si vous ne trouvez pas notre e-mail,
              pensez à vérifier votre dossier
              spam ou courrier indésirable.
            </p>
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}