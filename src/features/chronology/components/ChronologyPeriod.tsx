import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Pause,
  Play,
  Square,
  Volume2,
} from "lucide-react";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";
import { useAssistedReading } from "@/features/explorer/hooks/useAssistedReading";
import { useAuth } from "@/shared/auth";
import { topicById } from "@/features/explorer/data/explorer-catalog";
import type { HistoricalPeriod } from "../types/chronology.types";
import { chronologyService } from "../services/chronology.service";

interface ChronologyPeriodProps {
  period: HistoricalPeriod;
  previous?: HistoricalPeriod;
  next?: HistoricalPeriod;
}

export function ChronologyPeriod({
  period,
  previous,
  next,
}: ChronologyPeriodProps) {
  const { setGuardianOpen } = useNavbar();
  const { isAuthenticated } = useAuth();
  const reading = useAssistedReading(chronologyService.readingText(period));

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:gap-16">
        <section aria-labelledby="period-context-title">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            Contexte de période
          </p>
          <h2
            id="period-context-title"
            className="mt-4 text-3xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-4xl"
          >
            {period.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            {period.description}
          </p>
          <div className="mt-8 border-l-2 border-emerald-700 pl-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
              Pour regarder cette période
            </p>
            <p className="mt-2 text-lg font-semibold leading-7 text-slate-800">
              {period.question}
            </p>
          </div>
          <p className="mt-7 text-xs leading-6 text-slate-500">
            Classification : {period.source.title}, rubrique{" "}
            {period.source.section}. Les dates et faits détaillés nécessitent
            des sources historiques distinctes.
          </p>
        </section>
        <aside className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Suivre les liens
          </p>
          <h3 className="mt-3 text-xl font-bold text-[var(--heritia-blue)]">
            D’autres portes sur cette époque
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Explorez les thèmes voisins. Ces liens éditoriaux ne constituent pas
            des relations historiques entre des entités précises.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {period.relatedExplorerTopicIds.map((id) => {
              const topic = topicById.get(id);
              return topic ? (
                <Link
                  key={id}
                  to={`/explorer/${topic.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  {topic.title} ↗
                </Link>
              ) : null;
            })}
          </div>
          <button
            type="button"
            onClick={() => setGuardianOpen(true)}
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <GuardianAvatar className="h-6 w-6" /> Poser une question au Gardien
          </button>
        </aside>
      </div>

      <section
        aria-labelledby="chronology-reading-title"
        className="mt-14 grid gap-10 border-y border-slate-200 bg-slate-50/60 py-10 lg:grid-cols-[1fr_0.8fr] lg:gap-16"
      >
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            <BookOpen className="h-4 w-4" /> Lecture libre
          </p>
          <h3
            id="chronology-reading-title"
            className="mt-4 text-2xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-3xl"
          >
            Lire les premiers repères
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-700">
            {period.description} {period.question}
          </p>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            Présentation issue de la navigation HERITIA. Il ne s’agit pas encore
            d’une fiche historique documentée.
          </p>
        </div>
        <div className="self-start border-l-2 border-emerald-700 pl-5">
          <p className="text-sm font-semibold text-slate-900">
            Lire seul ou être accompagné
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setGuardianOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-900 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <GuardianAvatar className="h-6 w-6" /> Demander au Gardien
            </button>
            {(reading.status === "idle" ||
              reading.status === "completed" ||
              reading.status === "error") && (
              <button
                type="button"
                onClick={reading.start}
                disabled={!reading.available}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-900/30 px-5 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Volume2 className="h-4 w-4" /> Lire avec le Gardien
              </button>
            )}
            {reading.status === "reading" && (
              <button
                type="button"
                onClick={reading.pause}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-900/30 px-5 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Pause className="h-4 w-4" /> Pause
              </button>
            )}
            {reading.status === "paused" && (
              <button
                type="button"
                onClick={reading.resume}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-900/30 px-5 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Play className="h-4 w-4" /> Reprendre
              </button>
            )}
            {(reading.status === "reading" ||
              reading.status === "paused" ||
              reading.status === "preparing") && (
              <button
                type="button"
                onClick={reading.stop}
                className="inline-flex min-h-11 items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Square className="h-3.5 w-3.5" /> Arrêter
              </button>
            )}
          </div>
          <p role="status" className="mt-3 text-xs text-slate-600">
            {reading.error ??
              (reading.available
                ? reading.status === "reading"
                  ? "Lecture en cours"
                  : reading.status === "paused"
                    ? "Lecture en pause"
                    : reading.status === "completed"
                      ? "Lecture terminée"
                      : "Lecture libre"
                : "Lecture vocale indisponible dans ce navigateur.")}
          </p>
        </div>
      </section>

      <div className="mt-14 grid gap-8 border-t border-slate-200 pt-10 lg:grid-cols-2">
        <section aria-labelledby="period-events-title">
          <h3
            id="period-events-title"
            className="mb-5 text-2xl font-bold tracking-tight text-slate-900"
          >
            Événements & transitions
          </h3>
          <EmptyState
            compact
            eyebrow="Sources attendues"
            title="Repères historiques à documenter"
            description="Les événements, leurs dates et leurs relations apparaîtront ici après vérification."
          />
        </section>
        <section aria-labelledby="period-stories-title">
          <h3
            id="period-stories-title"
            className="mb-5 text-2xl font-bold tracking-tight text-slate-900"
          >
            Récits & patrimoines
          </h3>
          <EmptyState
            compact
            eyebrow="Collection en préparation"
            title="Récits à relier à cette période"
            description="Chaque récit sera identifié selon sa nature et accompagné de sa provenance."
          />
        </section>
      </div>

      <div className="mt-10 rounded-3xl border border-slate-200 p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
          Approfondir
        </p>
        <h3 className="mt-3 text-xl font-bold text-slate-900">
          Tester mes connaissances
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
          Aucun quiz vérifié n’est encore associé à cette période. La lecture
          libre ne valide pas une étape et n’attribue pas de badge.
        </p>
        <Link
          to={isAuthenticated ? "/profile/passport" : "/auth/login"}
          className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          Passeport culturel →
        </Link>
      </div>

      <nav
        aria-label="Périodes voisines"
        className="mt-14 grid gap-3 border-t border-slate-200 pt-8 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            to={`/chronologie/${previous.slug}`}
            className="flex min-h-16 items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4 text-sm font-semibold text-slate-800 hover:border-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <ArrowLeft className="h-4 w-4 text-emerald-700" />{" "}
            <span>
              <span className="block text-xs font-medium text-slate-500">
                Précédemment
              </span>
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/chronologie/${next.slug}`}
            className="flex min-h-16 items-center justify-between gap-3 rounded-2xl border border-slate-200 px-5 py-4 text-sm font-semibold text-slate-800 hover:border-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <span>
              <span className="block text-xs font-medium text-slate-500">
                Ensuite
              </span>
              {next.title}
            </span>{" "}
            <ArrowRight className="h-4 w-4 text-emerald-700" />
          </Link>
        )}
      </nav>
    </div>
  );
}
