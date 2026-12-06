import { ArrowRight, LogIn, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "@/shared/auth";

import { AuthHeader } from "../../components/AuthHeader";
import { AuthLayout } from "../../components/AuthLayout";
import { PasswordInput } from "../../components/PasswordInput";

export function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (auth.isLoading) {
      return;
    }

    setError("");

    try {
      await auth.login(email.trim().toLowerCase(), password);
      const requested = (location.state as { from?: unknown } | null)?.from;
      const destination =
        typeof requested === "string" &&
        requested.startsWith("/") &&
        !requested.startsWith("//")
          ? requested
          : "/profile";
      navigate(destination, { replace: true });
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Connexion impossible.",
      );
    }
  }

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">
        <AuthHeader />
        <main className="flex flex-1 items-center justify-center px-5 pb-10 pt-2 sm:px-8 lg:px-10">
          <div className="w-full max-w-md">
            <div className="text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                <LogIn aria-hidden="true" className="h-5 w-5" />
              </div>
              <h1 className="mt-5 text-2xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-3xl">
                Bon retour sur HERITIA
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Connectez-vous à votre espace joueur personnel.
              </p>
            </div>

            <form onSubmit={submit} className="mt-7 space-y-5">
              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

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
                    className="min-h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </span>
              </label>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-slate-800">
                    Mot de passe
                  </span>
                  <Link
                    to="/auth/forgot-password"
                    className="text-xs font-semibold text-emerald-800 hover:underline"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>
                <PasswordInput
                  id="login-password"
                  label=""
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={auth.isLoading}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {auth.isLoading ? "Connexion en cours..." : "Se connecter"}
                {!auth.isLoading && (
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              Nouveau sur HERITIA ?{" "}
              <Link
                to="/auth/register"
                className="font-semibold text-emerald-800 hover:underline"
              >
                Créer un compte joueur
              </Link>
            </p>

            {import.meta.env.VITE_HERITIA_ADMIN_URL && (
              <p className="mt-4 text-center text-xs text-slate-500">
                Institution, professionnel ou administrateur ?{" "}
                <a
                  href={import.meta.env.VITE_HERITIA_ADMIN_URL}
                  className="font-semibold text-slate-700 hover:underline"
                >
                  Accéder à HERITIA Admin
                </a>
              </p>
            )}
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}
