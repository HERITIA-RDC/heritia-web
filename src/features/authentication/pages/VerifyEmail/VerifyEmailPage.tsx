import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  MailCheck,
  RotateCw,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { useAuth } from "@/shared/auth";

import { AuthHeader } from "../../components/AuthHeader";
import { AuthLayout } from "../../components/AuthLayout";

const otpLength = 6;
const otpPattern = /^\d{6}$/;

export function VerifyEmailPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const challenge = auth.registrationChallenge;
  const expiresIn = secondsUntil(challenge?.expiresAt, now);
  const resendIn = secondsUntil(challenge?.resendAvailableAt, now);

  useEffect(() => {
    inputRefs.current[0]?.focus();
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (!challenge) {
    return <Navigate to="/auth/register" replace />;
  }

  const positions = Array.from(
    { length: otpLength },
    (_, index) => code[index] ?? "",
  );
  const complete = otpPattern.test(code);

  function replaceCode(nextCode: string) {
    setCode(
      nextCode
        .toUpperCase()
        .replace(/\D/g, "")
        .slice(0, otpLength),
    );
    setError("");
  }

  function updatePosition(index: number, value: string) {
    const normalized = value.replace(/\D/g, "");

    if (!normalized) {
      return;
    }

    const next = [...positions];
    normalized
      .slice(0, otpLength - index)
      .split("")
      .forEach((character, offset) => {
        next[index + offset] = character;
      });
    replaceCode(next.join(""));
    inputRefs.current[
      Math.min(index + normalized.length, otpLength - 1)
    ]?.focus();
  }

  function handleKeyDown(
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Backspace") {
      event.preventDefault();
      const next = [...positions];
      const target = next[index] ? index : Math.max(0, index - 1);
      next[target] = "";
      replaceCode(next.join(""));
      inputRefs.current[target]?.focus();
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .toUpperCase()
      .replace(/\D/g, "")
      .slice(0, otpLength);
    replaceCode(pasted);
    inputRefs.current[Math.min(pasted.length, otpLength - 1)]?.focus();
  }

  async function verify(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!complete || expiresIn === 0) {
      setError(
        expiresIn === 0
          ? "Ce code a expiré. Demandez un nouveau code."
          : "Le code doit contenir 6 chiffres.",
      );
      return;
    }

    try {
      await auth.verifyEmail(code);
      navigate("/profile", { replace: true });
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Vérification impossible.",
      );
    }
  }

  async function resend() {
    if (resendIn > 0 || isResending) {
      return;
    }

    setIsResending(true);
    setError("");

    try {
      await auth.resendEmailVerification();
      setCode("");
      setNow(Date.now());
      inputRefs.current[0]?.focus();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Renvoi du code impossible.",
      );
    } finally {
      setIsResending(false);
    }
  }

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">
        <AuthHeader step={2} totalSteps={2} />
        <main className="flex flex-1 items-center justify-center px-5 pb-10 pt-2 sm:px-8 lg:px-10">
          <div className="w-full max-w-md text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
              <MailCheck aria-hidden="true" className="h-6 w-6" />
            </div>
            <h1 className="mt-5 text-2xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
              Vérifiez votre adresse e-mail
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Nous avons envoyé un code de vérification à votre adresse e-mail.
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {challenge.maskedEmail}
            </p>

            <form onSubmit={verify} className="mt-8">
              <div className="flex justify-center gap-1.5 sm:gap-3">
                {positions.map((character, index) => (
                  <input
                    key={index}
                    ref={(element) => {
                      inputRefs.current[index] = element;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoCapitalize="characters"
                    autoCorrect="off"
                    spellCheck={false}
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    value={character}
                    placeholder="·"
                    aria-label={`Caractère ${index + 1}`}
                    aria-invalid={Boolean(error)}
                    onChange={(event) =>
                      updatePosition(index, event.target.value)
                    }
                    onKeyDown={(event) => handleKeyDown(index, event)}
                    onPaste={handlePaste}
                    className={`h-12 min-w-0 flex-1 rounded-xl border text-center text-lg font-bold uppercase outline-none transition focus:ring-4 sm:h-13 sm:w-12 sm:flex-none ${
                      error
                        ? "border-red-300 bg-red-50 text-red-700 focus:border-red-500 focus:ring-red-100"
                        : complete
                          ? "border-emerald-400 bg-emerald-50 text-emerald-800 focus:border-emerald-500 focus:ring-emerald-100"
                          : "border-slate-200 bg-white text-[var(--heritia-blue)] focus:border-emerald-500 focus:ring-emerald-100"
                    }`}
                  />
                ))}
              </div>

              <p className="mt-4 text-xs text-slate-500">
                6 chiffres.
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
                  Validité : {formatDuration(expiresIn)}
                </span>
                <span className="text-slate-500">
                  5 tentatives maximum par code
                </span>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 text-sm font-medium text-red-600"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={!complete || auth.isLoading || expiresIn === 0}
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 text-sm font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {auth.isLoading
                  ? "Vérification..."
                  : "Vérifier et créer mon compte"}
                {!auth.isLoading && (
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
            </form>

            <div className="mt-6 border-t border-slate-100 pt-6">
              <p className="text-sm text-slate-500">
                Vous n'avez pas reçu le code ?
              </p>
              <button
                type="button"
                onClick={resend}
                disabled={resendIn > 0 || isResending}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
              >
                <RotateCw
                  aria-hidden="true"
                  className={`h-4 w-4 ${isResending ? "animate-spin" : ""}`}
                />
                {isResending
                  ? "Envoi en cours..."
                  : resendIn > 0
                    ? `Renvoyer dans ${formatDuration(resendIn)}`
                    : "Renvoyer le code"}
              </button>
            </div>

            <Link
              to="/auth/register"
              className="mx-auto mt-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Corriger mon adresse e-mail
            </Link>
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

function secondsUntil(isoDate: string | undefined, now: number): number {
  if (!isoDate) return 0;
  return Math.max(0, Math.ceil((new Date(isoDate).getTime() - now) / 1000));
}
