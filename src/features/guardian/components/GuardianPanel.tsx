import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRight, Settings2, X } from "lucide-react";
import { useGuardian } from "../context/GuardianContext";
import { GuardianAvatar } from "./GuardianAvatar";
import {
  GuardianContextView,
  GuardianConnections,
  GuardianSources,
} from "./GuardianContextView";
import { GuardianSettings } from "./GuardianSettings";
import { GuardianNarrator } from "./GuardianNarrator";
import { GuardianInput } from "@/shared/components/navigation/Navbar/Guardian/GuardianInput";
import { guardianService } from "../services/guardian.service";
import type { GuardianContext } from "../types/guardian.types";

type View =
  | "presence"
  | "conversation"
  | "context"
  | "connections"
  | "sources"
  | "narration"
  | "settings";
const views: { id: View; label: string }[] = [
  { id: "presence", label: "Avec vous" },
  { id: "conversation", label: "Conversation" },
  { id: "context", label: "Contexte" },
  { id: "connections", label: "Connexions" },
  { id: "sources", label: "Sources" },
];
function routeContext(path: string): GuardianContext {
  const module: GuardianContext["currentModule"] = path.startsWith("/explorer")
    ? "Explorer"
    : path.startsWith("/chronologie")
      ? "Chronologie"
      : path.startsWith("/musee")
        ? "Musée"
        : path.includes("passport") || path.includes("passeport")
          ? "Passeport"
          : path.includes("expeditions")
            ? "Expéditions"
            : path.includes("profile") || path.includes("profil")
              ? "Profil"
              : "HERITIA";
  return { currentModule: module, relatedEntities: [], sourceReferences: [] };
}

export function GuardianPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const {
    active,
    identity,
    profile,
    preferences,
    conversation,
    setConversation,
  } = useGuardian();
  const { pathname } = useLocation();
  const context = active ?? routeContext(pathname);
  const [view, setView] = useState<View>("presence");
  const [query, setQuery] = useState("");
  const [pending, setPending] = useState(false);
  const request = useRef<AbortController | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    opener.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    return () => request.current?.abort();
  }, []);
  useEffect(() => {
    if (view === "conversation")
      bottom.current?.scrollIntoView({ block: "nearest" });
  }, [conversation.messages.length, view]);

  async function submit(question = query) {
    if (!question.trim() || request.current) return;
    const snapshot = structuredClone(context);
    const controller = new AbortController();
    request.current = controller;
    setView("conversation");
    setQuery("");
    setPending(true);
    setConversation((current) => ({
      messages: [
        ...current.messages,
        {
          id: crypto.randomUUID(),
          role: "user",
          content: question.trim(),
          context: snapshot,
          sources: [],
        },
      ],
    }));
    try {
      const response = await guardianService.answer(
        question.trim(),
        snapshot,
        controller.signal,
      );
      if (!controller.signal.aborted)
        setConversation((current) => ({
          messages: [
            ...current.messages,
            {
              id: crypto.randomUUID(),
              role: "guardian",
              context: snapshot,
              ...response,
            },
          ],
        }));
    } catch {
      if (!controller.signal.aborted)
        setConversation((current) => ({
          messages: [
            ...current.messages,
            {
              id: crypto.randomUUID(),
              role: "guardian",
              context: snapshot,
              content: "Votre question n’a pas pu être traitée. Réessayez.",
              sources: [],
              status: "error",
            },
          ],
        }));
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }
  const questions = [
    ...(context.currentEntity
      ? [`Que puis-je découvrir sur « ${context.currentEntity.title} » ?`]
      : []),
    ...(context.questions ?? []),
    ...(context.relatedEntities.length
      ? ["Quels liens puis-je suivre depuis ce sujet ?"]
      : []),
  ].slice(0, 3);
  const accent =
    context.currentModule === "Musée"
      ? "var(--heritia-museum-accent)"
      : context.currentModule === "Chronologie"
        ? "var(--heritia-memory-accent)"
        : "var(--heritia-green-hover)";

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-80 bg-slate-950/30 backdrop-blur-[2px]" />
        <Dialog.Popup
          initialFocus={closeButton}
          finalFocus={opener}
          className="fixed inset-y-0 right-0 z-90 flex w-full min-w-0 flex-col overflow-hidden bg-white text-slate-900 shadow-2xl outline-none sm:inset-y-3 sm:right-3 sm:w-[min(34rem,calc(100vw-1.5rem))] sm:rounded-3xl"
          style={{ height: "calc(100dvh - var(--guardian-panel-gap, 0px))" }}
        >
          <header className="shrink-0 border-b border-slate-200 bg-gradient-to-br from-emerald-50/80 via-white to-white p-4 sm:p-6">
            <div className="flex items-start gap-3">
              <GuardianAvatar className="h-14 w-14 sm:h-16 sm:w-16" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-800">
                  Une présence à vos côtés
                </p>
                <Dialog.Title className="mt-1 text-lg font-semibold leading-tight sm:text-xl">
                  {identity.name}
                </Dialog.Title>
                <p className="mt-1 text-xs text-slate-600">{profile.name}</p>
              </div>
              <button
                type="button"
                aria-label="Paramètres du Gardien"
                aria-pressed={view === "settings"}
                onClick={() =>
                  setView(view === "settings" ? "presence" : "settings")
                }
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-emerald-50"
              >
                <Settings2 className="h-4 w-4" />
              </button>
              <Dialog.Close
                ref={closeButton}
                aria-label="Fermer le Gardien"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </Dialog.Close>
            </div>
            <Dialog.Description className="sr-only">
              Accompagnement contextuel, lecture, connexions, sources et
              préférences du Gardien.
            </Dialog.Description>
            <p
              aria-live="polite"
              className="mt-4 border-l-2 pl-3 text-xs leading-6"
              style={{ borderColor: accent, color: accent }}
            >
              {context.currentModule}
              {context.currentEntity
                ? ` · ${context.currentEntity.title}`
                : " · Choisissez un sujet pour commencer"}
            </p>
          </header>
          <nav
            aria-label="Vues du Gardien"
            className="flex shrink-0 gap-1 overflow-x-auto border-b border-slate-200 px-3 py-2"
          >
            {views.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                aria-current={view === item.id ? "page" : undefined}
                className={`min-h-10 shrink-0 rounded-full px-3 text-xs font-semibold ${view === item.id ? "bg-emerald-900 text-white" : "text-slate-600 hover:bg-emerald-50"}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 [overflow-wrap:anywhere] sm:p-6">
            {view === "settings" && <GuardianSettings />}
            {view === "context" && <GuardianContextView context={context} />}
            {view === "connections" && (
              <GuardianConnections context={context} onNavigate={onClose} />
            )}
            {view === "sources" && (
              <GuardianSources sources={context.sourceReferences} />
            )}
            {view === "narration" &&
              preferences.narration &&
              context.currentReading && (
                <GuardianNarrator
                  key={`${context.currentModule}-${context.currentReading.id}`}
                  reading={context.currentReading}
                />
              )}
            {view === "narration" &&
              (!preferences.narration || !context.currentReading) && (
                <p className="text-sm leading-7 text-slate-600">
                  {preferences.narration
                    ? "Aucun texte n’est disponible pour ce contexte."
                    : "La lecture accompagnée est désactivée dans vos paramètres."}
                </p>
              )}
            {view === "presence" && (
              <div className="space-y-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-800">
                    Votre fil d’exploration
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight text-[var(--heritia-blue)]">
                    {context.currentEntity?.title ??
                      "Chaque découverte ouvre un chemin."}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Retrouvez les repères de votre visite, prenez le temps de
                    lire et suivez les liens disponibles.
                  </p>
                </div>
                <div className="divide-y divide-emerald-100 rounded-2xl border border-emerald-100 bg-emerald-50/30">
                  {preferences.narration && context.currentReading && (
                    <button
                      onClick={() => setView("narration")}
                      className="flex min-h-16 w-full items-center justify-between gap-3 p-4 text-left text-sm font-semibold text-emerald-900"
                    >
                      Lire avec le Gardien{" "}
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </button>
                  )}
                  <button
                    onClick={() => setView("context")}
                    className="flex min-h-16 w-full items-center justify-between gap-3 p-4 text-left text-sm font-semibold text-emerald-900"
                  >
                    Comprendre le contexte{" "}
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                  {preferences.recommendations &&
                    context.relatedEntities.length > 0 && (
                      <button
                        onClick={() => setView("connections")}
                        className="flex min-h-16 w-full items-center justify-between gap-3 p-4 text-left text-sm font-semibold text-emerald-900"
                      >
                        {context.relatedEntities.length} pistes pour poursuivre{" "}
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </button>
                    )}
                </div>
                {preferences.suggestions && questions.length > 0 && (
                  <section>
                    <h4 className="text-sm font-semibold">
                      Une question pour avancer
                    </h4>
                    <div className="mt-3 space-y-2">
                      {questions.map((question) => (
                        <button
                          key={question}
                          disabled={pending}
                          onClick={() => void submit(question)}
                          className="block w-full rounded-xl border border-slate-200 p-3 text-left text-sm leading-6 text-slate-700 hover:border-emerald-500 hover:bg-emerald-50"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </section>
                )}
                {preferences.learningPrompts && context.currentReading && (
                  <aside className="border-l-2 border-[var(--heritia-memory-accent)] pl-4 text-sm leading-7 text-slate-700">
                    En lisant « {context.currentReading.title} », quel repère
                    aimeriez-vous mieux comprendre ?
                  </aside>
                )}
                <p className="text-xs leading-6 text-slate-500">
                  Les réponses documentées aux questions seront disponibles
                  lorsque les connaissances et leurs sources auront été reliées
                  au Gardien.
                </p>
              </div>
            )}
            {view === "conversation" && (
              <section aria-label="Conversation" className="space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[var(--heritia-blue)]">
                    Le fil de vos questions
                  </h3>
                  {conversation.messages.length > 0 && (
                    <button
                      disabled={pending}
                      onClick={() => setConversation({ messages: [] })}
                      className="min-h-10 text-xs text-slate-500 underline"
                    >
                      Effacer
                    </button>
                  )}
                </div>
                {!conversation.messages.length && (
                  <p className="text-sm leading-7 text-slate-600">
                    Posez une question depuis le sujet que vous explorez. Le
                    contexte de chaque question restera visible ici.
                  </p>
                )}
                <div
                  role="log"
                  aria-live="polite"
                  aria-relevant="additions"
                  className="space-y-5"
                >
                  {conversation.messages.map((message) => (
                    <article
                      key={message.id}
                      className={`rounded-2xl p-4 ${message.role === "user" ? "border border-slate-200 bg-slate-50" : "border-l-2 border-emerald-700 bg-emerald-50/40"}`}
                    >
                      <div className="flex items-center gap-2">
                        {message.role === "guardian" && (
                          <GuardianAvatar className="h-6 w-6" />
                        )}
                        <p className="text-xs font-semibold text-emerald-900">
                          {message.role === "user" ? "Vous" : "Le Gardien"}
                        </p>
                      </div>
                      <p className="mt-2 text-[11px] text-slate-500">
                        {message.context.currentModule}
                        {message.context.currentEntity
                          ? ` · ${message.context.currentEntity.title}`
                          : ""}
                      </p>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-7">
                        {message.content}
                      </p>
                      {message.sources.length > 0 && (
                        <details className="mt-3">
                          <summary className="cursor-pointer text-xs font-semibold">
                            Sources de cette réponse
                          </summary>
                          <GuardianSources sources={message.sources} />
                        </details>
                      )}
                    </article>
                  ))}
                </div>
                {pending && (
                  <p role="status" className="text-sm text-slate-600">
                    Votre question est en cours…
                  </p>
                )}
                <div ref={bottom} />
                <p className="text-xs text-slate-500">
                  Conversation temporaire, conservée pendant cette session.
                </p>
              </section>
            )}
          </div>
          {view !== "settings" && (
            <div className="shrink-0 pb-[env(safe-area-inset-bottom)]">
              <GuardianInput
                value={query}
                onChange={setQuery}
                onSubmit={() => void submit()}
                disabled={pending}
              />
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
