import { MuseumRecord } from "../components/MuseumRecord";
import type { HistoricalPeriod } from "@/features/chronology/types/chronology.types";
import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { museumGuardianContext } from "@/features/guardian/services/guardian-context.service";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Archive,
  ArrowRight,
  Box,
  CalendarDays,
  Gem,
  Images,
  Landmark,
  Layers3,
  Library,
  Newspaper,
  Palette,
  Route,
  Search,
  type LucideIcon,
} from "lucide-react";
import { EmptyState } from "@/shared/components/feedback";
import { RoutePending } from "@/core/router/RoutePending";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";
import { useExplorerContext } from "@/features/explorer/context/ExplorerContext";
import { UnavailablePage } from "@/pages/Unavailable/UnavailablePage";
import {
  museumSectionById,
  type MuseumSectionDefinition,
} from "../data/museum-catalog";
import { useMuseum } from "../hooks/useMuseum";
import type { MuseumSectionId, MuseumSnapshot } from "../types/museum.types";
import { MuseumNavigation } from "../components/MuseumNavigation";
import { Object3DBoundary } from "../components/Object3DBoundary";

const iconMap: Record<MuseumSectionDefinition["icon"], LucideIcon> = {
  layers: Layers3,
  gem: Gem,
  landmark: Landmark,
  gallery: Images,
  route: Route,
  archive: Archive,
  palette: Palette,
  calendar: CalendarDays,
  newspaper: Newspaper,
  library: Library,
};

function sectionItems(section: MuseumSectionId, data: MuseumSnapshot) {
  if (section === "collections") return data.collections;
  if (section === "objets" || section === "arts") return data.objects;
  if (section === "institutions") return data.institutions;
  if (section === "expositions") return data.exhibitions;
  if (section === "visites") return data.tours;
  if (section === "archives" || section === "bibliotheque")
    return data.archives;
  if (section === "evenements") return data.events;
  return data.news;
}

function MuseumHero() {
  const { setSearchOpen, setGuardianOpen } = useNavbar();
  return (
    <header className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-12 lg:py-20">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-[var(--heritia-museum-accent)]">
            <Landmark className="h-4 w-4" /> HERITIA RDC · Musée
          </p>
          <h1 className="mt-6 max-w-xl text-[clamp(2.7rem,6vw,5.4rem)] font-bold leading-[1.02] tracking-tight text-[var(--heritia-blue)]">
            Entrez dans les collections.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Approchez les objets par leur matière, leur provenance et les
            relations qui les replacent dans une mémoire documentée.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/musee/collections"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--heritia-museum-accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--heritia-museum-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heritia-museum-accent)] focus-visible:ring-offset-2"
            >
              Explorer les collections <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--heritia-museum-line)] px-6 py-3 text-sm font-semibold text-[var(--heritia-museum-ink)] hover:bg-[var(--heritia-museum-wash)]"
            >
              <Search className="h-4 w-4" /> Rechercher
            </button>
            <button
              type="button"
              onClick={() => setGuardianOpen(true)}
              className="inline-flex min-h-12 items-center gap-2 px-3 text-sm font-semibold text-emerald-800 hover:underline"
            >
              <GuardianAvatar className="h-6 w-6" /> Interroger le Gardien
            </button>
          </div>
        </div>
        <Object3DBoundary />
      </div>
    </header>
  );
}

function MuseumOverview() {
  const featured = [
    "collections",
    "expositions",
    "archives",
  ] as MuseumSectionId[];
  return (
    <>
      <MuseumHero />
      <section className="border-t border-slate-200 bg-[var(--heritia-museum-wash)]/45 px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[var(--heritia-museum-accent)]">
            Trois portes d’entrée
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-4xl">
            Observer, relier, transmettre.
          </h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[var(--heritia-museum-line)] bg-[var(--heritia-museum-line)] md:grid-cols-3">
            {featured.map((id, index) => {
              const section = museumSectionById.get(id)!;
              const Icon = iconMap[section.icon];
              return (
                <Link
                  key={id}
                  to={`/musee/${id}`}
                  className="group bg-white p-6 transition hover:bg-[var(--heritia-museum-wash)] sm:p-8"
                >
                  <span className="text-xs font-bold text-[var(--heritia-museum-accent)]">
                    0{index + 1}
                  </span>
                  <Icon
                    className="mt-10 h-6 w-6 text-[var(--heritia-museum-accent)]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 text-xl font-semibold text-[var(--heritia-blue)]">
                    {section.label}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {section.shortDescription}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--heritia-museum-ink)]">
                    Entrer{" "}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[var(--heritia-museum-accent)]">
              Provenance avant présentation
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--heritia-blue)]">
              Deux origines de données clairement séparées.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-600">
              HERITIA distingue sa documentation structurée des données fournies
              par une institution. Aucun musée n’est présenté comme partenaire
              sans statut explicite.
            </p>
          </div>
          <div className="divide-y divide-[var(--heritia-museum-line)] rounded-2xl border border-[var(--heritia-museum-line)]">
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-800">
                HERITIA Documentation
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Connaissances structurées, relations, références et vérification
                documentaire.
              </p>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--heritia-museum-accent)]">
                Données d’institution
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Collections, objets, expositions, modèles et informations de
                visite fournis avec leurs droits.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function MuseumSectionView({
  section,
  data,
}: {
  section: MuseumSectionDefinition;
  data: MuseumSnapshot;
}) {
  const navigate = useNavigate();
  const { setSearchOpen, setGuardianOpen } = useNavbar();
  const Icon = iconMap[section.icon];
  const items = sectionItems(section.id, data);
  const unavailable = section.availability === "under-development";
  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <Link
        to="/musee"
        className="text-xs font-bold uppercase tracking-[.16em] text-[var(--heritia-museum-accent)] hover:underline"
      >
        ← Musée
      </Link>
      <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--heritia-museum-wash)] text-[var(--heritia-museum-accent)]">
            <Icon className="h-6 w-6" />
          </span>
          <h1
            tabIndex={-1}
            className="mt-6 text-4xl font-bold tracking-tight text-[var(--heritia-blue)] outline-none sm:text-5xl"
          >
            {section.label}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
            {section.shortDescription}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSearchOpen(true)}
            className="rounded-full border border-[var(--heritia-museum-line)] px-5 py-3 text-sm font-semibold text-[var(--heritia-museum-ink)] hover:bg-[var(--heritia-museum-wash)]"
          >
            <Search className="mr-2 inline h-4 w-4" />
            Rechercher
          </button>
          <button
            onClick={() => setGuardianOpen(true)}
            className="rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
          >
            <GuardianAvatar className="h-6 w-6" />
            Gardien
          </button>
        </div>
      </div>
      <div className="mt-12 rounded-2xl border border-[var(--heritia-museum-line)] bg-white">
        {unavailable ? (
          <EmptyState
            icon={Box}
            eyebrow="EN DÉVELOPPEMENT"
            title={`${section.label} en préparation`}
            description="L’interface et son service sont prévus, mais cette fonctionnalité n’est pas encore développée."
          />
        ) : items.length === 0 ? (
          <EmptyState
            icon={Icon}
            eyebrow="AUCUNE DONNÉE VALIDÉE"
            title={`Aucun contenu disponible dans ${section.label.toLowerCase()}`}
            description="Le service Musée est prêt à recevoir les contenus issus de heritia-docs ou d’une institution identifiée. Aucune donnée de démonstration n’est inventée."
            action={{
              label: "Découvrir une autre section",
              onClick: () => navigate("/musee"),
            }}
          />
        ) : (
          <ul className="divide-y divide-slate-200">
            {items.map((item) => (
              <li key={item.id} className="p-5 text-sm text-slate-900">
                {section.id === "objets" || section.id === "collections" ? (
                  <Link
                    className="font-semibold text-[var(--heritia-museum-ink)] hover:underline"
                    to={`/musee/${section.id}/${encodeURIComponent(item.id)}`}
                  >
                    {"title" in item ? item.title : item.name} ↗
                  </Link>
                ) : "title" in item ? (
                  item.title
                ) : (
                  item.name
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

export function MuseumDashboard() {
  const { sectionId, recordId } = useParams();
  const { resource, reload } = useMuseum();
  const { setActive } = useExplorerContext();
  const data =
    resource.status === "ready" || resource.status === "empty"
      ? resource.data
      : undefined;
  const object =
    sectionId === "objets"
      ? data?.objects.find((item) => item.id === recordId)
      : undefined;
  const collection =
    sectionId === "collections"
      ? data?.collections.find((item) => item.id === recordId)
      : undefined;
  const [periods, setPeriods] = useState<HistoricalPeriod[]>([]);
  useEffect(() => {
    if (!object?.periodId && !collection?.periodIds.length) return;
    let cancelled = false;
    import("@/features/chronology/services/chronology.service")
      .then(({ chronologyService }) => chronologyService.getDataset())
      .then((dataset) => {
        if (!cancelled) setPeriods(dataset.periods);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [object, collection]);
  const selected = sectionId
    ? museumSectionById.get(sectionId as MuseumSectionId)
    : undefined;
  const titleRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const title = selected?.label ?? "Musée";
    setActive(
      museumGuardianContext(
        { id: selected?.id ?? "museum", title },
        data,
        object,
        collection,
        periods,
      ),
    );
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
    return () => setActive(null);
  }, [selected, setActive, data, object, collection, periods]);

  if (sectionId && !selected)
    return (
      <UnavailablePage
        type="not-found"
        context="Musée"
        primaryAction={{ label: "Retour au Musée", to: "/musee" }}
      />
    );
  if (resource.status === "loading")
    return (
      <div className="min-h-[60vh]" aria-busy="true">
        <RoutePending label="Ouverture du Musée…" />
      </div>
    );
  if (resource.status === "error")
    return (
      <main className="mx-auto min-h-[60vh] max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <EmptyState
          eyebrow="Musée"
          title="Le Musée ne peut pas être ouvert"
          description={resource.message}
          action={{ label: "Réessayer", onClick: reload }}
        />
      </main>
    );
  if (recordId && !object && !collection)
    return (
      <UnavailablePage
        type="not-found"
        context="Musée"
        primaryAction={{ label: "Retour au Musée", to: "/musee" }}
      />
    );
  return (
    <div
      ref={titleRef}
      tabIndex={-1}
      className="min-w-0 overflow-x-clip bg-white outline-none"
    >
      <MuseumNavigation activeId={selected?.id} />
      {object || collection ? (
        <MuseumRecord
          object={object}
          collection={collection}
          data={resource.data}
        />
      ) : selected ? (
        <MuseumSectionView section={selected} data={resource.data} />
      ) : (
        <MuseumOverview />
      )}
    </div>
  );
}
