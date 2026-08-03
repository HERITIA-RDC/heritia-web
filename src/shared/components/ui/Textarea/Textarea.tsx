import {
  forwardRef,
  useEffect,
  useId,
  useRef,
} from "react";

import { Loader2 } from "lucide-react";

import { cn } from "@/shared/utils/cn";

import { textareaVariants } from "./textarea-variants";
import type { TextareaProps } from "./textarea.types";

/**
 * Textarea officiel du Design System HERITIA.
 */
export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaProps
>(
  (
    {
      className,
      label,
      helperText,
      error,
      showCount = false,
      autoGrow = false,
      loading = false,
      resize,
      variant,
      rounded,
      size,
      value,
      maxLength,
      disabled,
      id,
      onChange,
      style,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();

    const textareaId = id ?? generatedId;

    const innerRef = useRef<HTMLTextAreaElement>(null);

    /**
     * Gestion du ref externe.
     */
    function setRefs(node: HTMLTextAreaElement | null) {
      innerRef.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }

    /**
     * Auto Grow.
     */
    useEffect(() => {
      if (!autoGrow || !innerRef.current) {
        return;
      }

      const textarea = innerRef.current;

      textarea.style.height = "0px";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }, [value, autoGrow]);

    /**
     * Nombre de caractères.
     */
    const characterCount =
      typeof value === "string"
        ? value.length
        : 0;

    const counterColor =
      maxLength && characterCount >= maxLength
        ? "text-red-500"
        : maxLength &&
            characterCount >= maxLength * 0.9
          ? "text-amber-500"
          : "text-slate-400";

    return (
      <div className="w-full space-y-2">

        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-slate-900"
          >
            {label}
          </label>
        )}

        <div className="relative">

          <textarea
            ref={setRefs}
            id={textareaId}
            value={value}
            maxLength={maxLength}
            disabled={disabled || loading}
            onChange={onChange}
            style={style}
            className={cn(
              textareaVariants({
                variant,
                rounded,
                resize,
                size,
              }),
              loading && "pr-10",
              error &&
                "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200",
              className,
            )}
            {...props}
          />

          {loading && (
            <Loader2
              className="
                absolute
                right-3
                top-3
                h-5
                w-5
                animate-spin
                text-slate-400
              "
            />
          )}

        </div>

        <div className="flex items-start justify-between gap-3">

          <div className="space-y-1">

            {error ? (
              <p className="text-sm text-red-600">
                {error}
              </p>
            ) : (
              helperText && (
                <p className="text-sm text-slate-500">
                  {helperText}
                </p>
              )
            )}

          </div>

          {showCount && maxLength && (
            <span
              className={cn(
                "text-xs font-medium",
                counterColor,
              )}
            >
              {characterCount} / {maxLength}
            </span>
          )}

        </div>

      </div>
    );
  },
);

Textarea.displayName = "Textarea";