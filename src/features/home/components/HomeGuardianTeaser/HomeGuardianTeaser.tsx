import { useState } from "react";
import { ArrowRight, BookOpen, MessageSquareQuote } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { useGuardian } from "@/features/guardian/context/GuardianContext";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";

const SUGGESTED_PROMPTS = [
  {
    topic: "Royaumes",
    question: "Racontez-moi l'apogée du Royaume Kongo et la capitale Mbanza Kongo",
  },
  {
    topic: "Patrimoine Naturel",
    question: "Quelles sont les espèces endémiques et la géographie des Parcs des Virunga ?",
  },
  {
    topic: "Musique & Rumba",
    question: "Comment la rumba congolaise a-t-elle été classée au patrimoine mondial de l'UNESCO ?",
  },
  {
    topic: "Histoire des Sciences",
    question: "Que révèle le bâton d'Ishango sur les premières connaissances mathématiques ?",
  },
] as const;

export function HomeGuardianTeaser() {
  const navigate = useNavigate();
  const [customQuery, setCustomQuery] = useState("");
  const { identity } = useGuardian();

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
      data-scroll-reveal="fade-in"
      aria-label="Accès au Gardien Numérique"
      className="relative mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[var(--heritia-blue)] bg-[var(--heritia-blue)] p-6 text-white sm:p-8 lg:p-10">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left Column: Heading and presentation */}
          <div data-scroll-reveal="fade-right">
            <div className="text-sm font-medium text-white/75">
              <span>Le Gardien de la mémoire</span>
            </div>

            <h2 className="mt-4 text-2xl font-medium text-white sm:text-3xl lg:text-4xl">
              Interrogez la mémoire vivante de la RDC
            </h2>

            <p className="mt-3.5 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              <strong className="font-medium text-white">{identity.name}</strong> vous accompagne dans la découverte des récits, des lieux et des traditions de la RDC.
            </p>

            {/* Quick Input Bar */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder="Posez une question sur le patrimoine congolais"
                  className="min-h-11 w-full rounded-lg border border-white/20 bg-[var(--heritia-blue-deep)] px-4 py-3 text-sm text-white placeholder-white/60 focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[var(--heritia-blue)] transition-colors hover:bg-[var(--heritia-blue-wash)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Interroger</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-4 flex items-center gap-2 text-xs text-white/70">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Explorez les contenus disponibles dans HERITIA
            </div>
          </div>

          {/* Right Column: Curated starter questions */}
          <div data-scroll-reveal="fade-left" className="rounded-xl border border-white/15 bg-white/5 p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <GuardianAvatar className="h-10 w-10" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    Questions suggérées
                  </p>
                  <p className="text-xs text-slate-400">
                    Cliquez sur une interrogation pour explorer
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt.question}
                  type="button"
                  onClick={() => handleLaunchQuestion(prompt.question)}
                  className="group flex min-h-11 w-full items-start gap-3 rounded-lg border border-white/15 bg-white/5 p-3 text-left transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-white/75" />
                  <div className="flex-1 min-w-0">
                    <span className="mb-1 inline-block text-xs text-white/75">
                      {prompt.topic}
                    </span>
                    <p className="text-xs font-medium leading-relaxed text-slate-200 group-hover:text-white">
                      « {prompt.question} »
                    </p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-white/75" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
