/* eslint-disable react-hooks/exhaustive-deps */
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { cn } from "@/shared/utils/cn";

import {
  Toast,
} from "./Toast";

import {
  ToastContext,
  type ToastItem,
  type ToastOptions,
} from "./useToast";

interface ToastProviderProps {
  children: React.ReactNode;

  maxToasts?: number;
}

const DEFAULT_DURATION = 5000;

export function ToastProvider({
  children,
  maxToasts = 4,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>(
    [],
  );

  const timers = useRef(
    new Map<string, number>(),
  );

  /*
   * ---------------------------------------------------------
   * DISMISS
   * ---------------------------------------------------------
   */

  const dismiss = useCallback((id: string) => {
    const timer = timers.current.get(id);

    if (timer) {
      window.clearTimeout(timer);
      timers.current.delete(id);
    }

    setToasts((current) =>
      current.filter((toast) => toast.id !== id),
    );
  }, []);

  /*
   * ---------------------------------------------------------
   * CREATE TOAST
   * ---------------------------------------------------------
   */

  const toast = useCallback(
    (options: ToastOptions): string => {
      const id = `toast-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;

      const duration =
        options.duration ?? DEFAULT_DURATION;

      const newToast: ToastItem = {
        id,
        title: options.title,
        description: options.description,
        duration,
        variant: options.variant ?? "info",
      };

      setToasts((current) => {
        const next = [
          ...current,
          newToast,
        ];

        if (next.length <= maxToasts) {
          return next;
        }

        return next.slice(
          next.length - maxToasts,
        );
      });

      /*
       * -----------------------------------------------------
       * AUTO DISMISS
       * -----------------------------------------------------
       */

      if (duration > 0) {
        const timer = window.setTimeout(() => {
          dismiss(id);
        }, duration);

        timers.current.set(id, timer);
      }

      return id;
    },
    [dismiss, maxToasts],
  );

  /*
   * ---------------------------------------------------------
   * SHORTCUTS
   * ---------------------------------------------------------
   */

  const success = useCallback(
    (
      title: string,
      description?: string,
    ) => {
      return toast({
        title,
        description,
        variant: "success",
      });
    },
    [toast],
  );

  const info = useCallback(
    (
      title: string,
      description?: string,
    ) => {
      return toast({
        title,
        description,
        variant: "info",
      });
    },
    [toast],
  );

  const warning = useCallback(
    (
      title: string,
      description?: string,
    ) => {
      return toast({
        title,
        description,
        variant: "warning",
      });
    },
    [toast],
  );

  const error = useCallback(
    (
      title: string,
      description?: string,
    ) => {
      return toast({
        title,
        description,
        variant: "error",
      });
    },
    [toast],
  );

  /*
   * ---------------------------------------------------------
   * CLEAR ALL
   * ---------------------------------------------------------
   */

  const clearAll = useCallback(() => {
    timers.current.forEach((timer) => {
      window.clearTimeout(timer);
    });

    timers.current.clear();

    setToasts([]);
  }, []);

  /*
   * ---------------------------------------------------------
   * CLEANUP
   * ---------------------------------------------------------
   */

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => {
        window.clearTimeout(timer);
      });

      timers.current.clear();
    };
  }, []);

  /*
   * ---------------------------------------------------------
   * CONTEXT
   * ---------------------------------------------------------
   */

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
    [
      toasts,
      toast,
      success,
      info,
      warning,
      error,
      dismiss,
      clearAll,
    ],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* =====================================================
          TOAST CONTAINER
      ====================================================== */}

      <div
        aria-label="Notifications HERITIA"
        className="
          pointer-events-none

          fixed
          inset-x-0
          bottom-0
          z-100

          flex
          flex-col
          items-center
          gap-3

          p-4

          sm:left-auto
          sm:right-0
          sm:items-end

          sm:p-6
        "
      >
        <div
          className={cn(
            `
            flex
            w-full
            max-w-sm
            flex-col
            gap-3
            `,
          )}
        >
          {toasts.map((item) => (
            <Toast
              key={item.id}
              variant={item.variant}
              title={item.title}
              description={item.description}
              duration={item.duration}
              visible
              onClose={() => dismiss(item.id)}
              className="
                pointer-events-auto
              "
            />
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
}