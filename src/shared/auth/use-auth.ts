import { useContext } from "react";

import { AuthContext } from "./auth.context";
import type { AuthContextState } from "./auth.types";
/**
 * Hook officiel du système d'authentification
 * HERITIA.
 *
 * Permet aux composants d'accéder à l'utilisateur
 * et à son état d'authentification.
 */
export function useAuth(): AuthContextState {
  const context =
    useContext(AuthContext);

  if (context === undefined) {
    throw new Error(
      "useAuth must be used within an AuthProvider.",
    );
  }

  return context;
}