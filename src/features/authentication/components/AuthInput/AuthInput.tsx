import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

export interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
}

export function AuthInput({ label, error, hint, leftIcon, id, className, ...props }: AuthInputProps) {
  const inputId = id ?? (label ? `auth-input-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : undefined);
  const errorId = inputId ? `${inputId}-error` : undefined;
  const hintId = inputId ? `${inputId}-hint` : undefined;
  return (
    <div className="w-full">
      {label && <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-slate-800">{label}</label>}
      <div className="relative">
        {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{leftIcon}</span>}
        <input
          {...props}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={[error && errorId, !error && hint && hintId].filter(Boolean).join(" ") || undefined}
          className={cn(
            "min-h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70",
            leftIcon && "pl-10",
            error ? "border-red-300 focus:border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-100",
            className,
          )}
        />
      </div>
      {error ? <p id={errorId} className="mt-1.5 text-xs font-medium text-red-600">{error}</p> : hint ? <p id={hintId} className="mt-1.5 text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}
