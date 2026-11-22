import { useState } from "react";
import { ArrowRight, Compass, MessageSquareQuote, Sparkles, Wand2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { useGuardian } from "@/features/guardian/context/GuardianContext";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";

const SUGGESTED_PROMPTS = [
  {
    topic: "Royaumes",
    badge: "bg-amber-100 text-amber-900 border-amber-300/60",
    question: "Racontez-moi l'apogée du Royaume Kongo et la vie à Mbanza Kongo",
  },
  {
    topic: "Biodiversité",
    badge: "bg-emerald-100 text-emerald-900 border-emerald-300/60",
    question: "Quelles sont les merveilles et les espèces uniques du Parc des Virunga ?",
  },
  {
    topic: "Culture & Rumba",
    badge: "bg-purple-100 text-purple-900 border-purple-300/60",
    question: "D'où vient la rumba congolaise et sa portée patrimoniale à l'UNESCO ?",
  },
  {
    topic: "Origines & Sciences",
    badge: "bg-blue-100 text-blue-900 border-blue-300/60",
    question: "Que révèle le bâton d'Ishango sur les premières mathématiques africaines ?",
  },
] as const;

export function HomeGuardianTeaser() {
  const navigate = useNavigate();
  const [customQuery, setCustomQuery] = useState("");
  const { identity } = useGuardian();
  
  // useNavbar can be safely wrapped in case of standalone contexts
  let setGuardianOpen: ((open: boolean) => void) | undefined;
  try {
    const navbar = useNavbar();
    setGuardianOpen = navbar.setGuardianOpen;
  } catch {
    setGuardianOpen = undefined;
  }

  const handleLaunchQuestion = (promptText: string) => {
    if (setGuardianOpen) {
      setGuardianOpen(true);
    } else {
      navigate("/guardian", { state: { initialPrompt: promptText } });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) return;
    handleLaunchQuestion(customQuery.trim());
    setCustomQuery("");
  };

  return (
    <section
      aria-label="Accès au Gardien Numérique"
      className="relative mx-auto mt-6 w-[90%] max-w-7xl lg:w-[82%] xl:w-[80%]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-emerald-900/15 bg-gradient-to-br from-[#0c312a] via-[#123e35] to-[#1a4f44] p-6 text-white shadow-[0_20px_50px_-20px_rgba(4,47,38,0.5)] sm:p-9 lg:p-12">
        {/* Subtle decorative background light elements */}
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Left Column: Heading and presentation */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-900/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>Intelligence Culturelle · Guide Immersif</span>
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              À vos côtés pour explorer la mémoire congolaise
            </h2>

            <p className="mt-3.5 max-w-xl text-sm leading-6 text-emerald-100/85 sm:text-base sm:leading-7">
              Rencontrez le <strong className="font-semibold text-amber-200">{identity.name}</strong>,
              votre compagnon interactif. Enraciné dans les sources vérifiées d'HERITIA, il éclaire vos interrogations,
              relie les récits entre eux et vous guide à travers cinq millénaires de patrimoine.
            </p>

            {/* Quick Input Bar */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder="Posez une question sur un royaume, un peuple, un objet..."
                  className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder-emerald-200/60 backdrop-blur-md transition-all focus:border-amber-300 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-amber-300/30"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3 text-sm font-bold text-emerald-950 shadow-md transition-all hover:-translate-y-0.5 hover:from-amber-300 hover:to-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <span>Interroger</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-emerald-200/70">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                Gardien actif · Sources académiques vérifiées
              </span>
              <span>·</span>
              <span>Accessible sans prérequis</span>
            </div>
          </div>

          {/* Right Column: Interactive Starter Prompts */}
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <GuardianAvatar className="h-10 w-10 border-2 border-emerald-300/40 bg-emerald-900 shadow-md" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#123e35] bg-emerald-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Suggestions d'exploration
                  </p>
                  <p className="text-xs text-emerald-100/70">
                    Cliquez sur une question pour débuter
                  </p>
                </div>
              </div>
              <Compass className="h-5 w-5 text-emerald-300/60" aria-hidden="true" />
            </div>

            <div className="mt-4 space-y-2.5">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt.question}
                  type="button"
                  onClick={() => handleLaunchQuestion(prompt.question)}
                  className="group flex w-full items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-amber-300/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-amber-300 transition-transform group-hover:scale-110" />
                  <div className="flex-1 min-w-0">
                    <span className={`inline-block mb-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${prompt.badge}`}>
                      {prompt.topic}
                    </span>
                    <p className="text-xs font-medium leading-relaxed text-white/90 group-hover:text-amber-100">
                      « {prompt.question} »
                    </p>
                  </div>
                  <Wand2 className="mt-1 h-3.5 w-3.5 shrink-0 text-white/40 opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-amber-300" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
