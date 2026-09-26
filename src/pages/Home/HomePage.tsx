import {
  ExplorationSection,
  HeritageStats,
  Hero,
  JoinAdventure,
} from "@/features/home";

import {
  WeeklyTreasure,
  type WeeklyTreasureData,
} from "@/shared/components/WeeklyTreasure/WeeklyTreasure";
import deerImage from "@/assets/images/deer.jpg";
import waterfallImage from "@/assets/images/heritia-waterfall.jpg";
import artImage from "@/assets/images/art.jpg";
import historicalImage from "@/assets/images/african-culture.jpg";
import womanImage from "@/assets/images/say.jpg";
import { useCriticalImages } from "@/shared/loading/useCriticalImages";
import { RoutePending } from "@/core/router/RoutePending";
import {
  useArticles,
  useFeaturedArticle,
  type ArticleSummary,
} from "@/features/articles";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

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

export function Home() {
  const navigate = useNavigate();
  const { resource: articlesResource } = useArticles();
  const featuredArticle = useFeaturedArticle();
  const weeklyTreasure = toWeeklyTreasure(featuredArticle);
  const criticalImages = useCriticalImages([
    deerImage,
    waterfallImage,
    artImage,
    historicalImage,
    womanImage,
  ]);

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

      <ExplorationSection />

      {weeklyTreasure && (
        <WeeklyTreasureFromArticle
          key={weeklyTreasure.id}
          treasure={weeklyTreasure}
          onNavigate={(href) => navigate(href)}
        />
      )}

      <HeritageStats />

      <JoinAdventure
      // onCreateAccount={handleCreateAccount}
      // onLogin={handleLogin}
      />
    </main>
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
