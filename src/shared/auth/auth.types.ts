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
}