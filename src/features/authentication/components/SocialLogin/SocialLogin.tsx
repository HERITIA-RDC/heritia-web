import { SiApple } from "react-icons/si";
import { cn } from "@/shared/utils/cn";

export interface SocialLoginProps {
  onGoogle?: () => void;
  onApple?: () => void;
  disabled?: boolean;
  loadingProvider?: "google" | "apple" | null;
  className?: string;
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5 shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.29 5.48-4.84 7.18l7.73 6C44.34 38.03 46.98 31.87 46.98 24.55Z" />
      <path fill="#FBBC05" d="M10.53 28.59A14.42 14.42 0 0 1 9.75 24c0-1.59.27-3.13.77-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.87.92 7.52 2.56 10.78l7.97-6.19Z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.83-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.1 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48Z" />
    </svg>
  );
}

export function SocialLogin({ onGoogle, onApple, disabled = false, loadingProvider = null, className }: SocialLoginProps) {
  const buttonClass = "inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-xl border border-[var(--heritia-blue-line)] bg-white px-4 text-sm font-semibold text-[var(--heritia-blue)] transition hover:bg-[var(--heritia-blue-wash)] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--heritia-green)]";

  return (
    <div className={cn("grid gap-3", className)}>
      <button type="button" onClick={onGoogle} disabled={disabled || !onGoogle || loadingProvider !== null} className={buttonClass}>
        <GoogleMark />{loadingProvider === "google" ? "Connexion..." : "Continuer avec Google"}
      </button>
      <button type="button" onClick={onApple} disabled={disabled || !onApple || loadingProvider !== null} className={buttonClass}>
        <SiApple aria-hidden="true" className="h-5 w-5 shrink-0 text-black" />{loadingProvider === "apple" ? "Connexion..." : "Continuer avec Apple"}
      </button>
    </div>
  );
}
