import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AuthContextValue, AuthUser, ForgotPasswordData, LoginCredentials, PersonalizationData, RegisterData, ResetPasswordData, VerifyEmailData } from "../types";

export interface AuthAdapter {
  login?: (credentials: LoginCredentials) => Promise<Awaited<ReturnType<AuthContextValue["login"]>>>;
  register?: (data: RegisterData) => Promise<Awaited<ReturnType<AuthContextValue["register"]>>>;
  logout?: () => Promise<void>;
  verifyEmail?: (data: VerifyEmailData) => Promise<Awaited<ReturnType<AuthContextValue["verifyEmail"]>>>;
  forgotPassword?: (data: ForgotPasswordData) => Promise<void>;
  resetPassword?: (data: ResetPasswordData) => Promise<void>;
  updatePersonalization?: (data: PersonalizationData) => Promise<Awaited<ReturnType<AuthContextValue["updatePersonalization"]>>>;
}

interface StoredAccount extends AuthUser {
  password: string;
  preferences?: PersonalizationData;
}

interface AuthProviderProps { children: ReactNode; adapter?: AuthAdapter; storageKey?: string; }
const Context = createContext<AuthContextValue | null>(null);

function readAccounts(key: string): StoredAccount[] {
  try { const raw = localStorage.getItem(key); return raw ? (JSON.parse(raw) as StoredAccount[]) : []; } catch { return []; }
}
function writeAccounts(key: string, accounts: StoredAccount[]) { localStorage.setItem(key, JSON.stringify(accounts)); }
function safeUser(account: StoredAccount): AuthUser { const { password: _password, ...user } = account; return user; }

export function AuthProvider({ children, adapter, storageKey = "heritia-auth-accounts" }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthContextValue["status"]>("loading");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("heritia-auth-user");
      setUser(saved ? (JSON.parse(saved) as AuthUser) : null);
    } catch { setUser(null); }
    setStatus("unauthenticated");
  }, []);

  const persistUser = useCallback((next: AuthUser | null) => {
    setUser(next);
    try { if (next) sessionStorage.setItem("heritia-auth-user", JSON.stringify(next)); else sessionStorage.removeItem("heritia-auth-user"); } catch { /* storage may be unavailable */ }
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    if (adapter?.login) { const result = await adapter.login(credentials); if (result.success && result.user) persistUser(result.user); return result; }
    const email = credentials.email.trim().toLowerCase();
    const account = readAccounts(storageKey).find((item) => item.email.toLowerCase() === email);
    if (!account || account.password !== credentials.password) return { success: false, error: "Adresse e-mail ou mot de passe incorrect." };
    const next = safeUser(account); persistUser(next);
    return { success: true, user: next, requiresEmailVerification: !next.emailVerified };
  }, [adapter, persistUser, storageKey]);

  const register = useCallback(async (data: RegisterData) => {
    if (adapter?.register) { const result = await adapter.register(data); if (result.success && result.user) persistUser(result.user); return result; }
    const email = data.email.trim().toLowerCase();
    if (!email || !data.password || data.password !== data.confirmPassword || !data.acceptTerms) return { success: false, error: "Les informations fournies sont invalides." };
    const accounts = readAccounts(storageKey);
    if (accounts.some((item) => item.email.toLowerCase() === email)) return { success: false, error: "Un compte existe déjà avec cette adresse e-mail." };
    const now = new Date().toISOString();
    const account: StoredAccount = { id: typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`, email, firstName: data.firstName.trim(), lastName: data.lastName?.trim(), displayName: [data.firstName.trim(), data.lastName?.trim()].filter(Boolean).join(" "), emailVerified: false, createdAt: now, updatedAt: now, password: data.password };
    accounts.push(account); writeAccounts(storageKey, accounts); const next = safeUser(account); persistUser(next);
    return { success: true, user: next, requiresEmailVerification: true };
  }, [adapter, persistUser, storageKey]);

  const logout = useCallback(async () => { if (adapter?.logout) await adapter.logout(); persistUser(null); }, [adapter, persistUser]);

  const verifyEmail = useCallback(async (data: VerifyEmailData) => {
    if (adapter?.verifyEmail) { const result = await adapter.verifyEmail(data); if (result.success && result.emailVerified && user) persistUser({ ...user, emailVerified: true }); return result; }
    const valid = /^\d{6}$/.test(data.code);
    if (!valid) return { success: false, emailVerified: false, error: "Le code doit contenir 6 chiffres." };
    const accounts = readAccounts(storageKey); const index = accounts.findIndex((item) => item.email.toLowerCase() === data.email.trim().toLowerCase());
    if (index < 0) return { success: false, emailVerified: false, error: "Compte introuvable." };
    accounts[index] = { ...accounts[index], emailVerified: true, updatedAt: new Date().toISOString() }; writeAccounts(storageKey, accounts); persistUser(safeUser(accounts[index]));
    return { success: true, emailVerified: true };
  }, [adapter, persistUser, storageKey, user]);

  const forgotPassword = useCallback(async (data: ForgotPasswordData) => { if (adapter?.forgotPassword) return adapter.forgotPassword(data); const rawToken = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`; const token = `${data.email.trim().toLowerCase()}:${rawToken}`; sessionStorage.setItem(`heritia-reset-${data.email.trim().toLowerCase()}`, token); }, [adapter]);

  const resetPassword = useCallback(async (data: ResetPasswordData) => { if (adapter?.resetPassword) return adapter.resetPassword(data); if (data.password !== data.confirmPassword || data.password.length < 8) throw new Error("Le nouveau mot de passe est invalide."); const [tokenEmail, rawToken] = data.token.split(":"); const savedToken = tokenEmail ? sessionStorage.getItem(`heritia-reset-${tokenEmail}`) : null; if (!savedToken || savedToken !== data.token || !rawToken) throw new Error("Jeton de réinitialisation invalide."); const accounts = readAccounts(storageKey); const index = accounts.findIndex((item) => item.email.toLowerCase() === tokenEmail.toLowerCase()); if (index < 0) throw new Error("Jeton de réinitialisation invalide."); accounts[index].password = data.password; accounts[index].updatedAt = new Date().toISOString(); writeAccounts(storageKey, accounts); }, [adapter, storageKey]);

  const updatePersonalization = useCallback(async (data: PersonalizationData) => {
    if (adapter?.updatePersonalization) return adapter.updatePersonalization(data);
    if (!user) return { success: false, error: "Aucun utilisateur connecté." };
    const accounts = readAccounts(storageKey); const index = accounts.findIndex((item) => item.id === user.id);
    if (index < 0) return { success: false, error: "Compte introuvable." };
    accounts[index] = { ...accounts[index], preferences: data, updatedAt: new Date().toISOString() }; writeAccounts(storageKey, accounts);
    return { success: true, preferences: data };
  }, [adapter, storageKey, user]);

  const value = useMemo<AuthContextValue>(() => ({ user, status, isAuthenticated: Boolean(user), login, register, logout, verifyEmail, forgotPassword, resetPassword, updatePersonalization }), [user, status, login, register, logout, verifyEmail, forgotPassword, resetPassword, updatePersonalization]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(Context);
  if (!context) throw new Error("useAuth doit être utilisé à l'intérieur de <AuthProvider>. ");
  return context;
}

export default useAuth;
