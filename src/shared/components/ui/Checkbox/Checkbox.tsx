import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";

import { cn } from "@/shared/utils/cn";

import {
  checkboxIndicatorVariants,
  checkboxVariants,
} from "./checkbox-variants";

import type { CheckboxProps } from "./checkbox.types";

/**
 * Checkbox officiel du Design System HERITIA.
 */
export function Checkbox({
  className,
  variant,
  size,
  label,
  description,
  error,
  labelPosition = "right",
  icon,
  disabled,
  checked,
  id,
  ...props
}: CheckboxProps) {
  const indicator =
    checked === "indeterminate" ? (
      <Minus
        className={cn(
          checkboxIndicatorVariants({
            size,
          }),
        )}
      />
    ) : (
      icon ?? (
        <Check
          className={cn(
            checkboxIndicatorVariants({
              size,
            }),
          )}
        />
      )
    );

  const checkbox = (
    <CheckboxPrimitive.Root
      id={id}
      checked={checked}
      disabled={disabled}
      className={cn(
        checkboxVariants({
          variant,
          size,
        }),
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        forceMount
        className="flex items-center justify-center"
      >
        {indicator}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );

  const content = (
    <div className="flex flex-col">
      {label && (
        <label
          htmlFor={id}
          className={cn(
            "cursor-pointer text-sm font-medium text-slate-900",
            disabled && "cursor-not-allowed opacity-60",
          )}
        >
          {label}
        </label>
      )}

      {description && (
        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      )}

      {error && (
        <p className="mt-1 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        labelPosition === "left" &&
          "flex-row-reverse justify-end",
      )}
    >
      {checkbox}

      {content}
    </div>
  );
}