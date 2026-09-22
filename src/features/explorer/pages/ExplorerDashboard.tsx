import { useEffect, useLayoutEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, Compass, Search } from "lucide-react";
import peopleImage from "@/assets/images/people.jpg";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { RoutePending } from "@/core/router/RoutePending";
import { useCriticalImages } from "@/shared/loading/useCriticalImages";
import { SafeImage } from "@/shared/components/media/SafeImage";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";
import { UnavailablePage } from "@/pages/Unavailable/UnavailablePage";
import { ContextualDashboard } from "../components/ContextualDashboard";
import { ExplorerNavigation } from "../components/ExplorerNavigation";
import { useExplorerContext } from "../context/ExplorerContext";
import { topicById } from "../data/explorer-catalog";
import { explorerCriticalImages } from "../data/explorer-critical-images";
import { useExplorerTopics } from "../hooks/useExplorerTopics";
import { CultureSection } from "../modules/culture/CultureSection";
import { HeritageSection } from "../modules/heritage/HeritageSection";
import { HistorySection } from "../modules/history/HistorySection";
import { KingdomsSection } from "../modules/kingdoms/KingdomsSection";
import { LanguagesSection } from "../modules/languages/LanguagesSection";
import { NatureSection } from "../modules/nature/NatureSection";
import { PeoplesSection } from "../modules/peoples/PeoplesSection";
import { TerritoriesSection } from "../modules/territories/TerritoriesSection";
import { explorerService } from "../services/explorer.service";
import { explorerContentService } from "../services/explorer-content.service";
import type { ExplorerTopic } from "../types/explorer.types";

function ExplorerHeader({ topic }: { topic?: ExplorerTopic }) {
  const { setSearchOpen, setGuardianOpen } = useNavbar();
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Le domaine choisi dans la Navbar commence toujours au début du dashboard.
    window.scrollTo(0, 0);
    if (topic) titleRef.current?.focus({ preventScroll: true });
  }, [topic]);

  if (topic) {
    return (
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20 lg:px-12 lg:pb-16">
          <div>
            <Link
              to="/explorer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Compass className="h-4 w-4" /> Explorer · {topic.group}
            </Link>
            <h1
              ref={titleRef}
              tabIndex={-1}
              className="mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.06] tracking-tight text-emerald-950 focus:outline-none"
            >
              {topic.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {topic.description}
            </p>
          </div>
          <div className="border-l-2 border-emerald-700 pl-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Une question pour commencer
            </p>
            <p className="mt-3 text-lg font-semibold leading-7 text-slate-800">
              {topic.questions[0]}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Search className="h-4 w-4" /> Rechercher
              </button>
              <button
                type="button"
                onClick={() => setGuardianOpen(true)}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Compass className="h-4 w-4" /> Gardien
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 pt-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
            <Compass className="h-4 w-4" /> HERITIA RDC · Explorer
          </p>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.6rem,6vw,5.5rem)] font-bold leading-[1.04] tracking-tight text-emerald-950">
            Chaque chemin ouvre une mémoire.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Histoire, peuples, territoires, cultures et nature : entrez par ce
            qui vous intrigue, puis suivez les liens entre les sujets.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <Search className="h-4 w-4" /> Chercher un sujet
            </button>
            <button
              type="button"
              onClick={() => setGuardianOpen(true)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-emerald-900/25 px-6 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <Compass className="h-4 w-4" /> Avec le Gardien
            </button>
          </div>
        </div>
        <div className="relative min-h-72 overflow-hidden rounded-3xl bg-emerald-950 sm:min-h-96 lg:min-h-120">
          <SafeImage
            src={peopleImage}
            alt="Silhouettes réunies au coucher du soleil"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/55 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 max-w-xs text-sm font-semibold leading-6 text-white sm:bottom-9 sm:left-9">
            Des chemins différents, une mémoire à transmettre.
          </p>
        </div>
      </div>
    </header>
  );
}

export function ExplorerDashboard() {
  const { topicSlug } = useParams();
  const navigate = useNavigate();
  const { setActive } = useExplorerContext();
  const resource = useExplorerTopics();
  const selected = topicSlug ? explorerService.findTopic(topicSlug) : undefined;
  const media = useCriticalImages(explorerCriticalImages(selected?.id));

  useLayoutEffect(() => {
    // Le Gardien reçoit le sujet avant l'affichage du nouveau contexte.
    const introduction = selected
      ? explorerContentService.introduction(selected)
      : null;
    setActive(
      selected
        ? {
            domain: selected.domain,
            topicId: selected.id,
            topicTitle: selected.title,
            relatedTopicIds: selected.relatedTopicIds,
            source: selected.source,
            content: introduction
              ? {
                  id: introduction.id,
                  title: introduction.title,
                  kind: introduction.kind,
                  text: explorerContentService.readingText(introduction),
                }
              : undefined,
          }
        : null,
    );
    return () => setActive(null);
  }, [selected, setActive]);

  const select = (id: string) => {
    const topic = topicById.get(id);
    if (topic) navigate(`/explorer/${topic.slug}`);
  };

  if (resource.status === "ready" && topicSlug && !selected) {
    return (
      <UnavailablePage
        type="not-found"
        context="Explorer"
        primaryAction={{ label: "Retourner à Explorer", to: "/explorer" }}
        secondaryAction={{ label: "Retour à l’accueil", to: "/" }}
      />
    );
  }

  if (
    resource.status === "loading" ||
    (resource.status === "ready" && !media.ready)
  ) {
    return (
      <div className="min-h-[60vh]" aria-busy="true">
        <RoutePending label="Préparation d’Explorer…" />
      </div>
    );
  }

  return (
    <div className="min-w-0 overflow-x-clip bg-white text-slate-900">
      <ExplorerHeader topic={selected} />
      {resource.status === "error" && (
        <div
          role="alert"
          className="mx-auto max-w-7xl px-5 py-16 text-slate-700"
        >
          <p>{resource.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 font-semibold text-emerald-800 underline"
          >
            Réessayer
          </button>
        </div>
      )}
      {resource.status === "empty" && (
        <div className="mx-auto max-w-7xl px-5 py-16">
          <EmptyState
            eyebrow="Explorer"
            title="Aucun chemin disponible"
            description="Les thèmes d’exploration seront bientôt accessibles."
            compact
          />
        </div>
      )}
      {resource.status === "ready" && (
        <>
          <ExplorerNavigation topics={resource.data} activeId={selected?.id} />
          {selected && (
            <ContextualDashboard topic={selected} onSelect={select} />
          )}
          {!topicSlug && (
            <>
              <HistorySection onSelect={select} />
              <KingdomsSection onSelect={select} />
              <PeoplesSection onSelect={select} />
              <LanguagesSection onSelect={select} />
              <TerritoriesSection onSelect={select} />
              <CultureSection onSelect={select} />
              <HeritageSection onSelect={select} />
              <NatureSection onSelect={select} />
              <section className="border-t border-slate-200 bg-white px-5 py-16 sm:px-8 sm:py-20">
                <div className="mx-auto flex max-w-7xl flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                      Continuer le voyage
                    </p>
                    <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
                      De la découverte à l’expérience
                    </h2>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
                      Les expéditions proposent des étapes distinctes de la
                      lecture libre. Votre Passeport conserve les étapes
                      validées.
                    </p>
                  </div>
                  <Link
                    to="/profile/expeditions"
                    className="inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-full border border-emerald-900 px-5 py-3 text-sm font-bold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    Voir les expéditions <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </section>
            </>
          )}
        </>
      )}
    </div>
  );
}
