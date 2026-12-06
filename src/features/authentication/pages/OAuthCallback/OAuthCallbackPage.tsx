import { AlertTriangle, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { useAuth } from "@/shared/auth";

import { AuthHeader } from "../../components/AuthHeader";
import { AuthLayout } from "../../components/AuthLayout";

export function OAuthCallbackPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [searchParameters] = useSearchParams();
  const started = useRef(false);
  const flowId = searchParameters.get("flow");
  const providerError = searchParameters.get("error");
  const initialError = providerError
    ? providerError === "access_denied"
      ? "La connexion a été annulée."
      : "Le fournisseur d'identité a refusé la connexion."
    : !flowId
      ? "La réponse du fournisseur d'identité est incomplète."
      : "";
  const [error, setError] = useState(initialError);

  useEffect(() => {
    if (started.current) {
      return;
    }

    started.current = true;
    if (providerError || !flowId) {
      return;
    }

    auth
      .completeOAuth(flowId)
      .then((result) => {
        if (result.status === "profile_required") {
          navigate(
            `/auth/register?oauthFlow=${encodeURIComponent(result.continuationId)}`,
            { replace: true },
          );
          return;
        }

        navigate("/profile", { replace: true });
      })
      .catch((cause: unknown) => {
        setError(
          cause instanceof Error
            ? cause.message
            : "La connexion avec le fournisseur a échoué.",
        );
      });
  }, [auth, flowId, navigate, providerError]);

  return (
    <AuthLayout>
      <div className="flex min-h-full flex-col">
        <AuthHeader />
        <main className="flex flex-1 items-center justify-center px-5 pb-10 pt-2 text-center sm:px-8 lg:px-10">
          <div className="w-full max-w-md">
            {error ? (
              <>
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-red-50 text-red-700">
                  <AlertTriangle aria-hidden="true" className="h-6 w-6" />
                </div>
                <h1 className="mt-5 text-2xl font-bold text-[var(--heritia-blue)]">
                  Connexion interrompue
                </h1>
                <p
                  role="alert"
                  className="mt-3 text-sm leading-6 text-slate-600"
                >
                  {error}
                </p>
                <Link
                  to="/auth/login"
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-800 px-5 text-sm font-semibold text-white hover:bg-emerald-900"
                >
                  Retour à la connexion
                </Link>
              </>
            ) : (
              <>
                <LoaderCircle
                  aria-hidden="true"
                  className="mx-auto h-10 w-10 animate-spin text-emerald-700"
                />
                <h1 className="mt-5 text-xl font-bold text-[var(--heritia-blue)]">
                  Vérification de votre identité
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  HERITIA termine la connexion sécurisée et vérifie si votre
                  profil doit encore être complété.
                </p>
              </>
            )}
          </div>
        </main>
      </div>
    </AuthLayout>
  );
}
