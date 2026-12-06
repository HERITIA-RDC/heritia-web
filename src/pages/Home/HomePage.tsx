import {
  ExplorationSection,
  FeaturedExpeditions,
  HeritiaStats,
  Hero,
  HomeGuardianTeaser,
  JoinAdventure,
  TimelineTeaser,
  heroCriticalImages,
} from "@/features/home";

import {
  WeeklyTreasure,
  type WeeklyTreasureData,
} from "@/shared/components/WeeklyTreasure/WeeklyTreasure";
import { useCriticalImages } from "@/shared/loading/useCriticalImages";
import { RoutePending } from "@/core/router/RoutePending";
import {
  useArticles,
  useFeaturedArticle,
  type ArticleSummary,
} from "@/features/articles";
import { getPublicHeritiaStats, getPublishedWeeklyTreasures, usesCentralContentApi, type PublicHeritiaStats, type PublicWeeklyTreasure } from "@/services/public-content.api";
import { formatTreasureDate, WEEKLY_TREASURE_ROTATION_MS, weeklyTreasureSlot } from "@/services/weekly-treasure-rotation";
import { useNavigate } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";

function toWeeklyTreasure(
  article: ArticleSummary | undefined,
): WeeklyTreasureData | undefined {
  if (!article?.coverImage) return undefined;
  const readingTime = article.readingTimeMinutes
    ? `${article.readingTimeMinutes} min de lecture`
    : "Lecture";

  return {
    id: article.id,
    title: article.title,
    description: article.excerpt,
    image: article.coverImage.src,
    category: { label: article.category.label },
    readingTime,
    summary: article.excerpt,
    quickInfo: [article.category.label, readingTime],
    href: `/articles/lire/${article.slug}`,
    featuredLabel: "Trésor de la semaine",
  };
}

function toPublishedWeeklyTreasure(treasure: PublicWeeklyTreasure): WeeklyTreasureData {
  const sourceDate = formatTreasureDate(treasure.sourceDate);
  return {
    id: treasure.id,
    title: treasure.title,
    description: treasure.description,
    image: treasure.imageUrl,
    category: { label: "Mémoire" },
    readingTime: `${Math.max(1, Math.ceil(treasure.story.split(/\s+/).length / 220))} min de lecture`,
    period: sourceDate,
    summary: treasure.description,
    quickInfo: [treasure.sourcePlace, sourceDate],
    href: `/articles/lire/${treasure.slug}`,
    featuredLabel: "Trésor de la semaine",
  };
}

export function Home() {
  const navigate = useNavigate();
  const { resource: articlesResource } = useArticles();
  const featuredArticle = useFeaturedArticle();
  const central = usesCentralContentApi();
  const [publishedTreasures, setPublishedTreasures] = useState<PublicWeeklyTreasure[]>([]);
  const [stats, setStats] = useState<PublicHeritiaStats>();
  const [statsLoading, setStatsLoading] = useState(central);
  const [statsError, setStatsError] = useState(false);
  const [slot, setSlot] = useState(weeklyTreasureSlot);
  const weeklyTreasure = central
    ? publishedTreasures.length ? toPublishedWeeklyTreasure(publishedTreasures[slot % publishedTreasures.length]!) : undefined
    : toWeeklyTreasure(featuredArticle);
  const reducedMotion = useReducedMotion();
  const criticalImages = useCriticalImages(heroCriticalImages);

  useEffect(() => {
    if (!central) return;
    let active = true;
    let rotationTimer: number;
    const load = async () => {
      try {
        const items = await getPublishedWeeklyTreasures(true);
        if (active) setPublishedTreasures(items);
      } catch {
        // Une indisponibilité ponctuelle ne remplace pas une sélection déjà chargée.
      }
    };
    const scheduleRotation = () => {
      const delay = WEEKLY_TREASURE_ROTATION_MS - (Date.now() % WEEKLY_TREASURE_ROTATION_MS) + 50;
      rotationTimer = window.setTimeout(() => {
        setSlot(weeklyTreasureSlot());
        void load();
        scheduleRotation();
      }, delay);
    };
    void load();
    scheduleRotation();
    const refreshTimer = window.setInterval(() => { void load(); }, 30_000);
    return () => {
      active = false;
      window.clearInterval(refreshTimer);
      window.clearTimeout(rotationTimer);
    };
  }, [central]);

  useEffect(() => {
    if (!central || publishedTreasures.length < 2) return;
    const next = publishedTreasures[(slot + 1) % publishedTreasures.length];
    if (!next?.imageUrl) return;
    const preload = new Image();
    preload.src = next.imageUrl;
  }, [central, publishedTreasures, slot]);

  const loadStats = useCallback(async () => {
    if (!central) return;
    setStatsLoading(true);
    setStatsError(false);
    try {
      setStats(await getPublicHeritiaStats());
    } catch {
      setStatsError(true);
    } finally {
      setStatsLoading(false);
    }
  }, [central]);

  useEffect(() => {
    if (!central) return;
    const initialTimer = window.setTimeout(() => { void loadStats(); }, 0);
    const refreshTimer = window.setInterval(() => { void loadStats(); }, 60_000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(refreshTimer);
    };
  }, [central, loadStats]);

  function handleExplore() {
    document.getElementById("exploration")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function handleDiscover() {
    navigate("/explorer");
  }

  if (!criticalImages.ready || articlesResource.status === "loading")
    return (
      <main className="min-h-[65vh]" aria-busy="true">
        <RoutePending label="Chargement de l’accueil…" />
      </main>
    );

  return (
    <main className="min-h-screen bg-white">
      <Hero onExplore={handleExplore} onDiscover={handleDiscover} />

      <HomeGuardianTeaser />

      <ExplorationSection />

      <FeaturedExpeditions />

      <TimelineTeaser />

      <div className="grid min-w-0 overflow-hidden" aria-live="polite">
        <AnimatePresence initial={false} mode="sync">
          {weeklyTreasure && (
            <TreasureSlide
              key={weeklyTreasure.id}
              treasure={weeklyTreasure}
              reducedMotion={Boolean(reducedMotion)}
              onNavigate={(href) => navigate(href)}
            />
          )}
        </AnimatePresence>
      </div>

      {central ? (
        <HeritiaStats
          stats={stats}
          loading={statsLoading}
          error={statsError}
          onRetry={() => void loadStats()}
        />
      ) : null}

      <JoinAdventure />
    </main>
  );
}

function TreasureSlide({
  treasure,
  reducedMotion,
  onNavigate,
}: {
  treasure: WeeklyTreasureData;
  reducedMotion: boolean;
  onNavigate: (href: string) => void;
}) {
  const isPresent = useIsPresent();
  return (
    <motion.div
      className="min-w-0 [grid-area:1/1]"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.8, ease: "easeInOut" }}
      style={{ pointerEvents: isPresent ? "auto" : "none" }}
      aria-hidden={!isPresent}
      inert={!isPresent}
    >
      <WeeklyTreasureFromArticle treasure={treasure} onNavigate={onNavigate} />
    </motion.div>
  );
}

function WeeklyTreasureFromArticle({
  treasure,
  onNavigate,
}: {
  treasure: WeeklyTreasureData;
  onNavigate: (href: string) => void;
}) {
  const [favorite, setFavorite] = useState(() => {
    try {
      return (
        window.localStorage.getItem(`heritia:favorite:${treasure.id}`) ===
        "true"
      );
    } catch {
      return false;
    }
  });

  return (
    <WeeklyTreasure
      treasure={treasure}
      isFavorite={favorite}
      onDiscover={(selected) => onNavigate(selected.href)}
      onFavorite={(selected) => {
        setFavorite((current) => {
          const next = !current;
          try {
            window.localStorage.setItem(
              `heritia:favorite:${selected.id}`,
              String(next),
            );
          } catch {
            /* Le favori reste actif pour cette session. */
          }
          return next;
        });
      }}
    />
  );
}
