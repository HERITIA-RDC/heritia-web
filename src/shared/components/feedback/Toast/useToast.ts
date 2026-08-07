import {
  createContext,
  useContext,
} from "react";

import type { ToastVariant } from "./Toast";

export interface ToastOptions {
  title: string;

  description?: string;

  duration?: number;

  variant?: ToastVariant;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

export interface ToastContextValue {
  toasts: ToastItem[];

  toast: (options: ToastOptions) => string;

  success: (
    title: string,
    description?: string,
  ) => string;

  info: (
    title: string,
    description?: string,
  ) => string;

  warning: (
    title: string,
    description?: string,
  ) => string;

  error: (
    title: string,
    description?: string,
  ) => string;

  dismiss: (id: string) => void;

  clearAll: () => void;
}

export const ToastContext =
  createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useToast must be used inside a ToastProvider.",
    );
  }

  return context;
}