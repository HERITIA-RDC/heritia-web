import { ArrowLeft, Compass, X } from "lucide-react";

import { useState } from "react";
import { useExplorerContext } from "@/features/explorer/context/ExplorerContext";

import { cn } from "@/shared/utils/cn";

import { GuardianInput } from "./GuardianInput";

import { GuardianMessage, type GuardianMessageData } from "./GuardianMessage";

import { GuardianPopover } from "./GuardianPopover";

interface GuardianPanelProps {
  open: boolean;
  onClose: () => void;
}

type GuardianView = "welcome" | "chat";

export function GuardianPanel({ open, onClose }: GuardianPanelProps) {
  const { active } = useExplorerContext();
  const [view, setView] = useState<GuardianView>("welcome");

  const [query, setQuery] = useState("");

  const [messages, setMessages] = useState<GuardianMessageData[]>([
    {
      id: "welcome",
      role: "guardian",
      content:
        "Bienvenue, voyageur. Je suis l'Esprit Sage d'HERITIA. Pose-moi une question sur l'histoire, les peuples, les royaumes ou le patrimoine de la RDC.",
      timestamp: "Maintenant",
    },
  ]);

  function handleClose() {
    onClose();

    /*
     * On revient à l'accueil après la fermeture
     * afin que l'Esprit Sage puisse accueillir
     * le visiteur à chaque nouvelle ouverture.
     */
    window.setTimeout(() => {
      setView("welcome");
    }, 300);
  }

  function handleStartChat() {
    setView("chat");
  }

  function handleSuggestionSelect(prompt: string) {
    setQuery(prompt);
    setView("chat");
  }

  function handleSubmit() {
    const content = query.trim();

    if (!content) {
      return;
    }

    const userMessage: GuardianMessageData = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: "Maintenant",
    };

    setMessages((current) => [...current, userMessage]);

    setQuery("");

    // Conserver le contexte au moment de la question, même si la navigation change.
    // Aucune réponse historique n'est fabriquée sans base de connaissances validée.
    const contextAtQuestion = active;
    const journey = contextAtQuestion
      ? "environment" in contextAtQuestion
        ? "Musée"
        : "kind" in contextAtQuestion
          ? "Chronologie"
          : "Explorer"
      : "HERITIA";
    setMessages((current) => [
      ...current,
      {
        id: `guardian-${crypto.randomUUID()}`,
        role: "guardian",
        content: contextAtQuestion
          ? `Je garde le contexte « ${contextAtQuestion.topicTitle} »${contextAtQuestion.content ? ` et le texte « ${contextAtQuestion.content.title} »` : ""} pour cette question. Les réponses documentées ne sont pas encore disponibles. Vous pouvez continuer votre lecture dans ${journey}.`
          : "Les réponses documentées du Gardien ne sont pas encore disponibles. Vous pouvez continuer votre exploration.",
        timestamp: "Maintenant",
      },
    ]);
  }

  return (
    <div
      className={cn(
        `
        fixed

        right-6
        top-20

        z-70

        flex
        flex-col

        h-[min(720px,calc(100vh-5.5rem))]

        w-105
        max-w-[calc(100vw-2rem)]

        overflow-hidden

        rounded-3xl

        border
        border-slate-200/80

        bg-white/95

        shadow-[0_24px_80px_rgba(15,23,42,0.16)]

        backdrop-blur-2xl

        transition-all
        duration-300
        ease-out
        `,
        open
          ? `
            visible
            translate-y-0
            scale-100
            opacity-100
          `
          : `
            invisible
            translate-y-3
            scale-[0.98]
            opacity-0
          `,
      )}
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <header
        className="
          flex
          shrink-0
          items-center
          justify-between

          border-b
          border-slate-200/80

          bg-white/80

          px-5
          py-4
        "
      >
        <div className="flex min-w-0 items-center gap-3">
          {/* Back button */}
          {view === "chat" && (
            <button
              type="button"
              onClick={() => setView("welcome")}
              aria-label="Retour à l'accueil de l'Esprit Sage"
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center

                rounded-xl

                text-slate-400

                transition-all
                duration-200

                hover:bg-emerald-50
                hover:text-emerald-700

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-emerald-500
                focus-visible:ring-offset-2
              "
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}

          {/* Guardian icon */}
          <div
            className="
              relative

              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center

              rounded-xl

              bg-emerald-50

              text-emerald-700

              shadow-sm
            "
          >
            <Compass className="h-5 w-5" />

            {/* Online indicator */}
            <span
              className="
                absolute
                -bottom-0.5
                -right-0.5

                h-2.5
                w-2.5

                rounded-full

                border-2
                border-white

                bg-emerald-500
              "
              aria-label="En ligne"
            />
          </div>

          {/* Identity */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="
                  truncate

                  text-sm
                  font-bold

                  text-slate-800
                "
              >
                Esprit Sage
              </h2>
            </div>

            <p
              className="
                truncate

                text-xs

                text-slate-400
              "
            >
              {view === "chat" ? "Conversation" : "Guide culturel HERITIA"}
            </p>
          </div>
        </div>

        {/* Close */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fermer l'Esprit Sage"
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center

            rounded-xl

            text-slate-400

            transition-all
            duration-200

            hover:bg-slate-100
            hover:text-slate-700

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-emerald-500
            focus-visible:ring-offset-2
          "
        >
          <X className="h-4 w-4" />
        </button>
      </header>

      {/* =====================================================
          WELCOME VIEW

          Le contenu de présentation peut maintenant
          défiler indépendamment du header.
      ====================================================== */}

      {view === "welcome" && (
        <div
          className="
            guardian-scrollbar

            min-h-0
            flex-1

            overflow-x-hidden
            overflow-y-auto

            overscroll-contain

            scroll-smooth
          "
        >
          {active && (
            <div className="border-b border-emerald-100 bg-emerald-50 px-5 py-3 text-xs leading-5 text-emerald-900">
              <span className="font-bold">
                Sujet en cours : {active.topicTitle}
              </span>
              <span className="mt-1 block">
                {active.content
                  ? `Texte consulté : ${active.content.title}. Ce contexte accompagne votre question.`
                  : "Le Gardien conserve ce contexte pendant votre exploration."}
              </span>
            </div>
          )}
          <GuardianPopover
            onStartChat={handleStartChat}
            onSuggestionSelect={handleSuggestionSelect}
          />
        </div>
      )}

      {/* =====================================================
          CHAT VIEW
      ====================================================== */}

      {view === "chat" && (
        <>
          {/* Knowledge indicator */}
          <div
            className="
              flex
              shrink-0
              items-center
              gap-2

              border-b
              border-emerald-100

              bg-emerald-50/60

              px-5
              py-2.5

              text-xs
              font-medium

              text-emerald-700
            "
          >
            <Compass
              className="
                h-3.5
                w-3.5
                shrink-0
              "
            />

            <span className="truncate">
              {active
                ? `${active.topicTitle}${active.content ? ` · ${active.content.title}` : ""}`
                : "Explorez les connaissances de la mémoire congolaise"}
            </span>
          </div>

          {/* =================================================
              MESSAGES

              C'est cette zone qui possède le scroll.
          ================================================== */}

          <div
            className="
              guardian-scrollbar

              min-h-0
              flex-1

              overflow-x-hidden
              overflow-y-auto

              overscroll-contain

              scroll-smooth

              px-4
              py-5
            "
          >
            <div
              className="
                flex
                min-h-full
                flex-col
                gap-4
              "
            >
              {messages.map((message) => (
                <GuardianMessage key={message.id} message={message} />
              ))}
            </div>
          </div>

          {/* =================================================
              INPUT

              Toujours visible en bas.
          ================================================== */}

          <div
            className="
              shrink-0

              border-t
              border-slate-100

              bg-white/90

              backdrop-blur-xl
            "
          >
            <GuardianInput
              value={query}
              onChange={setQuery}
              onSubmit={handleSubmit}
            />
          </div>
        </>
      )}
    </div>
  );
}
