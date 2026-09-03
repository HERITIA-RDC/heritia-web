import { Apple, Globe } from "lucide-react";
import { cn } from "@/shared/utils/cn";

export interface SocialLoginProps {
  onGoogle?: () => void;
  onApple?: () => void;
  disabled?: boolean;
  loadingProvider?: "google" | "apple" | null;
  className?: string;
}

export function SocialLogin({ onGoogle, onApple, disabled = false, loadingProvider = null, className }: SocialLoginProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2", className)}>
      <button type="button" onClick={onGoogle} disabled={disabled || !onGoogle || loadingProvider !== null} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">
        <Globe className="h-4 w-4" aria-hidden="true" />{loadingProvider === "google" ? "Connexion..." : "Continuer avec Google"}
      </button>
      <button type="button" onClick={onApple} disabled={disabled || !onApple || loadingProvider !== null} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">
        <Apple className="h-4 w-4" aria-hidden="true" />{loadingProvider === "apple" ? "Connexion..." : "Continuer avec Apple"}
      </button>
    </div>
  );
}
