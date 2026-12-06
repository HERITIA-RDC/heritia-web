import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/shared/utils/cn";

import { inputVariants } from "./inputVariants";
import type { InputProps } from "./types";

/**
 * Champ de saisie officiel du Design System HERITIA.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      state,
      size,
      rounded,
      id,
      required,
      showPasswordToggle = false,
      type,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();

    const inputId = id ?? generatedId;

    const helperId = `${inputId}-helper`;

    const errorId = `${inputId}-error`;

    const [showPassword, setShowPassword] = useState(false);

    const inputType =
      type === "password"
        ? showPassword
          ? "text"
          : "password"
        : type;

    return (
      <div className="flex w-full flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-semibold text-slate-800"
          >
            {label}

            {required && (
              <span className="ml-1 text-red-500">*</span>
            )}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={inputType}
            required={required}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? errorId
                : helperText
                  ? helperId
                  : undefined
            }
            className={cn(
              inputVariants({
                state: error ? "error" : state,
                size,
                rounded,
              }),
              leftIcon && "pl-11",
              (rightIcon || showPasswordToggle) && "pr-11",
              className
            )}
            {...props}
          />

          {showPasswordToggle && type === "password" ? (
            <button
              type="button"
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              className="absolute inset-y-0 right-4 flex items-center text-slate-500 transition-colors hover:text-slate-700"
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          ) : (
            rightIcon && (
              <div className="absolute inset-y-0 right-4 flex items-center text-slate-500">
                {rightIcon}
              </div>
            )
          )}
        </div>

        {error ? (
          <p
            id={errorId}
            className="text-sm text-red-500"
          >
            {error}
          </p>
        ) : (
          helperText && (
            <p
              id={helperId}
              className="text-sm text-slate-500"
            >
              {helperText}
            </p>
          )
        )}
      </div>
    );
  }
);

Input.displayName = "Input";