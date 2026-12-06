import { Bell, CheckCheck, RefreshCw } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { usePlayerCommunications } from "@/features/user/communications/PlayerCommunicationsContext";
import { EmptyState } from "@/shared/components/feedback/EmptyState";

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
}

export const NOTIFICATION_PANEL_ID = "heritia-notifications-panel";

export function NotificationPanel({ open, onClose }: NotificationPanelProps) {
  const panelRef = useRef<HTMLElement>(null);
  const {
    notifications,
    unreadNotificationCount,
    status,
    error,
    refresh,
    markNotificationRead,
    markAllNotificationsRead,
  } = usePlayerCommunications();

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
      className="fixed inset-x-4 top-[calc(var(--heritia-navbar-height,0px)+0.75rem)] z-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:left-auto sm:right-6 sm:w-full sm:max-w-sm"
    >
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Notifications</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {unreadNotificationCount > 0
              ? `${unreadNotificationCount} non lue${unreadNotificationCount === 1 ? "" : "s"}`
              : "Toutes vos notifications sont lues"}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {unreadNotificationCount > 0 && (
            <button
              type="button"
              onClick={() => void markAllNotificationsRead()}
              aria-label="Marquer toutes les notifications comme lues"
              className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-50 hover:text-emerald-800"
            >
              <CheckCheck className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le panneau de notifications"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-lg leading-none text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 motion-reduce:transition-none"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </header>

      {status === "loading" && !notifications.length ? (
        <div className="flex items-center justify-center gap-2 px-4 py-10 text-sm text-slate-500">
          <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
          Chargement des notifications
        </div>
      ) : status === "error" && !notifications.length ? (
        <div className="px-4 py-8 text-center">
          <p className="text-sm font-semibold text-red-800">
            Notifications indisponibles
          </p>
          <p className="mt-2 text-xs leading-5 text-red-700">{error}</p>
          <button
            type="button"
            onClick={() => void refresh()}
            className="mt-4 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-800 hover:bg-red-50"
          >
            Réessayer
          </button>
        </div>
      ) : notifications.length ? (
        <div className="max-h-[min(65vh,32rem)] overflow-y-auto">
          <ul className="divide-y divide-slate-100">
            {notifications.slice(0, 8).map((notification) => (
              <li key={notification.id}>
                <Link
                  to={notification.resourcePath ?? "/profile/notifications"}
                  onClick={() => {
                    if (!notification.read) {
                      void markNotificationRead(notification.id);
                    }
                    onClose();
                  }}
                  className={`flex gap-3 px-4 py-4 transition-colors hover:bg-slate-50 ${notification.read ? "bg-white" : "bg-emerald-50/45"}`}
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
                    <Bell className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <strong className="text-sm text-slate-900">
                        {notification.title}
                      </strong>
                      {!notification.read && (
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                          aria-label="Non lue"
                        />
                      )}
                    </span>
                    <span className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">
                      {notification.detail}
                    </span>
                    <span className="mt-1.5 block text-[11px] text-slate-400">
                      {new Date(notification.createdAt).toLocaleString("fr-CD")}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/profile/notifications"
            onClick={onClose}
            className="block border-t border-slate-100 px-4 py-3 text-center text-xs font-bold text-emerald-800 hover:bg-emerald-50"
          >
            Voir toutes les notifications
          </Link>
        </div>
      ) : (
        <EmptyState
          compact
          eyebrow="À jour"
          title="Aucune notification"
          description="Les informations durables liées à votre compte apparaîtront ici."
          className="rounded-none border-0 bg-transparent px-4 py-8 [&>span]:hidden"
        />
      )}
    </section>
  );
}
