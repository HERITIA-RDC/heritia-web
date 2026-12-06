import {
  ArrowLeft,
  Building2,
  Inbox,
  MailOpen,
  MessageSquare,
  Plus,
  RefreshCw,
  Send,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";

import { useAuth } from "@/shared/auth";
import type { PlayerMessage } from "@/shared/player/player-communications.types";
import { usePlayerCommunications } from "../communications/PlayerCommunicationsContext";
import { PageHeading, Panel } from "../components/UserParts";

export function MessagesPage() {
  const { user, playerOverview } = useAuth();
  const {
    conversations,
    unreadMessageCount,
    status,
    error,
    refresh,
    markConversationRead,
    sendMessage,
  } = usePlayerCommunications();
  const [selectedThreadId, setSelectedThreadId] = useState<string>();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [mobileThreadOpen, setMobileThreadOpen] = useState(false);
  const [isComposingNew, setIsComposingNew] = useState(false);
  const [folder, setFolder] = useState<"inbox" | "sent" | "unread">("inbox");

  const visibleConversations = useMemo(() => conversations.filter((conversation) => {
    if (folder === "unread") return conversation.unreadCount > 0;
    if (folder === "sent") return conversation.messages.some((message) => message.sender.id === user?.id);
    return conversation.messages.some((message) => message.sender.id !== user?.id);
  }), [conversations, folder, user?.id]);

  const activeThreadId = visibleConversations.some(
    (conversation) => conversation.threadId === selectedThreadId,
  )
    ? selectedThreadId
    : visibleConversations[0]?.threadId;
  const selected = useMemo(
    () => isComposingNew ? undefined : visibleConversations.find(
      (conversation) => conversation.threadId === activeThreadId,
    ),
    [activeThreadId, visibleConversations, isComposingNew],
  );
  const institution = playerOverview?.affiliation.institution;
  const canStartConversation = Boolean(
    institution
    && playerOverview?.affiliation.status !== "REVOKED",
  );

  useEffect(() => {
    if (selected?.unreadCount && (mobileThreadOpen || window.matchMedia("(min-width: 1024px)").matches)) {
      void markConversationRead(selected.threadId);
    }
  }, [markConversationRead, mobileThreadOpen, selected]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSendError("");

    const normalizedBody = body.trim();
    const normalizedSubject = selected?.subject ?? subject.trim();

    if (!normalizedSubject || !normalizedBody) {
      setSendError("Le sujet et le message sont obligatoires.");
      return;
    }

    if (!selected && !institution?.id) {
      setSendError(
        "Une affiliation institutionnelle active est nécessaire pour démarrer cette conversation.",
      );
      return;
    }

    setSending(true);

    try {
      await sendMessage({
        threadId: selected?.threadId,
        parentMessageId: selected?.messages.at(-1)?.id,
        subject: normalizedSubject,
        body: normalizedBody,
        institutionId: selected ? undefined : institution?.id,
      });
      setBody("");
      setSubject("");
      setIsComposingNew(false);
      setSelectedThreadId(undefined);
      setFolder("sent");
    } catch (cause) {
      setSendError(
        cause instanceof Error
          ? cause.message
          : "Le message n'a pas pu être envoyé.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-w-0 space-y-6">
      <PageHeading
        eyebrow="Communication institutionnelle"
        title="Messages"
        description="Échangez avec votre établissement dans des conversations officielles, persistantes et rattachées à votre compte."
      />

      {status === "error" && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void refresh()}
            className="inline-flex min-h-9 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-3 text-xs font-semibold"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Réessayer
          </button>
        </div>
      )}

      <div className="grid h-[max(23rem,calc(100dvh-14rem))] max-h-[52rem] min-w-0 grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-[minmax(250px,0.38fr)_minmax(0,1fr)]">
        <aside className={`${mobileThreadOpen ? "hidden" : "flex"} min-h-0 min-w-0 flex-col border-b border-slate-200 lg:flex lg:border-b-0 lg:border-r`}>
          <nav aria-label="Dossiers de messagerie" className="grid shrink-0 grid-cols-2 gap-1 border-b border-[var(--heritia-blue-line)] p-2 sm:grid-cols-3 lg:grid-cols-1">
            {([
              { id: "inbox" as const, label: "Boîte de réception", icon: Inbox, count: conversations.filter((item) => item.messages.some((message) => message.sender.id !== user?.id)).length },
              { id: "sent" as const, label: "Messages envoyés", icon: Send, count: conversations.filter((item) => item.messages.some((message) => message.sender.id === user?.id)).length },
              { id: "unread" as const, label: "Non lus", icon: MailOpen, count: conversations.filter((item) => item.unreadCount > 0).length },
            ]).map(({ id, label, icon: Icon, count }) => <button key={id} type="button" onClick={() => { setFolder(id); setSelectedThreadId(undefined); }} aria-current={folder === id ? "page" : undefined} className={`inline-flex min-h-10 min-w-0 items-center gap-1.5 rounded-lg px-2 text-left text-xs font-semibold transition-colors sm:px-3 ${id === "unread" ? "col-span-2 sm:col-span-1" : ""} ${folder === id ? "bg-[var(--heritia-blue-wash)] text-[var(--heritia-blue)]" : "text-[var(--heritia-blue-soft)] hover:bg-[var(--heritia-blue-wash)]/50"}`}><Icon className="size-4 shrink-0" aria-hidden="true" /><span className="min-w-0 flex-1 truncate sm:hidden">{id === "inbox" ? "Réception" : id === "sent" ? "Envoyés" : "Non lus"}</span><span className="hidden min-w-0 flex-1 truncate sm:inline">{label}</span><span className="shrink-0 tabular-nums">{count}</span></button>)}
          </nav>
          <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-4">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-[var(--heritia-blue)]">
                Conversations
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {unreadMessageCount} message{unreadMessageCount === 1 ? "" : "s"} non lu{unreadMessageCount === 1 ? "" : "s"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void refresh()}
              aria-label="Actualiser les messages"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${status === "loading" ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {canStartConversation && (
            <div className="shrink-0 border-b border-slate-100 px-4 py-3">
              <button
                type="button"
                onClick={() => { setIsComposingNew(true); setMobileThreadOpen(true); setSendError(""); }}
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-[var(--heritia-green)] px-3 text-sm font-semibold text-white hover:bg-[var(--heritia-green-hover)]"
              >
                <Plus className="size-4" aria-hidden="true" />
                Nouvelle conversation
              </button>
            </div>
          )}

          {status === "loading" && !conversations.length ? (
            <p role="status" className="px-4 py-10 text-center text-sm text-slate-500">Chargement des conversations…</p>
          ) : status === "error" && !conversations.length ? (
            <p className="px-4 py-10 text-center text-sm text-slate-500">Les conversations n’ont pas pu être chargées.</p>
          ) : visibleConversations.length ? (
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {visibleConversations.map((conversation) => (
                <button
                  key={conversation.threadId}
                  type="button"
                  onClick={() => { setSelectedThreadId(conversation.threadId); setIsComposingNew(false); setMobileThreadOpen(true); setSendError(""); }}
                  className={`block w-full min-w-0 border-b border-slate-100 px-4 py-4 text-left transition ${selected?.threadId === conversation.threadId ? "bg-[var(--heritia-blue-wash)]" : "hover:bg-[var(--heritia-blue-wash)]/40"}`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <strong className="min-w-0 flex-1 truncate text-sm text-slate-900">
                      {conversation.subject}
                    </strong>
                    {conversation.unreadCount > 0 && (
                      <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-[var(--heritia-blue)] px-1 text-[10px] font-bold text-white">
                        {conversation.unreadCount}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block truncate text-xs text-slate-500">
                    {conversation.institutionName
                      ?? conversation.participants.find(
                        (participant) => participant.id !== user?.id,
                      )?.name
                      ?? "HERITIA"}
                  </span>
                  <span className="mt-2 block text-[11px] text-slate-400">
                    {new Date(conversation.updatedAt).toLocaleString("fr-CD")}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-4 py-10 text-center">
              <MessageSquare
                className="mx-auto h-6 w-6 text-slate-400"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-semibold text-slate-900">
                Aucune conversation
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Les échanges avec votre établissement apparaîtront ici.
              </p>
            </div>
          )}
        </aside>

        <section className={`${mobileThreadOpen ? "flex" : "hidden"} min-h-0 min-w-0 flex-col lg:flex`}>
          <header className="min-w-0 shrink-0 border-b border-slate-100 px-4 py-3 sm:px-5 sm:py-4">
            <button type="button" onClick={() => setMobileThreadOpen(false)} className="mb-3 inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-[var(--heritia-green)] lg:hidden"><ArrowLeft className="size-4" />Conversations</button>
            <h2 className="break-words font-semibold text-[var(--heritia-blue)] [overflow-wrap:anywhere]">
              {selected?.subject
                ?? (canStartConversation
                  ? `Écrire à ${institution?.name}`
                  : "Communication institutionnelle")}
            </h2>
            <p className="mt-1 break-words text-xs text-slate-500 [overflow-wrap:anywhere]">
              {selected?.institutionName
                ?? institution?.name
                ?? "Aucun établissement actif n'est relié à ce compte."}
            </p>
          </header>

          <div className="min-h-0 min-w-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-slate-50/60 p-3 sm:p-5">
            {selected?.messages.length ? (
              selected.messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  own={message.sender.id === user?.id}
                />
              ))
            ) : (
              <div className="flex h-full min-h-48 items-center justify-center text-center">
                <div>
                  <Building2
                    className="mx-auto h-7 w-7 text-slate-400"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-semibold text-slate-900">
                    {canStartConversation
                      ? "Commencer une conversation officielle"
                      : "Aucune conversation à afficher"}
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
                    {canStartConversation
                      ? "Votre message sera transmis aux administrateurs autorisés de votre établissement."
                      : "Une affiliation active permettra de communiquer avec votre établissement."}
                  </p>
                </div>
              </div>
            )}
          </div>

          {(selected || canStartConversation) && (
            <form onSubmit={submit} className="max-h-[50dvh] min-w-0 shrink-0 overflow-y-auto border-t border-slate-200 p-3 overscroll-contain sm:p-5 lg:max-h-none lg:overflow-visible">
              {!selected && (
                <label className="block min-w-0 text-sm font-medium text-slate-700">
                  Sujet
                  <input
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    maxLength={140}
                    className="mt-2 min-h-11 w-full min-w-0 rounded-xl border border-slate-300 px-4 text-sm outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                  />
                </label>
              )}
              <label className={`block min-w-0 text-sm font-medium text-slate-700 ${selected ? "" : "mt-4"}`}>
                {selected ? "Répondre dans cette conversation" : "Message"}
                <textarea
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  maxLength={4000}
                  rows={4}
                  className="mt-2 w-full min-w-0 resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm leading-6 outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                />
              </label>
              {sendError && (
                <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                  {sendError}
                </p>
              )}
              <div className="mt-3 flex justify-end">
                <button
                  disabled={sending}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-900 px-5 text-sm font-bold text-white hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {sending ? "Envoi en cours" : "Envoyer"}
                </button>
              </div>
            </form>
          )}
        </section>
      </div>

      <Panel>
        <p className="flex items-start gap-3 text-sm leading-6 text-slate-600">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800"
            aria-hidden="true"
          />
          Ces échanges sont officiels, persistants et limités aux participants
          autorisés. Les administrateurs d'une autre institution ne peuvent pas
          consulter cette conversation.
        </p>
      </Panel>
    </div>
  );
}

function MessageBubble({
  message,
  own,
}: {
  message: PlayerMessage;
  own: boolean;
}) {
  const Icon = message.sender.kind === "PLAYER"
    ? UserRound
    : message.sender.kind === "HERITIA_ADMIN"
      ? ShieldCheck
      : Building2;

  return (
    <article className={`flex ${own ? "justify-end" : "justify-start"}`}>
      <div className={`min-w-0 max-w-full sm:max-w-[76%] ${own ? "order-2" : ""}`}>
        <div className={`flex min-w-0 flex-wrap items-center gap-x-2 text-[11px] text-slate-500 ${own ? "justify-end" : ""}`}>
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="min-w-0 [overflow-wrap:anywhere]">{own ? "Vous" : message.sender.name}</span>
          <span>·</span>
          <span>{participantLabel(message.sender.kind)}</span>
        </div>
        <div className={`mt-1.5 whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 [overflow-wrap:anywhere] ${own ? "rounded-br-md border border-[var(--heritia-blue)]/15 bg-[var(--heritia-blue)]/85 text-white" : "rounded-bl-md border border-slate-200 bg-white text-slate-800"}`}>
          {message.body}
        </div>
        <p className={`mt-1 text-[10px] text-slate-400 ${own ? "text-right" : ""}`}>
          {new Date(message.createdAt).toLocaleString("fr-CD")}
          {own && message.readAt ? " · Lu" : ""}
        </p>
      </div>
    </article>
  );
}

function participantLabel(kind: PlayerMessage["sender"]["kind"]) {
  if (kind === "PLAYER") return "Joueur";
  if (kind === "HERITIA_ADMIN") return "Administration HERITIA";
  return "Établissement";
}
