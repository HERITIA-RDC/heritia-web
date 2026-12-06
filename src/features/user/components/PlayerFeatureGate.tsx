import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/shared/auth";
import { PageHeading, Panel } from "./UserParts";

export function PlayerFeatureGate({ children }: { children: ReactNode }) {
  const { playerOverview, playerOverviewStatus, playerOverviewError, refreshPlayerOverview } = useAuth();

  if (playerOverviewStatus === "loading" && !playerOverview) {
    return <Panel><p role="status" className="text-sm text-[var(--heritia-blue-soft)]">Chargement du statut joueur…</p></Panel>;
  }

  if (playerOverviewStatus === "error" && !playerOverview) {
    return <div className="space-y-5"><PageHeading eyebrow="Compte joueur" title="Statut indisponible" description="Nous ne pouvons pas vérifier actuellement les fonctionnalités de votre compte." /><Panel><p role="alert" className="text-sm text-red-700">{playerOverviewError}</p><button type="button" onClick={() => void refreshPlayerOverview()} className="mt-4 min-h-11 rounded-xl border border-[var(--heritia-blue-line)] px-4 text-sm font-semibold">Réessayer</button></Panel></div>;
  }

  if (playerOverview?.playerMode !== "PLAYER") {
    return <div className="space-y-5"><PageHeading eyebrow="Mode joueur" title="Votre espace d’explorateur" description="Cette section fait partie du parcours joueur HERITIA." /><Panel><p className="text-sm leading-6 text-[var(--heritia-blue-soft)]">Vous pouvez activer le mode joueur depuis votre vue générale. Votre compte reste indépendant et votre affiliation ne change pas.</p><Link to="/profile" className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-[var(--heritia-green)] px-4 text-sm font-semibold text-white">Voir l’activation du mode joueur</Link></Panel></div>;
  }

  return <>{children}</>;
}
