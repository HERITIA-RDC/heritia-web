/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { playerApi, playerMediaUrl, type ApiPlayer } from "./player-api";
import { profileService, getPublicProfile, type ProfileDetails } from "@/shared/profile";
import type {
  AuthContextState,
  AuthUser,
  PlayerAffiliationRequest,
  PlayerOverview,
  PlayerRegistrationDetails,
} from "./auth.types";

export const AuthContext = createContext<AuthContextState | undefined>(
  undefined,
);
AuthContext.displayName = "AuthContext";

function toUser(player: ApiPlayer): AuthUser {
  const role = player.playerMode === "PLAYER"
    ? player.profileType === "pupil"
      ? "Élève joueur"
      : player.profileType === "student"
        ? "Étudiant joueur"
        : "Gardien de la Mémoire"
    : "Explorateur";

  return {
    id: player.id,
    email: player.email,
    name: player.displayName || player.username,
    role,
    avatar: playerMediaUrl(player.avatarUrl),
    profileType: player.profileType,
    accountStatus: player.accountStatus,
    emailVerificationStatus: player.emailVerificationStatus,
    playerMode: player.playerMode,
    affiliation: player.affiliation,
    documentVerificationStatus: player.documentVerificationStatus,
  };
}

function mergeOverview(user: AuthUser, overview: PlayerOverview): AuthUser {
  return {
    ...user,
    profileType: overview.profileType,
    accountStatus: overview.accountStatus,
    emailVerificationStatus: overview.emailVerificationStatus,
    playerMode: overview.playerMode,
    affiliation: overview.affiliation,
    documentVerificationStatus: overview.documentVerificationStatus,
    role: overview.playerMode === "PLAYER"
      ? overview.profileType === "pupil"
        ? "Élève joueur"
        : overview.profileType === "student"
          ? "Étudiant joueur"
          : "Gardien de la Mémoire"
      : "Explorateur",
  };
}

const unavailable = () => {
  throw new Error("Ce réglage attend le service de profil HERITIA API.");
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [registrationChallenge, setRegistrationChallenge] = useState(
    playerApi.getRegistrationChallenge(),
  );
  const [passwordResetChallenge, setPasswordResetChallenge] = useState(
    playerApi.getPasswordResetChallenge(),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [interests, setInterests] = useState<string[]>([]);
  const [province, setProvince] = useState("");
  const [profileDetails, setProfileDetails] = useState<ProfileDetails | undefined>();
  const [playerOverview, setPlayerOverview] = useState<PlayerOverview | null>(
    null,
  );
  const [playerOverviewStatus, setPlayerOverviewStatus] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const [playerOverviewError, setPlayerOverviewError] = useState<string | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      if (!user?.id) {
        setInterests([]);
        setProvince("");
        setProfileDetails(undefined);
        return;
      }
      setProfileDetails(profileService.get(user.id));
      try {
        const saved = JSON.parse(window.localStorage.getItem(`heritia.player.interests.${user.id}`) ?? "{}");
        setInterests(Array.isArray(saved.interests) ? saved.interests.filter((value: unknown) => typeof value === "string") : []);
        setProvince(typeof saved.province === "string" ? saved.province : "");
      } catch {
        setInterests([]);
        setProvince("");
      }
    });
    return () => { active = false; };
  }, [user?.id]);

  const refreshPlayerOverview = useCallback(async () => {
    setPlayerOverviewStatus("loading");
    setPlayerOverviewError(null);

    try {
      const overview = await playerApi.getPlayerOverview();
      setPlayerOverview(overview);
      setPlayerOverviewStatus("ready");
      setUser((current) => current ? mergeOverview(current, overview) : current);
      return overview;
    } catch (error) {
      setPlayerOverview(null);
      setPlayerOverviewStatus("error");
      setPlayerOverviewError(
        error instanceof Error
          ? error.message
          : "Les données du joueur ne sont pas disponibles.",
      );
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    playerApi
      .restore()
      .then((session) => {
        if (!active) return;
        setUser(session ? toUser(session.user) : null);
        if (session) {
          void refreshPlayerOverview();
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refreshPlayerOverview]);

  const register = useCallback(async (details: PlayerRegistrationDetails) => {
    setIsLoading(true);
    try {
      const result = await playerApi.startRegistration(details);
      setRegistrationChallenge(result.challenge);
      return {
        status: "verification_required" as const,
        challenge: result.challenge,
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyEmail = useCallback(
    async (code: string) => {
      if (!registrationChallenge) {
        throw new Error(
          "Aucune inscription en attente. Recommencez la création du compte.",
        );
      }

      setIsLoading(true);

      try {
        const session = await playerApi.verifyRegistration(
          registrationChallenge.registrationId,
          code,
        );
        const next = toUser(session.user);
        setUser(next);
        setRegistrationChallenge(null);
        void refreshPlayerOverview();
        return next;
      } finally {
        setIsLoading(false);
      }
    },
    [registrationChallenge, refreshPlayerOverview],
  );

  const resendEmailVerification = useCallback(async () => {
    if (!registrationChallenge) {
      throw new Error(
        "Aucune inscription en attente. Recommencez la création du compte.",
      );
    }

    const challenge = await playerApi.resendRegistrationCode(
      registrationChallenge.registrationId,
    );
    setRegistrationChallenge(challenge);
    return challenge;
  }, [registrationChallenge]);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const session = await playerApi.login(email, password);
      setUser(toUser(session.user));
      void refreshPlayerOverview();
      return "done";
    } finally {
      setIsLoading(false);
    }
  }, [refreshPlayerOverview]);

  const requestPasswordReset = useCallback(async (email: string) => {
    const challenge = await playerApi.requestPasswordReset(email);
    setPasswordResetChallenge(challenge);
    return challenge;
  }, []);

  const completeOAuth = useCallback(async (flowId: string) => {
    const result = await playerApi.completeOAuth(flowId);

    if (result.status === "authenticated") {
      setUser(toUser(result.session.user));
      void refreshPlayerOverview();
      return { status: "authenticated" as const };
    }

    return result;
  }, [refreshPlayerOverview]);

  const verifyPasswordReset = useCallback(
    async (code: string) => {
      if (!passwordResetChallenge) {
        throw new Error(
          "Aucune réinitialisation en attente. Recommencez la demande.",
        );
      }

      return playerApi.verifyPasswordReset(
        passwordResetChallenge.resetId,
        code,
      );
    },
    [passwordResetChallenge],
  );

  const resetPassword = useCallback(
    async (resetGrant: string, password: string, confirmation: string) => {
      await playerApi.resetPassword(resetGrant, password, confirmation);
      setPasswordResetChallenge(null);
    },
    [],
  );

  const signOut = useCallback(() => {
    playerApi.signOut();
    setUser(null);
    setPlayerOverview(null);
    setPlayerOverviewStatus("idle");
    setPlayerOverviewError(null);
  }, []);

  const activatePlayerMode = useCallback(async () => {
    setPlayerOverviewStatus("loading");
    setPlayerOverviewError(null);

    try {
      const overview = await playerApi.activatePlayerMode();
      setPlayerOverview(overview);
      setPlayerOverviewStatus("ready");
      setUser((current) => current ? mergeOverview(current, overview) : current);
      return overview;
    } catch (error) {
      setPlayerOverviewStatus("error");
      setPlayerOverviewError(
        error instanceof Error
          ? error.message
          : "Le mode joueur n'a pas pu être activé.",
      );
      throw error;
    }
  }, []);

  const requestInstitutionAffiliation = useCallback(
    async (request: PlayerAffiliationRequest) => {
      setPlayerOverviewStatus("loading");
      setPlayerOverviewError(null);

      try {
        const overview = await playerApi.requestInstitutionAffiliation(request);
        setPlayerOverview(overview);
        setPlayerOverviewStatus("ready");
        setUser((current) => current ? mergeOverview(current, overview) : current);
        return overview;
      } catch (error) {
        setPlayerOverviewStatus("error");
        setPlayerOverviewError(
          error instanceof Error
            ? error.message
            : "La demande de rattachement n'a pas pu être enregistrée.",
        );
        throw error;
      }
    },
    [],
  );

  const updateAccount = useCallback(async ({ name }: { name: string }) => {
    const profile = await playerApi.updatePersonalProfile({ displayName: name.trim() });
    setUser((current) => current ? { ...current, name: profile.displayName || current.name } : current);
  }, []);

  const saveAvatar = useCallback(async (file: File) => {
    const profile = await playerApi.savePhoto(file);
    setUser((current) => current ? { ...current, avatar: playerMediaUrl(profile.photoUrl) } : current);
  }, []);

  const removeAvatar = useCallback(async () => {
    const profile = await playerApi.removePhoto();
    setUser((current) => current ? { ...current, avatar: playerMediaUrl(profile.photoUrl) } : current);
  }, []);

  const updateProfileDetails = useCallback((details: ProfileDetails) => {
    if (!user?.id) throw new Error("Connectez-vous pour modifier votre profil.");
    profileService.save(user.id, details);
    setProfileDetails(details);
  }, [user]);

  const updatePreferences = useCallback((nextInterests: string[], nextProvince: string) => {
    if (!user?.id) throw new Error("Connectez-vous pour modifier vos préférences.");
    window.localStorage.setItem(`heritia.player.interests.${user.id}`, JSON.stringify({ interests: nextInterests, province: nextProvince }));
    setInterests(nextInterests);
    setProvince(nextProvince);
  }, [user]);

  const value = useMemo<AuthContextState>(
    () => ({
      user,
      status: user ? "authenticated" : "visitor",
      isAuthenticated: Boolean(user),
      isLoading,
      registrationChallenge,
      passwordResetChallenge,
      signInDemo: () => {},
      signOut,
      register,
      login,
      verifyEmail,
      resendEmailVerification,
      searchInstitutions: playerApi.searchInstitutions,
      startOAuth: playerApi.startOAuth,
      completeOAuth,
      requestPasswordReset,
      verifyPasswordReset,
      resetPassword,
      updatePersonalization: unavailable,
      advanceToPersonalization: unavailable,
      complete: unavailable,
      step: registrationChallenge ? "verify-email" : user ? "done" : null,
      interests,
      province,
      profileLabel: user?.role ?? "",
      profileType: profileDetails?.type
        ?? (user?.profileType === "pupil" || user?.profileType === "student"
          ? user.profileType
          : undefined),
      profileDetails,
      publicProfile: getPublicProfile(profileDetails),
      updateAccount,
      updateProfileDetails,
      updatePreferences,
      saveAvatar,
      removeAvatar,
      playerOverview,
      playerOverviewStatus,
      playerOverviewError,
      refreshPlayerOverview,
      activatePlayerMode,
      requestInstitutionAffiliation,
    }),
    [
      user,
      interests,
      province,
      profileDetails,
      isLoading,
      registrationChallenge,
      passwordResetChallenge,
      signOut,
      register,
      verifyEmail,
      resendEmailVerification,
      requestPasswordReset,
      completeOAuth,
      verifyPasswordReset,
      resetPassword,
      login,
      playerOverview,
      playerOverviewStatus,
      playerOverviewError,
      refreshPlayerOverview,
      activatePlayerMode,
      requestInstitutionAffiliation,
      updateAccount,
      saveAvatar,
      removeAvatar,
      updateProfileDetails,
      updatePreferences,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
