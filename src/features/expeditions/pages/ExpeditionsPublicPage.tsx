import { useContext, useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Compass,
  LockKeyhole,
  Map,
  Sparkles,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Expedition } from "../types/expeditions.types";
import { useExpeditions } from "../hooks/useExpeditions";
import { FragmentFrame } from "@/shared/components/progression/ProgressFragment";
import { ExpeditionImages } from "../components/ExpeditionImages";
import { Button } from "@/shared/components/ui/Button";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { useJourney } from "@/features/user/contexts/JourneyContext";
import { useAuth } from "@/shared/auth";
import { useGuardian } from "@/features/guardian/context/GuardianContext";
import { NavbarContext } from "@/shared/components/navigation/Navbar/navbar.context";
import { ContextNavigation } from "@/shared/components/navigation/ContextNavigation";
import { Loader } from "@/shared/components/feedback/Loader";

const nav = [
  ["Vue d’ensemble", "/expeditions"],
  ["Lieux historiques", "/expeditions/lieux-historiques"],
  ["Patrimoine naturel", "/expeditions/patrimoine-naturel"],
  ["Défis", "/expeditions/defis"],
  ["Badges", "/expeditions/badges"],
  ["Passeport", "/passeport"],
] as const;

function ExpeditionNavigation() {
  return (
    <ContextNavigation
      label="Navigation des expéditions"
      items={nav.map(([label, href], index) => ({
        label,
        href,
        end: index === 0,
      }))}
    />
  );
}

function ExpeditionCard({ expedition }: { expedition: Expedition }) {
  const journey = useJourney();
  const status = journey.expeditionStatus(expedition);
  const fragmentState = status === "completed" ? "unlocked" : "locked";
  return (
    <article
      className={`overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-sm ${expedition.featured ? "md:col-span-2 xl:col-span-2" : ""}`}
    >
      <FragmentFrame
        state={fragmentState}
        label={
          status === "completed"
            ? "Fragment déverrouillé"
            : "Fragment à découvrir"
        }
        className={expedition.featured ? "h-72" : "h-56"}
      >
        <ExpeditionImages images={expedition.images ?? (expedition.image ? [expedition.image] : [])} alt={expedition.imageAlt} className={`${expedition.featured ? "h-72" : "h-56"} w-full`} />
      </FragmentFrame>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-700">
            {expedition.theme}
          </p>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-600">
            {status === "locked"
              ? "À débloquer"
              : status === "completed"
                ? "Terminé"
                : status === "active"
                  ? "En cours"
                  : "Disponible"}
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-bold text-[var(--heritia-blue)]">
          {expedition.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          {expedition.summary}
        </p>
        <Link
          to={`/expeditions/parcours/${expedition.slug}`}
          className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-600"
        >
          Découvrir le parcours <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

function ExpeditionDetail({ expedition }: { expedition: Expedition }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const { isAuthenticated } = useAuth();
  const journey = useJourney();
  const guardian = useGuardian();
  const { setActive } = guardian;
  const navbar = useContext(NavbarContext);
  const status = journey.expeditionStatus(expedition);
  const completedSteps = expedition.steps.filter((step) =>
    journey.state.completedStepIds.includes(step.id),
  ).length;
  const currentStep = expedition.steps.find(
    (step) => !journey.state.completedStepIds.includes(step.id),
  );
  useEffect(() => {
    setActive({
      currentModule: "Expéditions",
      currentExpedition: {
        id: expedition.id,
        title: expedition.title,
        href: `/expeditions/parcours/${expedition.slug}`,
      },
      currentEntity: { id: expedition.id, title: expedition.title },
      currentStep: currentStep
        ? { id: currentStep.id, title: currentStep.title }
        : undefined,
      relatedEntities: expedition.relations.map((relation) => ({
        entity: { id: relation.id, title: relation.title, href: relation.href },
        relation: relation.label,
        nature: "editorial" as const,
      })),
      sourceReferences: expedition.sources.map((reference) => ({ reference })),
    });
    return () => setActive(null);
  }, [currentStep, expedition, setActive]);
  return (
    <>
      <ExpeditionNavigation />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          to="/expeditions"
          className="text-sm font-semibold text-emerald-800"
        >
          ← Toutes les expéditions
        </Link>
        <div className="mt-6 grid overflow-hidden rounded-[2rem] bg-[var(--heritia-blue)] text-white lg:grid-cols-[1.05fr_.95fr]">
          <div className="p-8 sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-emerald-300">
              {expedition.theme}
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
              {expedition.title}
            </h1>
            <p className="mt-5 max-w-2xl leading-8 text-emerald-50/85">
              {expedition.objective}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {isAuthenticated && status === "available" && (
                <Button
                  onClick={() => journey.startExpedition(expedition.id)}
                  leftIcon={<Compass className="h-4 w-4" />}
                >
                  Commencer
                </Button>
              )}
              {!isAuthenticated && (
                <Button asChild>
                  <Link to="/auth/login">Se connecter pour progresser</Link>
                </Button>
              )}
              <Button
                variant="ghost"
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => navbar?.setGuardianOpen(true)}
              >
                Lire avec le Gardien
              </Button>
            </div>
          </div>
          <ExpeditionImages images={expedition.images ?? (expedition.image ? [expedition.image] : [])} alt={expedition.imageAlt} className="h-full min-h-72 w-full" />
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_20rem]">
          <section>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-700">
                  Progression locale · {completedSteps} /{" "}
                  {expedition.steps.length} étapes
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[var(--heritia-blue)]">
                  Étapes du parcours
                </h2>
              </div>
              {status === "locked" && (
                <LockKeyhole className="text-[var(--heritia-memory-accent)]" />
              )}
            </div>
            <ol className="mt-6 space-y-4">
              {expedition.steps.map((step, index) => {
                const done = journey.state.completedStepIds.includes(step.id);
                return (
                  <li
                    key={step.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <div className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 font-bold text-emerald-800">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-[var(--heritia-blue)]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {step.description}
                        </p>
                        {step.content && <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-700">{step.content}</p>}
                        {step.task && <p className="mt-3 text-sm font-medium text-slate-800">Consigne : {step.task}</p>}
                        {step.quiz && isAuthenticated && status === "active" && !done && <label className="mt-3 block text-sm font-medium text-slate-800">{step.quiz}<input type="text" value={answers[step.id] ?? ""} onChange={(event) => setAnswers((current) => ({ ...current, [step.id]: event.target.value }))} maxLength={2000} className="mt-2 block w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Votre réponse" /></label>}
                        {step.attachments?.length ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {step.attachments.map((attachment) => (
                              <a key={attachment.id} href={attachment.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50">
                                {attachment.kind === "BOOK" ? "Livre" : attachment.kind === "VIDEO" ? "Vidéo" : attachment.kind === "IMAGE" ? "Image" : "Lien"} · {attachment.title}
                              </a>
                            ))}
                          </div>
                        ) : null}
                        {isAuthenticated && status === "active" && !done && (
                          <Button
                            size="sm"
                            className="mt-4"
                            onClick={() =>
                              journey.completeStep(expedition.id, step.id, answers[step.id])
                            }
                            disabled={Boolean(step.quiz && !answers[step.id]?.trim())}
                          >
                            Marquer comme découverte
                          </Button>
                        )}
                        {done && (
                          <p className="mt-3 text-sm font-semibold text-emerald-700">
                            Étape découverte
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
          <aside className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6">
            <h2 className="text-lg font-bold text-[var(--heritia-blue)]">
              Poursuivre dans HERITIA
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Ces liens éditoriaux restent accessibles, même si la progression
              est verrouillée.
            </p>
            <div className="mt-5 space-y-3">
              {expedition.relations.map((relation) => (
                <Link
                  key={relation.id}
                  to={relation.href}
                  className="flex items-center justify-between rounded-xl bg-white p-4 text-sm font-semibold text-slate-800 shadow-sm hover:text-emerald-800"
                >
                  {relation.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

export function ExpeditionsPublicPage() {
  const { expeditionSlug, sectionSlug } = useParams();
  const navigate = useNavigate();
  const { resource, reload } = useExpeditions();

  if (resource.status === "loading") {
    return <Loader label="Chargement des expéditions" />;
  }
  if (resource.status === "error") {
    return (
      <EmptyState
        title="Expéditions indisponibles"
        description={resource.message}
        action={{ label: "Réessayer", onClick: reload }}
      />
    );
  }
  if (resource.status === "empty") {
    return (
      <EmptyState
        title="Aucune expédition publiée"
        description="Les futurs chemins de découverte apparaîtront ici."
      />
    );
  }

  const { expeditions, sections, badges } = resource.data;
  const expedition = expeditions.find((item) => item.slug === expeditionSlug);
  if (expeditionSlug)
    return expedition ? (
      <ExpeditionDetail expedition={expedition} />
    ) : (
      <EmptyState
        title="Expédition introuvable"
        description="Ce parcours n’est pas disponible."
        action={{
          label: "Voir les expéditions",
          onClick: () => navigate("/expeditions"),
        }}
      />
    );
  const section = sections.find((item) => item.slug === sectionSlug);
  const visible = section
    ? expeditions.filter((item) => item.section === section.slug)
    : expeditions;
  if (sectionSlug && !section)
    return (
      <EmptyState
        title="Section introuvable"
        description="Cette catégorie d’expédition n’existe pas."
        action={{
          label: "Revenir aux expéditions",
          onClick: () => navigate("/expeditions"),
        }}
      />
    );
  return (
    <>
      <ExpeditionNavigation />
      <header className="relative isolate overflow-hidden bg-[var(--heritia-blue)] text-white">
        <div className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_70%_20%,#34d399,transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.25em] text-emerald-300">
              Explorer · relier · comprendre
            </p>
            <h1 className="mt-5 text-5xl font-black tracking-tight sm:text-7xl">
              {section?.label ?? "Expéditions"}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-50/85">
              {section?.description ??
                "Des parcours immersifs qui relient les ressources d’HERITIA sans fermer l’accès aux connaissances."}
            </p>
          </div>
          <div className="mt-10 flex gap-3 text-sm text-emerald-200">
            <Map className="h-5 w-5" />
            <span>
              {expeditions.length} parcours publié
              {expeditions.length > 1 ? "s" : ""} par HERITIA.
            </span>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {section?.slug === "badges" ? (
          <section>
            {badges.length ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {badges.map((badge) => (
                <article
                  key={badge.id}
                  className="rounded-2xl border border-slate-200 p-6"
                >
                  <Award className="h-6 w-6 text-emerald-700" />
                  <h2 className="mt-4 text-xl font-bold">{badge.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {badge.description}
                  </p>
                </article>
              ))}
              </div>
            ) : (
              <EmptyState
                icon={Award}
                title="Aucune distinction publiée"
                description="Les distinctions apparaîtront avec les récompenses des prochaines expéditions."
              />
            )}
            <Button asChild className="mt-8">
              <Link to="/profile/badges">Voir mes badges</Link>
            </Button>
          </section>
        ) : visible.length ? (
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((item) => (
              <ExpeditionCard key={item.id} expedition={item} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Sparkles}
            title={section?.emptyMessage ?? "Aucun parcours"}
            description="Revenez bientôt pour découvrir de nouveaux chemins."
          />
        )}
      </main>
    </>
  );
}
