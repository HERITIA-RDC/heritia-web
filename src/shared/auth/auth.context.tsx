/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type {
  AuthContextState,
  AuthUser,
} from "./auth.types";

export const AuthContext =
  createContext<AuthContextState | undefined>(
    undefined,
  );

AuthContext.displayName = "AuthContext";

/**
 * Utilisateur de démonstration.
 *
 * Cette donnée sera remplacée plus tard par
 * l'utilisateur réel provenant du système
 * d'authentification HERITIA.
 */
const demoUser: AuthUser = {
  id: "demo-user",

  name: "Hubert",

  email: "hubert@example.com",

  role: "Explorateur",

  level: 12,

  progress: 68,
};

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  /*
   * Pour le moment, HERITIA démarre comme
   * visiteur non connecté.
   *
   * Plus tard, cette valeur sera déterminée
   * par le système d'authentification réel.
   */
  const [user, setUser] =
    useState<AuthUser | null>(null);

  /*
   * Permettra plus tard de gérer :
   *
   * - vérification de session
   * - récupération de l'utilisateur
   * - refresh token
   * - restauration de session
   */
  const [isLoading, setIsLoading] =
    useState(false);

  /**
   * Connexion temporaire pour tester
   * l'interface utilisateur.
   *
   * Cette fonction sera remplacée par
   * la vraie authentification.
   */
  const signInDemo = useCallback(() => {
    setIsLoading(true);

    /*
     * Petit délai simulant une requête
     * d'authentification.
     */
    window.setTimeout(() => {
      setUser(demoUser);
      setIsLoading(false);
    }, 300);
  }, []);

  /**
   * Déconnexion.
   */
  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  const isAuthenticated =
    user !== null;

  const status = isAuthenticated
    ? "authenticated"
    : "visitor";

  const value = useMemo<AuthContextState>(
    () => ({
      user,

      status,

      isAuthenticated,

      isLoading,

      signInDemo,

      signOut,
    }),
    [
      user,
      status,
      isAuthenticated,
      isLoading,
      signInDemo,
      signOut,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}