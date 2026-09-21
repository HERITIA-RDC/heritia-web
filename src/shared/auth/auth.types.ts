export type AuthStatus =
  | "visitor"
  | "authenticated";

export interface AuthUser {
  id: string;

  name: string;

  email?: string;

  role: string;

  avatar?: string;

  level: number;

  progress: number;
}

export interface AuthContextState {
  user: AuthUser | null;

  status: AuthStatus;

  isAuthenticated: boolean;

  isLoading: boolean;

  signInDemo: () => void;

  signOut: () => void;
  register: (details: { name: string; firstName: string; email: string; password: string; age?: string; sex?: string; profile?: string }) => Promise<AuthUser>;
  login: (email: string, password: string) => Promise<string>;
  verifyEmail: (code: string) => void;
  updatePersonalization: (interests: string[], province: string) => void;
  complete: () => void;
  advanceToPersonalization: () => void;
  step: string | null;
  interests: string[];
  province: string;
  profileLabel: string;
  updateAccount: (details: { name: string; profile?: string }) => void;
  updatePreferences: (interests: string[], province: string) => void;
  saveAvatar: (file: File) => Promise<void>;
  removeAvatar: () => Promise<void>;
}
