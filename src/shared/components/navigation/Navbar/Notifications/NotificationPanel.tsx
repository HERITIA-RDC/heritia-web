import { useEffect, useRef } from "react";

import { EmptyState } from "@/shared/components/feedback/EmptyState";

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
}

export const NOTIFICATION_PANEL_ID = "heritia-notifications-panel";

/** Panneau réservé aux notifications persistantes du compte. */
export function NotificationPanel({ open, onClose }: NotificationPanelProps) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <section
      ref={panelRef}
      id={NOTIFICATION_PANEL_ID}
      aria-label="Panneau de notifications"
      className="fixed inset-x-4 top-[calc(var(--heritia-navbar-height,0px)+0.75rem)] z-80 overflow-hidden rounded-xl border border-slate-200 bg-white sm:left-auto sm:right-6 sm:w-full sm:max-w-sm"
    >
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Notifications</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Informations conservées dans votre compte
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le panneau de notifications"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-lg leading-none text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 motion-reduce:transition-none"
        >
          <span aria-hidden="true">×</span>
        </button>
      </header>

      <EmptyState
        compact
        eyebrow="À jour"
        title="Aucune notification"
        description="Les informations durables liées à votre compte apparaîtront ici."
        className="rounded-none border-0 bg-transparent px-4 py-8 [&>span]:hidden"
      />
    </section>
  );
}
