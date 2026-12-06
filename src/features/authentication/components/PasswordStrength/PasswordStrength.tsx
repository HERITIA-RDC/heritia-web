/* eslint-disable react-refresh/only-export-components */
import { CheckCircle2, Circle } from "lucide-react";
import type { PasswordStrength as PasswordStrengthResult } from "../../types";
import { cn } from "@/shared/utils/cn";

export interface PasswordStrengthProps {
  value?: string;
  result?: PasswordStrengthResult;
  className?: string;
  showRequirements?: boolean;
}

const commonPasswords = new Set([
  "12345678", "123456789", "1234567890", "87654321", "admin123",
  "abcdefgh", "abcdefghij", "azerty123", "bonjour123", "heritia123",
  "iloveyou", "letmein123", "motdepasse", "password", "password1",
  "qwerty123", "qwertyui", "qwertyuiop", "welcome1",
]);

function isCommonPassword(value: string): boolean {
  const normalized = value.toLocaleLowerCase("fr");
  return commonPasswords.has(normalized)
    || /^(.)\1+$/.test(normalized)
    || /^(.{1,4})\1{2,}$/.test(normalized);
}

export function calculatePasswordStrength(password: string): PasswordStrengthResult {
  if (!password) return { level: "empty", score: 0, percentage: 0, label: "", isValid: false };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const level = score <= 2 ? "weak" : score === 3 ? "medium" : score <= 5 ? "strong" : "very-strong";
  const labels = { weak: "Faible", medium: "Moyen", strong: "Fort", "very-strong": "Très fort" } as const;
  return { level, score, percentage: Math.round((score / 6) * 100), label: labels[level], isValid: password.length >= 8 && password.length <= 256 && !isCommonPassword(password) };
}

export function PasswordStrength({ value = "", result, className, showRequirements = true }: PasswordStrengthProps) {
  const strength = result ?? calculatePasswordStrength(value);
  const requirements = [
    [value.length >= 8, "Au moins 8 caractères"],
    [value.length <= 256, "Au maximum 256 caractères"],
    [!isCommonPassword(value), "Pas un mot de passe courant"],
  ] as const;
  if (!value) return null;
  return (
    <div className={cn("mt-2", className)}>
      <div className="mb-1.5 flex items-center justify-between text-xs"><span className="text-slate-500">Sécurité du mot de passe</span><span className="font-semibold text-slate-700">{strength.label}</span></div>
      <div className="flex gap-1" aria-label={`Force : ${strength.label}`}>
        {[0, 1, 2, 3].map((segment) => <span key={segment} className={cn("h-1.5 flex-1 rounded-full bg-slate-100", segment < Math.ceil(strength.score / 1.5) && "bg-emerald-600")} />)}
      </div>
      {showRequirements && <ul className="mt-2 grid grid-cols-1 gap-1 text-xs text-slate-500 sm:grid-cols-2">{requirements.map(([ok, text]) => <li key={text} className="flex items-center gap-1.5">{ok ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <Circle className="h-3.5 w-3.5 text-slate-300" />}{text}</li>)}</ul>}
    </div>
  );
}
