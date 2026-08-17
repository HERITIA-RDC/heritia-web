/**
 * ============================================================
 * HERITIA — Authentication Types
 * ============================================================
 *
 * Types partagés par l'ensemble du module d'authentification.
 *
 * Ce fichier ne contient aucune logique métier.
 * Il sert uniquement de contrat commun entre :
 *
 * - les pages
 * - les composants
 * - les hooks
 * - les providers
 * - les services d'authentification
 * ============================================================
 */

/* ============================================================
   AUTHENTICATION STATE
============================================================ */

/**
 * États possibles du système d'authentification.
 */
export type AuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated";

/**
 * Informations minimales d'un utilisateur authentifié.
 */
export interface AuthUser {
  id: string;

  email: string;

  firstName?: string;

  lastName?: string;

  displayName?: string;

  avatarUrl?: string;

  emailVerified: boolean;

  createdAt?: string;

  updatedAt?: string;
}

/**
 * État global de l'authentification.
 */
export interface AuthState {
  user: AuthUser | null;

  status: AuthStatus;

  isAuthenticated: boolean;

  error?: string | null;
}


/* ============================================================
   LOGIN
============================================================ */

/**
 * Données envoyées lors de la connexion.
 */
export interface LoginCredentials {
  email: string;

  password: string;

  rememberMe?: boolean;
}

/**
 * Résultat d'une tentative de connexion.
 */
export interface LoginResult {
  success: boolean;

  user?: AuthUser;

  requiresEmailVerification?: boolean;

  error?: string;
}


/* ============================================================
   REGISTRATION
============================================================ */

/**
 * Données du formulaire d'inscription.
 */
export interface RegisterData {
  firstName: string;

  lastName?: string;

  email: string;

  password: string;

  confirmPassword: string;

  acceptTerms: boolean;
}

/**
 * Résultat de la création d'un compte.
 */
export interface RegisterResult {
  success: boolean;

  user?: AuthUser;

  requiresEmailVerification?: boolean;

  error?: string;
}


/* ============================================================
   EMAIL VERIFICATION
============================================================ */

/**
 * Données utilisées pour vérifier l'adresse email.
 */
export interface VerifyEmailData {
  email: string;

  code: string;
}

/**
 * Résultat de la vérification de l'email.
 */
export interface VerifyEmailResult {
  success: boolean;

  emailVerified: boolean;

  error?: string;
}


/* ============================================================
   PASSWORD
============================================================ */

/**
 * Niveaux de sécurité du mot de passe.
 */
export type PasswordStrengthLevel =
  | "empty"
  | "weak"
  | "medium"
  | "strong"
  | "very-strong";

/**
 * Résultat de l'analyse d'un mot de passe.
 */
export interface PasswordStrength {
  level: PasswordStrengthLevel;

  score: number;

  percentage: number;

  label: string;

  isValid: boolean;
}

/**
 * Données nécessaires à la récupération
 * d'un mot de passe.
 */
export interface ForgotPasswordData {
  email: string;
}

/**
 * Données nécessaires à la définition
 * d'un nouveau mot de passe.
 */
export interface ResetPasswordData {
  password: string;

  confirmPassword: string;

  token: string;
}


/* ============================================================
   FIRST LOGIN
============================================================ */

/**
 * Informations utilisées lors de la première
 * connexion d'un utilisateur.
 */
export interface FirstLoginData {
  userId: string;

  isFirstLogin: boolean;
}


/* ============================================================
   PERSONALIZATION
============================================================ */

/**
 * Identifiant d'un centre d'intérêt HERITIA.
 */
export type InterestId = string;

/**
 * Identifiant d'une province de la RDC.
 */
export type ProvinceId = string;

/**
 * Préférences choisies par l'utilisateur.
 */
export interface PersonalizationData {
  interests: InterestId[];

  province?: ProvinceId;
}

/**
 * Résultat de l'enregistrement des préférences.
 */
export interface PersonalizationResult {
  success: boolean;

  preferences?: PersonalizationData;

  error?: string;
}


/* ============================================================
   ACCOUNT CREATION
============================================================ */

/**
 * État final de création du compte.
 */
export interface AccountCreationState {
  accountCreated: boolean;

  emailVerified: boolean;

  personalized: boolean;
}


/* ============================================================
   AUTH FEEDBACK
============================================================ */

/**
 * Type de message affiché à l'utilisateur.
 */
export type AuthFeedbackType =
  | "success"
  | "error"
  | "warning"
  | "info";

/**
 * Message de feedback du module Auth.
 */
export interface AuthFeedback {
  type: AuthFeedbackType;

  title?: string;

  message: string;
}


/* ============================================================
   AUTH PROGRESS
============================================================ */

/**
 * Étapes principales du parcours d'authentification.
 */
export type AuthStep =
  | "welcome"
  | "login"
  | "register"
  | "verify-email"
  | "first-login"
  | "personalization"
  | "account-created";

/**
 * Progression du parcours d'authentification.
 */
export interface AuthProgress {
  currentStep: AuthStep;

  completedSteps: AuthStep[];

  totalSteps: number;
}


/* ============================================================
   AUTH CONTEXT
============================================================ */

/**
 * Contrat du contexte d'authentification.
 *
 * Le provider pourra implémenter ces méthodes
 * sans que les pages aient besoin de connaître
 * l'implémentation backend.
 */
export interface AuthContextValue {
  user: AuthUser | null;

  status: AuthStatus;

  isAuthenticated: boolean;

  login: (
    credentials: LoginCredentials,
  ) => Promise<LoginResult>;

  register: (
    data: RegisterData,
  ) => Promise<RegisterResult>;

  logout: () => Promise<void>;

  verifyEmail: (
    data: VerifyEmailData,
  ) => Promise<VerifyEmailResult>;

  forgotPassword: (
    data: ForgotPasswordData,
  ) => Promise<void>;

  resetPassword: (
    data: ResetPasswordData,
  ) => Promise<void>;

  updatePersonalization: (
    data: PersonalizationData,
  ) => Promise<PersonalizationResult>;
}