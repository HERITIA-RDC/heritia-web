import { useState } from "react";
import { ArrowRight, BookOpen, Compass, MessageSquareQuote, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { useGuardian } from "@/features/guardian/context/GuardianContext";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";

const SUGGESTED_PROMPTS = [
  {
    topic: "Royaumes",
    badge: "bg-blue-950/80 text-blue-300 border-blue-800/60",
    question: "Racontez-moi l'apogée du Royaume Kongo et la capitale Mbanza Kongo",
  },
  {
    topic: "Patrimoine Naturel",
    badge: "bg-slate-800 text-slate-300 border-slate-700",
    question: "Quelles sont les espèces endémiques et la géographie des Parcs des Virunga ?",
  },
  {
    topic: "Musique & Rumba",
    badge: "bg-blue-950/80 text-blue-300 border-blue-800/60",
    question: "Comment la rumba congolaise a-t-elle été classée au patrimoine mondial de l'UNESCO ?",
  },
  {
    topic: "Histoire des Sciences",
    badge: "bg-slate-800 text-slate-300 border-slate-700",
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
      aria-label="Accès au Gardien Numérique"
      className="relative mx-auto mt-6 w-[90%] max-w-7xl lg:w-[82%] xl:w-[80%]"
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0c1f2e] p-6 text-white sm:p-9 lg:p-11">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left Column: Heading and presentation */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>Intelligence Culturelle · Sources Contrôlées</span>
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Interrogez la mémoire vivante de la RDC
            </h2>

            <p className="mt-3.5 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              Le <strong className="font-semibold text-white">{identity.name}</strong> est votre guide
              documentaire. Adossé aux archives du Musée National et aux travaux des historiens,
              il répond à vos questions historiques, géographiques et linguistiques en citant rigoureusement ses sources.
            </p>

            {/* Quick Input Bar */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder="Posez une question sur un royaume, un peuple, une tradition..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder-slate-400 transition-all focus:border-blue-500 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <span>Interroger</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-400" aria-hidden="true" />
                Compagnon actif · Aucune affabulation historique
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-blue-400" />
                Indexé sur le fonds HERITIA
              </span>
            </div>
          </div>

          {/* Right Column: Curated starter questions */}
          <div className="rounded-xl border border-slate-800 bg-[#07131e] p-5 sm:p-6">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <GuardianAvatar className="h-10 w-10 border border-blue-500/30 bg-slate-900" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-[#0c1f2e] bg-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                    Questions suggérées
                  </p>
                  <p className="text-xs text-slate-400">
                    Cliquez sur une interrogation pour explorer
                  </p>
                </div>
              </div>
              <Compass className="h-5 w-5 text-blue-400" aria-hidden="true" />
            </div>

            <div className="mt-4 space-y-2.5">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt.question}
                  type="button"
                  onClick={() => handleLaunchQuestion(prompt.question)}
                  className="group flex w-full items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-left transition-all hover:border-blue-600/70 hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-blue-400 transition-transform group-hover:scale-105" />
                  <div className="flex-1 min-w-0">
                    <span className={`inline-block mb-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${prompt.badge}`}>
                      {prompt.topic}
                    </span>
                    <p className="text-xs font-medium leading-relaxed text-slate-200 group-hover:text-white">
                      « {prompt.question} »
                    </p>
                  </div>
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-blue-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
