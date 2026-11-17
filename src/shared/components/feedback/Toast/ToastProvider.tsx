import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Toast, type ToastVariant } from "./Toast";
import {
  ToastContext,
  type ToastItem,
  type ToastOptions,
} from "./useToast";

interface ToastProviderProps {
  children: React.ReactNode;
  maxToasts?: number;
}

const EXIT_DURATION = 240;
const DEFAULT_DURATION: Record<ToastVariant, number> = {
  success: 4500,
  info: 4500,
  warning: 5500,
  error: 6000,
};

export function ToastProvider({
  children,
  maxToasts = 3,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [closingIds, setClosingIds] = useState<Set<string>>(() => new Set());
  const timers = useRef(new Map<string, number>());
  const exitTimers = useRef(new Map<string, number>());
  const activeToasts = useRef<ToastItem[]>([]);
  const closingIdsRef = useRef(new Set<string>());

  const remove = useCallback((id: string) => {
    activeToasts.current = activeToasts.current.filter((item) => item.id !== id);
    closingIdsRef.current.delete(id);
    setClosingIds(new Set(closingIdsRef.current));
    setToasts(activeToasts.current);
    exitTimers.current.delete(id);
  }, []);

  const dismiss = useCallback(
    (id: string) => {
      const timer = timers.current.get(id);
      if (timer !== undefined) window.clearTimeout(timer);
      timers.current.delete(id);

      if (
        closingIdsRef.current.has(id) ||
        !activeToasts.current.some((item) => item.id === id)
      ) {
        return;
      }

      closingIdsRef.current.add(id);
      setClosingIds(new Set(closingIdsRef.current));

      const exitTimer = window.setTimeout(() => remove(id), EXIT_DURATION);
      exitTimers.current.set(id, exitTimer);
    },
    [remove],
  );

  const toast = useCallback(
    (options: ToastOptions): string => {
      const variant = options.variant ?? "info";
      const existing = activeToasts.current.find(
        (item) =>
          !closingIdsRef.current.has(item.id) &&
          item.variant === variant &&
          item.title === options.title &&
          item.description === options.description,
      );
      if (existing) return existing.id;

      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const duration = options.duration ?? DEFAULT_DURATION[variant];
      const newToast: ToastItem = {
        id,
        title: options.title,
        description: options.description,
        duration,
        variant,
      };

      const openToasts = activeToasts.current.filter(
        (item) => !closingIdsRef.current.has(item.id),
      );
      const exitingToasts = activeToasts.current.filter((item) =>
        closingIdsRef.current.has(item.id),
      );
      const orderedOpenToasts = [newToast, ...openToasts];
      const next = [...orderedOpenToasts, ...exitingToasts];
      activeToasts.current = next;
      setToasts(next);

      orderedOpenToasts
        .slice(Math.max(1, maxToasts))
        .forEach((item) => dismiss(item.id));

      if (duration > 0) {
        const timer = window.setTimeout(() => dismiss(id), duration);
        timers.current.set(id, timer);
      }

      return id;
    },
    [dismiss, maxToasts],
  );

  const success = useCallback(
    (title: string, description?: string) =>
      toast({ title, description, variant: "success" }),
    [toast],
  );
  const info = useCallback(
    (title: string, description?: string) =>
      toast({ title, description, variant: "info" }),
    [toast],
  );
  const warning = useCallback(
    (title: string, description?: string) =>
      toast({ title, description, variant: "warning" }),
    [toast],
  );
  const error = useCallback(
    (title: string, description?: string) =>
      toast({ title, description, variant: "error" }),
    [toast],
  );

  const clearAll = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    exitTimers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current.clear();
    exitTimers.current.clear();
    closingIdsRef.current.clear();
    activeToasts.current = [];
    setClosingIds(new Set());
    setToasts([]);
  }, []);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      exitTimers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  const value = useMemo(
    () => ({
      toasts,
      toast,
      success,
      info,
      warning,
      error,
      dismiss,
      clearAll,
    }),
    [toasts, toast, success, info, warning, error, dismiss, clearAll],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div
        aria-label="Messages temporaires HERITIA"
        className="pointer-events-none fixed inset-x-4 top-[calc(var(--heritia-navbar-height,0px)+1rem)] z-100 sm:left-auto sm:right-6 sm:w-full sm:max-w-sm"
      >
        <div className="flex w-full flex-col gap-2.5">
          {toasts.map((item, index) => (
            <Toast
              key={item.id}
              variant={item.variant}
              title={item.title}
              description={item.description}
              visible={!closingIds.has(item.id)}
              order={index}
              onClose={() => dismiss(item.id)}
            />
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
}
