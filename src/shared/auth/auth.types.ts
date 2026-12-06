import type {
  ProfileDetails,
  PublicUserProfile,
  UserProfileType,
} from "@/shared/profile/profile.types";

export type AuthStatus = "visitor" | "authenticated";

export type PlayerProfileType = "independent" | "pupil" | "student";

export type PlayerSex = "female" | "male" | "other" | "prefer-not-to-say";

export type InstitutionType = "SCHOOL" | "UNIVERSITY";

export type InstitutionRegistrationMode = "REGISTERED" | "UNREGISTERED";

export type AccountStatus = "ACTIVE" | "SUSPENDED" | "DISABLED";

export type PlayerMode = "EXPLORER" | "PLAYER";

export type EmailVerificationStatus = "UNVERIFIED" | "VERIFIED";

export type AffiliationStatus =
  | "NONE"
  | "DECLARED"
  | "VERIFIED"
  | "REVOKED";

export type DocumentVerificationStatus =
  | "NOT_REQUIRED"
  | "PENDING_REVIEW"
  | "VERIFIED"
  | "REVISION_REQUIRED"
  | "REJECTED";

export interface InstitutionSummary {
  id: string;
  name: string;
  type: InstitutionType;
  country: string;
  city: string;
  region?: string;
}

export interface PlayerAffiliation {
  id?: string;
  status: AffiliationStatus;
  institution?: InstitutionSummary;
  declaredInstitutionName?: string;
  declaredInstitutionCity?: string;
  registeredInstitution: boolean;
  reviewerLabel?: string;
  createdAt?: string;
  verifiedAt?: string;
}

export interface PlayerStatistics {
  experiencePoints: number;
  level: number;
  levelProgress: number;
  quizAttempts: number;
  quizAverage: number;
  expeditionsStarted: number;
  expeditionsCompleted: number;
  badgesEarned: number;
  activitiesCompleted: number;
}

export interface PlayerOverview {
  profileType: PlayerProfileType;
  accountStatus: AccountStatus;
  emailVerificationStatus: EmailVerificationStatus;
  playerMode: PlayerMode;
  culturalPassport?: {
    passportNumber: string;
    issuedAt: string;
  } | null;
  affiliation: PlayerAffiliation;
  documentVerificationStatus: DocumentVerificationStatus;
  statistics: PlayerStatistics;
}

export interface RegistrationDocument {
  kind: "ENROLLMENT_PROOF" | "LEARNER_CARD";
  file: File;
}

export interface PlayerRegistrationDetails {
  oauthContinuationId?: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  birthDate: string;
  sex: PlayerSex;
  country: string;
  profileType: PlayerProfileType;
  institutionRegistrationMode?: InstitutionRegistrationMode;
  institutionId?: string;
  institutionName?: string;
  institutionCity?: string;
  educationLevel?: string;
  className?: string;
  studyField?: string;
  faculty?: string;
  program?: string;
  academicYear?: string;
  studentNumber?: string;
  documents: RegistrationDocument[];
  password: string;
}

export interface PlayerAffiliationRequest {
  profileType: "pupil" | "student";
  institutionRegistrationMode: InstitutionRegistrationMode;
  institutionId?: string;
  institutionName: string;
  institutionCity?: string;
  educationLevel: string;
  className?: string;
  studyField?: string;
  faculty?: string;
  program?: string;
  academicYear?: string;
  studentNumber: string;
  documents: RegistrationDocument[];
}

export type OAuthCompletionResult =
  | {
      status: "authenticated";
    }
  | {
      status: "profile_required";
      continuationId: string;
    };

export interface RegistrationChallenge {
  registrationId: string;
  maskedEmail: string;
  expiresAt: string;
  resendAvailableAt: string;
  attemptsRemaining: number;
}

export interface PasswordResetChallenge {
  resetId: string;
  email?: string;
  maskedEmail: string;
  expiresAt: string;
  resendAvailableAt: string;
  attemptsRemaining: number;
}

export type RegistrationOutcome =
  | {
      status: "verification_required";
      challenge: RegistrationChallenge;
    }
  | {
      status: "authenticated";
      user: AuthUser;
    };

export interface AuthUser {
  id: string;
  name: string;
  email?: string;
  role: string;
  avatar?: string;
  level?: number;
  progress?: number;
  profileType?: PlayerProfileType;
  accountStatus?: AccountStatus;
  emailVerificationStatus?: EmailVerificationStatus;
  playerMode?: PlayerMode;
  affiliation?: PlayerAffiliation;
  documentVerificationStatus?: DocumentVerificationStatus;
}

export interface AuthContextState {
  user: AuthUser | null;
  status: AuthStatus;
  isAuthenticated: boolean;
  isLoading: boolean;
  signInDemo: () => void;
  signOut: () => void;
  registrationChallenge: RegistrationChallenge | null;
  passwordResetChallenge: PasswordResetChallenge | null;
  register: (
    details: PlayerRegistrationDetails,
  ) => Promise<RegistrationOutcome>;
  login: (email: string, password: string) => Promise<string>;
  verifyEmail: (code: string) => Promise<AuthUser>;
  resendEmailVerification: () => Promise<RegistrationChallenge>;
  searchInstitutions: (
    query: string,
    type: InstitutionType,
  ) => Promise<InstitutionSummary[]>;
  startOAuth: (provider: "google" | "apple") => void;
  completeOAuth: (flowId: string) => Promise<OAuthCompletionResult>;
  requestPasswordReset: (email: string) => Promise<PasswordResetChallenge>;
  verifyPasswordReset: (code: string) => Promise<string>;
  resetPassword: (
    resetGrant: string,
    password: string,
    confirmation: string,
  ) => Promise<void>;
  updatePersonalization: (interests: string[], province: string) => void;
  complete: () => void;
  advanceToPersonalization: () => void;
  step: string | null;
  interests: string[];
  province: string;
  profileLabel: string;
  profileType?: UserProfileType;
  profileDetails?: ProfileDetails;
  publicProfile?: PublicUserProfile;
  updateAccount: (details: { name: string }) => Promise<void>;
  updateProfileDetails: (details: ProfileDetails) => void;
  updatePreferences: (interests: string[], province: string) => void;
  saveAvatar: (file: File) => Promise<void>;
  removeAvatar: () => Promise<void>;
  playerOverview: PlayerOverview | null;
  playerOverviewStatus: "idle" | "loading" | "ready" | "error";
  playerOverviewError: string | null;
  refreshPlayerOverview: () => Promise<PlayerOverview | null>;
  activatePlayerMode: () => Promise<PlayerOverview>;
  requestInstitutionAffiliation: (
    request: PlayerAffiliationRequest,
  ) => Promise<PlayerOverview>;
}
