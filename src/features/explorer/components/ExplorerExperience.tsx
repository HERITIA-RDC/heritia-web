import { useLayoutEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Compass, Pause, Play, Square, Volume2 } from "lucide-react";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { useAuth } from "@/shared/auth";
import { useJourney } from "@/features/user/contexts/JourneyContext";
import { journeyExpeditions } from "@/features/user/data/journey-catalog";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";
import { useExplorerContext } from "../context/ExplorerContext";
import { useAssistedReading } from "../hooks/useAssistedReading";
import { explorerContentService } from "../services/explorer-content.service";
import { explorerLearningService } from "../services/explorer-learning.service";
import type { ExplorerTopic } from "../types/explorer.types";

const expeditionByTopic: Record<string, string | undefined> = {
  history: "royaumes",
  kingdoms: "royaumes",
  languages: "langues",
  nature: "forets",
};

const readingLabels = {
  idle: "Lecture libre",
  preparing: "Préparation de la lecture…",
  reading: "Le Gardien lit ce texte",
  paused: "Lecture en pause",
  completed: "Lecture terminée",
  error: "Lecture indisponible",
};

const narrativeLabels = {
  historical: "Récit historique",
  story: "Récit",
  myth: "Mythe",
  "oral-tradition": "Tradition orale",
  testimony: "Témoignage",
};

export function ExplorerExperience({ topic }: { topic: ExplorerTopic }) {
  const { setGuardianOpen } = useNavbar();
  const { setActive } = useExplorerContext();
  const { isAuthenticated } = useAuth();
  const journey = useJourney();
  const [selectedContentId, setSelectedContentId] = useState<string | null>(
    null,
  );
  const introduction = useMemo(
    () => explorerContentService.introduction(topic),
    [topic],
  );
  const validatedContent = useMemo(
    () => explorerContentService.validatedForTopic(topic.id),
    [topic.id],
  );
  const content =
    validatedContent.find((item) => item.id === selectedContentId) ??
    introduction;
  const reading = useAssistedReading(
    explorerContentService.readingText(content),
  );
  const narratives = validatedContent.filter(
    (item) => item.kind === "narrative",
  );
  const learning = explorerLearningService.forTopic(topic.id);
  const expedition = journeyExpeditions.find(
    (item) => item.id === expeditionByTopic[topic.id],
  );

  useLayoutEffect(() => {
    setActive({
      domain: topic.domain,
      topicId: topic.id,
      topicTitle: topic.title,
      relatedTopicIds: topic.relatedTopicIds,
      source: topic.source,
      content: {
        id: content.id,
        title: content.title,
        kind: content.kind,
        text: explorerContentService.readingText(content),
      },
    });
  }, [content, setActive, topic]);

  function selectContent(id: string | null) {
    reading.stop();
    setSelectedContentId(id);
  }

  return (
    <section
      aria-labelledby="explorer-reading-title"
      className="border-y border-slate-200 bg-[#f8faf8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              <BookOpen className="h-4 w-4" aria-hidden="true" />{" "}
              {content.kind === "narrative"
                ? narrativeLabels[content.narrativeKind]
                : "Lecture libre"}
            </p>
            <h2
              id="explorer-reading-title"
              className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-emerald-950 sm:text-4xl"
            >
              {content.title}
            </h2>
            <div className="mt-7 max-w-2xl space-y-5 text-base leading-8 text-slate-700">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-slate-500">
              {content.kind === "orientation"
                ? "Présentation du thème issue de la navigation HERITIA. Les fiches documentaires et leurs sources détaillées seront ajoutées après validation."
                : `Source : ${content.source.title} · ${content.source.section}.`}
            </p>
            {content.kind !== "orientation" && (
              <button
                type="button"
                onClick={() => selectContent(null)}
                className="mt-4 text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                Revenir à la présentation du thème
              </button>
            )}
            <div className="mt-9 border-t border-slate-200 pt-6">
              <p className="text-sm font-semibold text-slate-900">
                Une question pendant votre lecture ?
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGuardianOpen(true)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-900 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" /> Demander au
                  Gardien
                </button>
                {reading.status === "idle" ||
                reading.status === "completed" ||
                reading.status === "error" ? (
                  <button
                    type="button"
                    onClick={reading.start}
                    disabled={!reading.available}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-900/30 px-5 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" /> Lire avec
                    le Gardien
                  </button>
                ) : (
                  <>
                    {reading.status === "reading" && (
                      <button
                        type="button"
                        onClick={reading.pause}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-900/30 px-5 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      >
                        <Pause className="h-4 w-4" aria-hidden="true" /> Pause
                      </button>
                    )}
                    {reading.status === "paused" && (
                      <button
                        type="button"
                        onClick={reading.resume}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-900/30 px-5 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      >
                        <Play className="h-4 w-4" aria-hidden="true" />{" "}
                        Reprendre
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={reading.stop}
                      className="inline-flex min-h-11 items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                    >
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                      Arrêter
                    </button>
                  </>
                )}
              </div>
              <p role="status" className="mt-3 text-xs text-slate-600">
                {reading.error ??
                  (reading.available
                    ? readingLabels[reading.status]
                    : "La lecture vocale dépend du navigateur utilisé.")}
              </p>
            </div>
          </div>
          <aside className="self-start border-l-2 border-emerald-700 pl-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Pistes pour approfondir
            </p>
            <ul className="mt-5 space-y-5 text-sm leading-6 text-slate-700">
              {topic.questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-5 text-slate-500">
              Le Gardien connaît le thème et ce texte lorsque vous l’ouvrez ici.
            </p>
          </aside>
        </div>
        <div className="mt-14 grid gap-6 border-t border-slate-200 pt-8 lg:grid-cols-2">
          {narratives.length === 0 ? (
            <EmptyState
              compact
              eyebrow="Récits & mémoires"
              title="Des voix à documenter"
              description="Les récits, mythes et témoignages apparaîtront ici avec leur nature et leurs sources clairement indiquées."
            />
          ) : (
            <div className="space-y-3">
              {narratives.map((narrative) => (
                <button
                  key={narrative.id}
                  type="button"
                  onClick={() => selectContent(narrative.id)}
                  aria-pressed={content.id === narrative.id}
                  className="block w-full rounded-2xl border border-slate-200 bg-white p-5 text-left hover:border-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <span className="block text-xs font-bold uppercase tracking-wider text-emerald-800">
                    {narrativeLabels[narrative.narrativeKind]}
                  </span>
                  <span className="mt-2 block text-lg font-semibold text-slate-900">
                    {narrative.title}
                  </span>
                  <span className="mt-2 block text-xs text-slate-500">
                    {narrative.source.title}
                  </span>
                </button>
              ))}
            </div>
          )}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Si vous souhaitez aller plus loin
            </p>
            <h3 className="mt-3 text-xl font-bold text-slate-900">
              Tester mes connaissances
            </h3>
            {learning.quiz.status === "unavailable" ? (
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Aucun quiz vérifié n’est encore lié à ce thème. Vous pouvez
                continuer à explorer librement.
              </p>
            ) : (
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {learning.quiz.ids.length} quiz associé
                {learning.quiz.ids.length > 1 ? "s" : ""} à ce thème.
              </p>
            )}
            {expedition && (
              <p className="mt-5 text-xs leading-5 text-slate-500">
                Parcours associé : {expedition.title}. Seules les étapes
                réellement validées contribuent au Passeport.
              </p>
            )}
            {isAuthenticated && (
              <p className="mt-3 text-xs text-slate-600">
                Votre parcours : {journey.completedCount} étape
                {journey.completedCount > 1 ? "s" : ""} terminée
                {journey.completedCount > 1 ? "s" : ""}.
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-bold text-emerald-800">
              <Link
                to={isAuthenticated ? "/profile/expeditions" : "/auth/login"}
                className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                Expéditions →
              </Link>
              <Link
                to={isAuthenticated ? "/profile/passport" : "/auth/login"}
                className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                Passeport culturel →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
