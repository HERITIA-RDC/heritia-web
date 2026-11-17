import {
  ArrowLeft,
  ArrowRight,
  MailCheck,
} from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/shared/components/ui/Button/Button";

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
  /* =========================================================
     OTP CONFIGURATION
  ========================================================= */

  const OTP_LENGTH = 6;

  const inputRefs = useRef<
    Array<HTMLInputElement | null>
  >([]);

  /*
   * Keep exactly six positions.
   * This makes the visual state predictable even when
   * the parent provides an incomplete code.
   */
  const digits = Array.from(
    { length: OTP_LENGTH },
    (_, index) => code[index] ?? "",
  );

  /* =========================================================
     AUTO FOCUS
  ========================================================= */

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  /* =========================================================
     CODE HELPERS
  ========================================================= */

  function updateCode(
    index: number,
    value: string,
  ) {
    /*
     * Only numbers are accepted.
     */
    const numericValue = value.replace(/\D/g, "");

    if (!numericValue) {
      return;
    }

    /*
     * When a user pastes or enters multiple digits,
     * distribute them across the remaining fields.
     */
    const nextDigits = [...digits];

    numericValue
      .slice(0, OTP_LENGTH - index)
      .split("")
      .forEach((digit, offset) => {
        nextDigits[index + offset] = digit;
      });

    const nextCode = nextDigits.join("");

    onCodeChange?.(nextCode);

    /*
     * Move focus to the next available field.
     */
    const nextIndex = Math.min(
      index + numericValue.length,
      OTP_LENGTH - 1,
    );

    inputRefs.current[nextIndex]?.focus();
  }

  function handleKeyDown(
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) {
    /*
     * Backspace:
     * - clear current digit if it exists
     * - otherwise go to previous field
     */
    if (event.key === "Backspace") {
      if (digits[index]) {
        const nextDigits = [...digits];

        nextDigits[index] = "";

        onCodeChange?.(nextDigits.join(""));

        return;
      }

      if (index > 0) {
        inputRefs.current[index - 1]?.focus();

        const nextDigits = [...digits];

        nextDigits[index - 1] = "";

        onCodeChange?.(nextDigits.join(""));
      }

      return;
    }

    /*
     * Allow navigation with arrow keys.
     */
    if (
      event.key === "ArrowLeft" &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }

    if (
      event.key === "ArrowRight" &&
      index < OTP_LENGTH - 1
    ) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handlePaste(
    event: React.ClipboardEvent<HTMLInputElement>,
  ) {
    event.preventDefault();

    const pastedCode = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pastedCode) {
      return;
    }

    onCodeChange?.(pastedCode);

    const focusIndex = Math.min(
      pastedCode.length,
      OTP_LENGTH - 1,
    );

    inputRefs.current[focusIndex]?.focus();
  }

  /* =========================================================
     VISUAL STATE
  ========================================================= */

  /*
   * A valid complete code is displayed in success state.
   *
   * If codeError exists, the six fields switch to the
   * failed state.
   */
  const isComplete =
    code.length === OTP_LENGTH;

  const otpState = codeError
    ? "failed"
    : isComplete
      ? "success"
      : "default";

  /* =========================================================
     SUBMIT
  ========================================================= */

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!isComplete) {
      return;
    }

    onVerify?.();
  }

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <AuthHeader step={2} totalSteps={3} />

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
          {/* ===================================================
              RESPONSIVE CARD

              Mobile:
              no visible card so the page stays clean.

              Tablet / Laptop:
              bordered card creates a contained
              authentication experience.
          ==================================================== */}

          <div
            className="
              w-full
              max-w-md

              sm:rounded-3xl
              sm:border
              sm:border-slate-200
              sm:bg-white
              sm:p-8
              sm:shadow-sm

              lg:p-10
            "
          >

            {/* =================================================
                INTRO
            ================================================= */}

            <div className="text-center">

              {/* =================================================
                  ICON
              ================================================= */}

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
                  p-3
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
                En mode démonstration, saisissez un code de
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
              onSubmit={handleSubmit}
              className="mt-8"
            >

              {/* =================================================
                  OTP LABEL
              ================================================= */}

              <div className="text-center">
                <p
                  className="
                    text-sm
                    font-medium
                    text-slate-900
                  "
                >
                  Code de vérification
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-slate-400
                  "
                >
                  Entrez six chiffres
                </p>
              </div>

              {/* =================================================
                  OTP INPUTS
              ================================================= */}

              <div
                className="
                  mt-5
                  flex
                  items-center
                  justify-center
                  gap-1

                  sm:gap-3
                "
              >
                {digits.map((digit, index) => {

                  const stateClasses =
                    otpState === "success"
                      ? `
                        border-emerald-400
                        bg-emerald-50
                        text-emerald-800
                        focus:border-emerald-500
                        focus:ring-emerald-500/20
                      `
                      : otpState === "failed"
                        ? `
                          border-red-300
                          bg-red-50
                          text-red-700
                          focus:border-red-500
                          focus:ring-red-500/20
                        `
                        : `
                          border-slate-200
                          bg-white
                          text-slate-950
                          focus:border-emerald-500
                          focus:ring-emerald-500/20
                        `;

                  return (
                    <input
                      key={index}
                      ref={(element) => {
                        inputRefs.current[index] =
                          element;
                      }}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      autoComplete={
                        index === 0
                          ? "one-time-code"
                          : "off"
                      }
                      aria-label={`Chiffre ${index + 1}`}
                      onChange={(event) =>
                        updateCode(
                          index,
                          event.target.value,
                        )
                      }
                      onKeyDown={(event) =>
                        handleKeyDown(
                          index,
                          event,
                        )
                      }
                      onPaste={handlePaste}
                      className={`
                        h-12
                        w-12
                        rounded-xl
                        border
                        text-center
                        text-lg
                        font-semibold
                        outline-none
                        transition-all
                        duration-200

                        focus:ring-4

                        sm:h-12
                        sm:w-12
                        sm:rounded-xl

                        ${stateClasses}
                      `}
                    />
                  );
                })}
              </div>

              {/* =================================================
                  CODE STATUS
              ================================================= */}

              {otpState === "success" && (
                <p
                  className="
                    mt-3
                    text-center
                    text-xs
                    font-medium
                    text-emerald-600
                  "
                >
                  Code saisi correctement.
                </p>
              )}

              {otpState === "failed" && (
                <p
                  className="
                    mt-3
                    text-center
                    text-xs
                    font-medium
                    text-red-600
                  "
                >
                  {codeError ||
                    "Le code de vérification est incorrect."}
                </p>
              )}

              {/* =================================================
                  VERIFY
              ================================================= */}

              <Button
                type="submit"
                disabled={
                  isLoading ||
                  !isComplete
                }
                className="mt-6 w-full"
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
