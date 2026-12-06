import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Mail,
  RotateCw,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "@/shared/auth";
import { playerApi } from "@/shared/auth/player-api";

import { AuthHeader } from "../../components/AuthHeader";
import { AuthLayout } from "../../components/AuthLayout";
import { PasswordInput } from "../../components/PasswordInput";
import {
  calculatePasswordStrength,
  PasswordStrength,
} from "../../components/PasswordStrength";

type Phase = "email" | "otp" | "password" | "success";

export function ForgotPasswordPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>(
    playerApi.getPasswordResetGrant() ? "password" : auth.passwordResetChallenge ? "otp" : "email",
  );
  const [email, setEmail] = useState(auth.passwordResetChallenge?.email ?? "");
  const [code, setCode] = useState("");
  const [resetGrant, setResetGrant] = useState(playerApi.getPasswordResetGrant() ?? "");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const challenge = auth.passwordResetChallenge;
  const resendIn = secondsUntil(challenge?.resendAvailableAt, now);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  async function requestReset(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setError("");

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Indiquez une adresse e-mail valide.");
      return;
    }

    setIsLoading(true);

    try {
      await auth.requestPasswordReset(email.trim().toLowerCase());
      setCode("");
      setNow(Date.now());
      setPhase("otp");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Demande impossible.");
    } finally {
      setIsLoading(false);
    }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!/^\d{6}$/.test(code)) {
      setError(
        "Le code doit contenir 6 chiffres.",
      );
      return;
    }

    setIsLoading(true);

    try {
      const grant = await auth.verifyPasswordReset(code);
      setResetGrant(grant);
      setPhase("password");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Code de vérification invalide.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const strength = calculatePasswordStrength(password);

    if (!strength.isValid) {
      setError("Le nouveau mot de passe ne respecte pas toutes les règles.");
      return;
    }

    if (password !== confirmation) {
      setError("Les deux mots de passe ne correspondent pas.");
      return;
    }

    if (!resetGrant) {
      setError("La vérification a expiré. Recommencez la demande.");
      setPhase("email");
      return;
    }

    setIsLoading(true);

    try {
      await auth.resetPassword(resetGrant, password, confirmation);
      setPhase("success");
    } catch (cause) {
      if ((cause as { code?: string } | null)?.code === "RESET_GRANT_INVALID") {
        playerApi.clearPasswordResetGrant();
        setResetGrant("");
        setPassword("");
        setConfirmation("");
        setPhase("email");
      }
      setError(
        cause instanceof Error
          ? cause.message
          : "Réinitialisation du mot de passe impossible.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">
        <AuthHeader />
        <main className="flex flex-1 items-center justify-center px-5 pb-10 pt-2 sm:px-8 lg:px-10">
          <div className="w-full max-w-md">
            <div className="text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                {phase === "success" ? (
                  <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
                ) : (
                  <KeyRound aria-hidden="true" className="h-6 w-6" />
                )}
              </div>
              <h1 className="mt-5 text-2xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
                {titleFor(phase)}
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {descriptionFor(phase, challenge?.maskedEmail)}
              </p>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {phase === "email" && (
              <form onSubmit={requestReset} className="mt-7">
                <label className="block text-sm font-medium text-slate-800">
                  Adresse e-mail
                  <span className="relative mt-1.5 block">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      required
                      className="min-h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                    />
                  </span>
                </label>
                <PrimaryButton loading={isLoading} label="Recevoir mon code" />
              </form>
            )}

            {phase === "otp" && challenge && (
              <form onSubmit={verifyCode} className="mt-7">
                <OtpInput
                  value={code}
                  onChange={setCode}
                  error={Boolean(error)}
                />
                <p className="mt-4 text-center text-xs text-slate-500">
                  5 tentatives maximum par code
                </p>
                <PrimaryButton
                  loading={isLoading}
                  label="Vérifier mon identité"
                />
                <button
                  type="button"
                  disabled={resendIn > 0 || isLoading || !email}
                  onClick={() => void requestReset()}
                  className="mx-auto mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
                >
                  <RotateCw aria-hidden="true" className="h-4 w-4" />
                  {resendIn > 0
                    ? `Renvoyer dans ${formatDuration(resendIn)}`
                    : "Renvoyer le code"}
                </button>
              </form>
            )}

            {phase === "password" && (
              <form onSubmit={changePassword} className="mt-7 space-y-5">
                <div>
                  <PasswordInput
                    id="new-password"
                    label="Nouveau mot de passe"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                  />
                  <PasswordStrength value={password} />
                </div>
                <PasswordInput
                  id="new-password-confirmation"
                  label="Confirmer le nouveau mot de passe"
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  autoComplete="new-password"
                />
                <PrimaryButton
                  loading={isLoading}
                  label="Créer le nouveau mot de passe"
                />
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    playerApi.clearPasswordResetGrant();
                    setResetGrant("");
                    setPassword("");
                    setConfirmation("");
                    setError("");
                    setPhase("email");
                  }}
                  className="mx-auto block text-sm font-semibold text-emerald-800 hover:underline disabled:opacity-60"
                >
                  Demander un nouveau code
                </button>
              </form>
            )}

            {phase === "success" && (
              <button
                type="button"
                onClick={() => navigate("/auth/login", { replace: true })}
                className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 text-sm font-semibold text-white hover:bg-emerald-900"
              >
                Se connecter
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            )}

            {phase !== "success" && (
              <Link
                to="/auth/login"
                className="mx-auto mt-7 flex w-fit items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                Retour à la connexion
              </Link>
            )}
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}

function OtpInput({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const positions = Array.from({ length: 6 }, (_, index) => value[index] ?? "");

  function normalize(next: string) {
    onChange(
      next
        .toUpperCase()
        .replace(/\D/g, "")
        .slice(0, 6),
    );
  }

  function update(index: number, input: string) {
    const characters = input.replace(/\D/g, "");
    if (!characters) return;
    const next = [...positions];
    characters
      .slice(0, 6 - index)
      .split("")
      .forEach((character, offset) => {
        next[index + offset] = character;
      });
    normalize(next.join(""));
    refs.current[Math.min(index + characters.length, 5)]?.focus();
  }

  return (
    <div className="flex justify-center gap-1.5 sm:gap-3">
      {positions.map((character, index) => (
        <input
          key={index}
          ref={(element) => {
            refs.current[index] = element;
          }}
          value={character}
          maxLength={1}
          inputMode="numeric"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          aria-label={`Caractère ${index + 1}`}
          aria-invalid={error}
          onChange={(event) => update(index, event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Backspace") return;
            event.preventDefault();
            const next = [...positions];
            const target = next[index] ? index : Math.max(0, index - 1);
            next[target] = "";
            normalize(next.join(""));
            refs.current[target]?.focus();
          }}
          onPaste={(event) => {
            event.preventDefault();
            normalize(event.clipboardData.getData("text"));
          }}
          className={`h-12 min-w-0 flex-1 rounded-xl border text-center text-lg font-bold uppercase outline-none focus:ring-4 sm:w-12 sm:flex-none ${
            error
              ? "border-red-300 bg-red-50 focus:ring-red-100"
              : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
          }`}
        />
      ))}
    </div>
  );
}

function PrimaryButton({
  loading,
  label,
}: {
  loading: boolean;
  label: string;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 text-sm font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Traitement en cours..." : label}
      {!loading && <ArrowRight aria-hidden="true" className="h-4 w-4" />}
    </button>
  );
}

function titleFor(phase: Phase): string {
  return {
    email: "Mot de passe oublié",
    otp: "Vérifiez votre identité",
    password: "Créez un nouveau mot de passe",
    success: "Mot de passe modifié",
  }[phase];
}

function descriptionFor(phase: Phase, maskedEmail?: string): string {
  return {
    email:
      "Saisissez votre adresse e-mail. Si un compte existe, nous vous enverrons un code de vérification.",
    otp: `Saisissez le code de 6 chiffres envoyé à ${maskedEmail ?? "votre adresse e-mail"}.`,
    password:
      "Votre identité est vérifiée. Choisissez maintenant un mot de passe robuste.",
    success:
      "Votre nouveau mot de passe est actif et toutes les anciennes sessions ont été révoquées.",
  }[phase];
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
