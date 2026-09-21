/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";
import { authService, type StoredProfile } from "./auth.service";
import type { AuthContextState, AuthUser } from "./auth.types";

export const AuthContext = createContext<AuthContextState | undefined>(undefined);
AuthContext.displayName = "AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const id = authService.session();
    return authService.profiles().find(profile => profile.user.id === id)?.user ?? null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const profile = useCallback(() => authService.profiles().find(item => item.user.id === user?.id), [user]);

  const register = useCallback(async (details: { name: string; firstName: string; email: string; password: string; age?: string; sex?: string; profile?: string }) => {
    setIsLoading(true);
    try {
      const profiles = authService.profiles();
      const email = details.email.trim().toLowerCase();
      if (profiles.some(item => item.user.email === email)) throw new Error("Cette adresse e-mail possède déjà un compte.");
      const salt = crypto.randomUUID();
      const next: StoredProfile = {
        user: { id: crypto.randomUUID(), name: details.firstName.trim(), email, role: "Explorateur", level: 1, progress: 0 },
        salt, passwordHash: await authService.hash(details.password, salt), verified: false,
        step: "verify-email", interests: [], age: details.age, sex: details.sex, profile: details.profile,
      };
      profiles.push(next);
      authService.saveProfiles(profiles);
      authService.saveSession(next.user.id);
      setUser(next.user);
      return next.user;
    } finally { setIsLoading(false); }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const account = authService.profiles().find(item => item.user.email === email.trim().toLowerCase());
      if (!account || account.passwordHash !== await authService.hash(password, account.salt)) throw new Error("Adresse e-mail ou mot de passe incorrect.");
      authService.saveSession(account.user.id);
      setUser(account.user);
      return account.step;
    } finally { setIsLoading(false); }
  }, []);

  const update = useCallback((change: (profile: StoredProfile) => StoredProfile) => {
    if (!user) throw new Error("Aucun utilisateur connecté.");
    const profiles = authService.profiles();
    const index = profiles.findIndex(item => item.user.id === user.id);
    if (index < 0) throw new Error("Compte introuvable.");
    profiles[index] = change(profiles[index]);
    authService.saveProfiles(profiles);
    setUser(profiles[index].user);
  }, [user]);

  const verifyEmail = useCallback((code: string) => {
    if (!/^\d{6}$/.test(code)) throw new Error("Saisissez un code de six chiffres.");
    update(item => ({ ...item, verified: true, step: "first-login" }));
  }, [update]);
  const updatePersonalization = useCallback((interests: string[], province: string) => {
    update(item => ({ ...item, interests, province, step: "account-created" }));
  }, [update]);
  const advanceToPersonalization = useCallback(() => update(item => ({ ...item, step: "personalization" })), [update]);
  const complete = useCallback(() => update(item => ({ ...item, step: "done" })), [update]);
  const signOut = useCallback(() => { authService.saveSession(null); setUser(null); }, []);
  const signInDemo = useCallback(() => {}, []);
  const value = useMemo<AuthContextState>(() => ({
    user, status: user ? "authenticated" : "visitor", isAuthenticated: !!user,
    isLoading, signInDemo, signOut, register, login, verifyEmail,
    updatePersonalization, advanceToPersonalization, complete, step: profile()?.step ?? null,
    interests: profile()?.interests ?? [], province: profile()?.province ?? "",
  }), [user, isLoading, signInDemo, signOut, register, login, verifyEmail, updatePersonalization, advanceToPersonalization, complete, profile]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
