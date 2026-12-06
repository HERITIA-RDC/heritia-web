import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { chronologyGuardianContext } from "@/features/guardian/services/guardian-context.service";
import { useLayoutEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, CalendarClock } from "lucide-react";
import chronologyIllustration from "@/assets/images/chronologie/chrono4.jpg";
import { useCriticalImages } from "@/shared/loading/useCriticalImages";
import { SafeImage } from "@/shared/components/media/SafeImage";
import { RoutePending } from "@/core/router/RoutePending";
import { useExplorerContext } from "@/features/explorer/context/ExplorerContext";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";
import { UnavailablePage } from "@/pages/Unavailable/UnavailablePage";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { useChronology } from "../hooks/useChronology";
import { chronologyService } from "../services/chronology.service";
import { ChronologyPeriod } from "../components/ChronologyPeriod";
import { ChronologyReference } from "../components/ChronologyReference";
import { ChronologyHeroVisual } from "../components/ChronologyHeroVisual";
import { ChronologyTimeline } from "../components/ChronologyTimeline";
import { ChronologyReferenceVisual } from "../components/ChronologyReferenceVisual";
import { ChronologyReferenceIndex } from "../components/ChronologyReferenceIndex";
import {
  chronologyFallbackMedia,
  periodMedia,
  referenceMedia,
} from "../data/chronology-media";
import "../chronology.css";

export function ChronologyDashboard() {
  const { resource, reload } = useChronology();
  const dataset = resource.status === "ready" ? resource.data : null;
  const historicalPeriods = dataset?.periods ?? [];
  const { periodSlug } = useParams();
  const activePeriod = dataset
    ? chronologyService.findPeriod(dataset, periodSlug)
    : undefined;
  const activeReference = dataset
    ? chronologyService.findReference(dataset, periodSlug)
    : undefined;
  const heroImage = activePeriod
    ? (periodMedia[activePeriod.id] ?? chronologyFallbackMedia).src
    : activeReference
      ? (referenceMedia[activeReference.id] ?? chronologyFallbackMedia).src
      : chronologyIllustration;
  const media = useCriticalImages(dataset ? [heroImage] : []);
  const activeIndex = activePeriod
    ? historicalPeriods.findIndex((period) => period.id === activePeriod.id)
    : -1;
  const { setActive } = useExplorerContext();
  const { setGuardianOpen } = useNavbar();
  const reducedMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    // Le Gardien partage le contexte affiché sans créer une seconde conversation.
    setActive(chronologyGuardianContext(activePeriod, activeReference));
    window.scrollTo(0, 0);
    if (activePeriod || activeReference)
      headingRef.current?.focus({ preventScroll: true });
    return () => setActive(null);
  }, [activePeriod, activeReference, setActive]);

  if (!dataset) {
    if (resource.status === "loading")
      return (
        <div className="min-h-[60vh]" aria-busy="true">
          <RoutePending label="Chargement de la Chronologie…" />
        </div>
      );
    return (
      <div
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12"
        role="status"
      >
        <EmptyState
          eyebrow="Chronologie"
          title={
            resource.status === "error"
              ? "Chronologie indisponible"
              : "Aucune période publiée"
          }
          description={
            resource.status === "error"
              ? resource.message
              : "Les données apparaîtront ici après publication par l’API HERITIA."
          }
          action={
            resource.status === "error"
              ? { label: "Réessayer", onClick: reload }
              : undefined
          }
        />
      </div>
    );
  }

  if (!media.ready)
    return (
      <div className="min-h-[60vh]" aria-busy="true">
        <RoutePending label="Chargement de la Chronologie…" />
      </div>
    );

  if (periodSlug && !activePeriod && !activeReference) {
    return (
      <UnavailablePage
        type="not-found"
        context="Chronologie"
        primaryAction={{ label: "Retour à la Chronologie", to: "/chronologie" }}
        secondaryAction={{ label: "Retour à l’accueil", to: "/" }}
      />
    );
  }

  return (
    <div className="chronology-scope min-w-0 overflow-x-clip bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:py-20">
          <div>
            {activePeriod || activeReference ? (
              <Link
                to="/chronologie"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <CalendarClock className="h-4 w-4" /> HERITIA RDC · Chronologie
              </Link>
            ) : (
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                <CalendarClock className="h-4 w-4" /> HERITIA RDC · Chronologie
              </p>
            )}
            <h1
              ref={headingRef}
              tabIndex={activePeriod || activeReference ? -1 : undefined}
              className="mt-6 max-w-3xl text-[clamp(2.55rem,6vw,5.25rem)] font-bold leading-[1.05] tracking-tight text-[var(--heritia-blue)] focus:outline-none"
            >
              {activePeriod?.title ??
                activeReference?.title ??
                "La mémoire traverse le temps."}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              {activePeriod?.question ??
                activeReference?.description ??
                "Des premières traces au présent, parcourez les périodes qui donnent forme à notre histoire. À chaque étape, d’autres questions s’ouvrent."}
            </p>
            <div
              className="mt-7 flex max-w-md items-center gap-2"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full border-2 border-[var(--chronicle-accent)]" />
              <span className="h-px flex-1 bg-[var(--chronicle-line)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--chronicle-accent)]" />
              <span className="h-px flex-1 bg-[var(--chronicle-line)]" />
              <span className="h-2 w-2 rounded-full border-2 border-[var(--chronicle-accent)]" />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#chronology-timeline-title"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                {activePeriod
                  ? "Voir ma place dans le temps"
                  : "Parcourir les périodes"}{" "}
                <ArrowDown className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setGuardianOpen(true)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-emerald-900/25 px-6 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <GuardianAvatar className="h-6 w-6" /> Avec le Gardien
              </button>
            </div>
          </div>
          {activePeriod ? (
            <ChronologyHeroVisual
              period={activePeriod}
              index={activeIndex}
              total={historicalPeriods.length}
              previous={historicalPeriods[activeIndex - 1]}
              next={historicalPeriods[activeIndex + 1]}
            />
          ) : activeReference ? (
            <ChronologyReferenceVisual reference={activeReference} />
          ) : (
            <figure className="relative min-h-72 overflow-hidden rounded-3xl border border-slate-200 bg-[var(--heritia-memory-wash)] sm:min-h-96 lg:min-h-120">
              <SafeImage
                src={chronologyIllustration}
                alt="Illustration symbolique d’une transmission entre générations"
                width="718"
                height="1276"
                className="absolute inset-y-0 right-0 h-full w-3/5 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--heritia-memory-wash)] via-[var(--heritia-memory-wash)]/90 to-transparent" />
              <div className="relative flex min-h-72 flex-col justify-between p-6 sm:min-h-96 sm:p-9 lg:min-h-120">
                <p className="max-w-44 text-xs font-bold uppercase tracking-[0.18em] text-[var(--chronicle-ink)]">
                  Parcours chronologique
                </p>
                <div>
                  <p className="text-5xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-6xl">
                    {String(historicalPeriods.length).padStart(2, "0")} repère
                    {historicalPeriods.length > 1 ? "s" : ""}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mt-4 flex max-w-48 items-center gap-1.5"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--chronicle-accent)]" />
                    <span className="h-px flex-1 bg-[var(--chronicle-accent)]" />
                    <span className="h-2 w-2 rounded-full border border-[var(--chronicle-accent)]" />
                  </div>
                  <figcaption className="mt-4 max-w-48 text-xs font-medium leading-5 text-slate-700">
                    Une image d’évocation, pas un document historique.
                  </figcaption>
                </div>
              </div>
            </figure>
          )}
        </div>
      </header>

      <ChronologyTimeline
        periods={historicalPeriods}
        activeId={activePeriod?.id}
      />

      {activePeriod ? (
        <motion.div
          key={activePeriod.id}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChronologyPeriod
            period={activePeriod}
            previous={historicalPeriods[activeIndex - 1]}
            next={historicalPeriods[activeIndex + 1]}
          />
        </motion.div>
      ) : activeReference ? (
        <ChronologyReference
          reference={activeReference}
          references={dataset.references}
        />
      ) : (
        <>
          <ChronologyReferenceIndex references={dataset.references} />
          {dataset.events.length > 0 && (
            <section className="mx-auto max-w-7xl border-t border-slate-200 px-5 py-14 sm:px-8 lg:px-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                Événements publiés
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {dataset.events.map((event) => (
                  <article key={event.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h2 className="text-lg font-bold text-[var(--heritia-blue)]">{event.title}</h2>
                    {event.dates.start && (
                      <time className="mt-2 block text-xs font-semibold text-emerald-700">
                        {event.dates.start}
                      </time>
                    )}
                    {event.description && (
                      <p className="mt-3 text-sm leading-7 text-slate-600">{event.description}</p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
          {historicalPeriods[0] && (
            <section className="mx-auto max-w-7xl border-t border-slate-200 px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Commencer le parcours
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-4xl">
              Une période conduit à la suivante. Les histoires, elles, se
              croisent.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600">
              Choisissez un repère dans la frise. Les récits, lieux et
              personnages seront reliés aux périodes lorsque les sources auront
              été vérifiées.
            </p>
            <Link
              to={`/chronologie/${historicalPeriods[0].slug}`}
              className="mt-7 inline-flex min-h-12 items-center rounded-full border border-emerald-900 px-6 py-3 text-sm font-bold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              Commencer par {historicalPeriods[0].title} →
            </Link>
            </section>
          )}
        </>
      )}
    </div>
  );
}
