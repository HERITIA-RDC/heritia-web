import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/shared/utils/cn";

import { buttonVariants } from "./buttonVariants";
import type { ButtonProps } from "./types";

/**
 * Bouton officiel du Design System HERITIA.
 */
export function Button({
  className,
  variant,
  size,
  rounded,
  asChild = false,
  loading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return (
    <Component
      className={cn(
        buttonVariants({
          variant,
          size,
          rounded,
        }),
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : (
        leftIcon
      )}

      {children}

      {!loading && rightIcon}
    </Component>
  );
}