import { Bell, Check, CheckCheck, RefreshCw } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

import { usePlayerCommunications } from "../communications/PlayerCommunicationsContext";
import { PageHeading, Panel } from "../components/UserParts";

export function NotificationsPage() {
  const {
    notifications,
    unreadNotificationCount,
    status,
    error,
    refresh,
    markNotificationRead,
    markAllNotificationsRead,
  } = usePlayerCommunications();
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const visible = filter === "unread"
    ? notifications.filter((notification) => !notification.read)
    : notifications;

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Votre compte"
        title="Notifications"
        description="Suivez les messages durables de votre établissement et les changements concernant votre compte, votre affiliation et vos justificatifs."
      />

      <Panel>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex rounded-xl border border-slate-200 p-1">
            <FilterButton
              active={filter === "all"}
              onClick={() => setFilter("all")}
            >
              Toutes ({notifications.length})
            </FilterButton>
            <FilterButton
              active={filter === "unread"}
              onClick={() => setFilter("unread")}
            >
              Non lues ({unreadNotificationCount})
            </FilterButton>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void refresh()}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${status === "loading" ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              Actualiser
            </button>
            {unreadNotificationCount > 0 && (
              <button
                type="button"
                onClick={() => void markAllNotificationsRead()}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-emerald-900 px-4 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <CheckCheck className="h-4 w-4" aria-hidden="true" />
                Tout marquer comme lu
              </button>
            )}
          </div>
        </div>
      </Panel>

      {status === "error" && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      {status === "error" && !notifications.length ? (
        <Panel>
          <p className="py-8 text-center text-sm text-slate-600">Les notifications n’ont pas pu être chargées.</p>
        </Panel>
      ) : status === "loading" && !notifications.length ? (
        <Panel>
          <p className="flex items-center justify-center gap-2 py-8 text-sm text-slate-500">
            <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
            Chargement des notifications
          </p>
        </Panel>
      ) : visible.length ? (
        <div className="space-y-3">
          {visible.map((notification) => (
            <article
              key={notification.id}
              className={`rounded-2xl border p-5 sm:p-6 ${notification.read ? "border-slate-200 bg-white" : "border-[var(--heritia-green)]/20 bg-[var(--heritia-green-soft)]/45"}`}
            >
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--heritia-green-soft)]/70 text-[var(--heritia-green-ink)]">
                  <Bell className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-semibold text-[var(--heritia-blue)]">
                        {notification.title}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        {notification.institutionName
                          ?? notification.actorName
                          ?? "HERITIA"}
                        {" · "}
                        {new Date(notification.createdAt).toLocaleString("fr-CD")}
                      </p>
                    </div>
                    {!notification.read && (
                      <button
                        type="button"
                        onClick={() => void markNotificationRead(notification.id)}
                        className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Marquer comme lue
                      </button>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    {notification.detail}
                  </p>
                  {notification.resourcePath && (
                    <Link
                      to={notification.resourcePath}
                      onClick={() => {
                        if (!notification.read) {
                          void markNotificationRead(notification.id);
                        }
                      }}
                      className="mt-4 inline-flex text-sm font-bold text-emerald-800 hover:underline"
                    >
                      Ouvrir l'élément concerné
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Panel>
          <div className="py-8 text-center">
            <Bell className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
            <h2 className="mt-3 font-semibold text-slate-900">
              {filter === "unread"
                ? "Aucune notification non lue"
                : "Aucune notification"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
              Les informations de votre établissement et les changements de
              statut apparaîtront ici.
            </p>
          </div>
        </Panel>
      )}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${active ? "bg-[var(--heritia-green-soft)] text-[var(--heritia-green-ink)]" : "text-slate-600 hover:bg-[var(--heritia-green-soft)]/40"}`}
    >
      {children}
    </button>
  );
}
