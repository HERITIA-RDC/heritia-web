/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { authService, type StoredProfile } from "./auth.service";
import { avatarService } from "./avatar.service";
import type { AuthContextState, AuthUser } from "./auth.types";
import { PROFILE_REQUIREMENTS, normalizeProfileType } from "@/shared/profile/profile.config";
import { profileService } from "@/shared/profile/profile.service";
import { getPublicProfile } from "@/shared/profile/profile.utils";
import type {
  ProfileDetails,
  UserProfileType,
} from "@/shared/profile/profile.types";

export const AuthContext = createContext<AuthContextState | undefined>(undefined);
AuthContext.displayName = "AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const id = authService.session();
    return authService.profiles().find(profile => profile.user.id === id)?.user ?? null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const avatarUrl = useRef<string | null>(null);
  useEffect(() => {
    if (!user?.id) return;
    let active = true;
    avatarService.get(user.id).then(blob => {
      if (!active || !blob) return;
      const nextUrl = URL.createObjectURL(blob);
      if (avatarUrl.current) URL.revokeObjectURL(avatarUrl.current);
      avatarUrl.current = nextUrl;
      setUser(current => current?.id === user.id ? { ...current, avatar: nextUrl } : current);
    }).catch(() => {});
    return () => { active = false; if (avatarUrl.current) { URL.revokeObjectURL(avatarUrl.current); avatarUrl.current = null; } };
  }, [user?.id]);
  const profile = useCallback(() => authService.profiles().find(item => item.user.id === user?.id), [user]);

  const register = useCallback(async (details: {
    name: string;
    firstName: string;
    email: string;
    password: string;
    age?: string;
    sex?: string;
    profileType: UserProfileType;
    profileDetails: ProfileDetails;
  }) => {
    setIsLoading(true);
    try {
      const profiles = authService.profiles();
      const email = details.email.trim().toLowerCase();
      if (profiles.some(item => item.user.email === email)) throw new Error("Cette adresse e-mail possède déjà un compte.");
      const salt = crypto.randomUUID();
      const next: StoredProfile = {
        user: { id: crypto.randomUUID(), name: `${details.firstName.trim()} ${details.name.trim()}`.trim(), email, role: "Explorateur", level: 1, progress: 0 },
        salt, passwordHash: await authService.hash(details.password, salt), verified: false,
        step: "verify-email",
        interests: [],
        age: details.age,
        sex: details.sex,
        profile: details.profileType,
        profileType: details.profileType,
      };
      profiles.push(next);
      authService.saveProfiles(profiles);
      profileService.save(next.user.id, details.profileDetails);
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
    setUser(current => ({ ...profiles[index].user, avatar: current?.avatar ?? profiles[index].user.avatar }));
  }, [user]);

  const verifyEmail = useCallback((code: string) => {
    if (!/^\d{6}$/.test(code)) throw new Error("Saisissez un code de six chiffres.");
    update(item => ({ ...item, verified: true, step: "first-login" }));
  }, [update]);
  const updatePersonalization = useCallback((interests: string[], province: string) => {
    update(item => ({ ...item, interests, province, step: "account-created" }));
  }, [update]);
  const updatePreferences = useCallback((interests: string[], province: string) => {
    update(item => ({ ...item, interests, province }));
  }, [update]);
  const advanceToPersonalization = useCallback(() => update(item => ({ ...item, step: "personalization" })), [update]);
  const updateAccount = useCallback((details: { name: string }) => {
    update(item => ({ ...item, user: { ...item.user, name: details.name.trim() } }));
  }, [update]);
  const updateProfileDetails = useCallback((details: ProfileDetails) => {
    if (!user) throw new Error("Aucun utilisateur connecté.");
    profileService.save(user.id, details);
    update(item => ({
      ...item,
      profile: details.type,
      profileType: details.type,
    }));
  }, [update, user]);
  const saveAvatar = useCallback(async (file: File) => {
    if (!user) throw new Error("Connectez-vous pour modifier votre photo.");
    const blob = await avatarService.prepare(file);
    await avatarService.save(user.id, blob);
    const nextUrl = URL.createObjectURL(blob);
    if (avatarUrl.current) URL.revokeObjectURL(avatarUrl.current);
    avatarUrl.current = nextUrl;
    setUser(current => current?.id === user.id ? { ...current, avatar: nextUrl } : current);
  }, [user]);
  const removeAvatar = useCallback(async () => {
    if (!user) throw new Error("Connectez-vous pour modifier votre photo.");
    await avatarService.remove(user.id);
    const profiles = authService.profiles();
    authService.saveProfiles(profiles.map(item => item.user.id === user.id ? { ...item, user: { ...item.user, avatar: undefined } } : item));
    if (avatarUrl.current) URL.revokeObjectURL(avatarUrl.current);
    avatarUrl.current = null;
    setUser(current => current?.id === user.id ? { ...current, avatar: undefined } : current);
  }, [user]);
  const complete = useCallback(() => update(item => ({ ...item, step: "done" })), [update]);
  const signOut = useCallback(() => { authService.saveSession(null); setUser(null); }, []);
  const signInDemo = useCallback(() => {}, []);
  const storedProfile = profile();
  const profileType = storedProfile
    ? normalizeProfileType(storedProfile.profileType ?? storedProfile.profile)
    : undefined;
  const profileDetails = user ? profileService.get(user.id) : undefined;
  const value = useMemo<AuthContextState>(() => ({
    user, status: user ? "authenticated" : "visitor", isAuthenticated: !!user,
    isLoading, signInDemo, signOut, register, login, verifyEmail,
    updatePersonalization, advanceToPersonalization, complete, step: storedProfile?.step ?? null,
    interests: storedProfile?.interests ?? [], province: storedProfile?.province ?? "",
    profileLabel: profileType ? PROFILE_REQUIREMENTS[profileType].label : "",
    profileType,
    profileDetails,
    publicProfile: getPublicProfile(profileDetails),
    updateAccount,
    updateProfileDetails,
    updatePreferences,
    saveAvatar,
    removeAvatar,
  }), [user, isLoading, signInDemo, signOut, register, login, verifyEmail, updatePersonalization, updatePreferences, advanceToPersonalization, complete, storedProfile, profileType, profileDetails, updateAccount, updateProfileDetails, saveAvatar, removeAvatar]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
