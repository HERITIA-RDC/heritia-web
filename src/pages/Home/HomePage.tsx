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
import royaumeKongoImage from "@/assets/images/royaume-kongo.jpg";
import deerImage from "@/assets/images/deer.jpg";
import waterfallImage from "@/assets/images/heritia-waterfall.jpg";
import artImage from "@/assets/images/art.jpg";
import historicalImage from "@/assets/images/african-culture.jpg";
import womanImage from "@/assets/images/say.jpg";
import { useCriticalImages } from "@/shared/loading/useCriticalImages";
import { RoutePending } from "@/core/router/RoutePending";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const weeklyTreasure: WeeklyTreasureData = {
  id: "royaume-kongo",

  title: "Le Royaume Kongo",

  description:
    "L’un des plus puissants royaumes d’Afrique centrale, qui a joué un rôle majeur dans les échanges et la diplomatie de la région.",

  image: royaumeKongoImage,

  category: {
    label: "Chronologie",
  },

  readingTime: "8 min de lecture",

  period: "XIVᵉ siècle",

  summary:
    "Découvrez l’histoire du Royaume Kongo, son organisation politique, ses échanges commerciaux et son influence sur l’Afrique centrale avant la colonisation.",

  quickInfo: ["Bas-Congo", "XIVᵉ siècle", "8 min de lecture"],

  href: "/explorer/royaumes",
};

export function Home() {
  const navigate = useNavigate();
  const criticalImages = useCriticalImages([
    deerImage,
    waterfallImage,
    artImage,
    historicalImage,
    womanImage,
  ]);
  const [favorite, setFavorite] = useState(() => {
    try {
      return (
        window.localStorage.getItem("heritia:favorite:royaume-kongo") === "true"
      );
    } catch {
      return false;
    }
  });

  function handleExplore() {
    document.getElementById("exploration")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function handleDiscover() {
    navigate("/explorer");
  }

  if (!criticalImages.ready)
    return (
      <main className="min-h-[65vh]" aria-busy="true">
        <RoutePending label="Préparation de l’accueil…" />
      </main>
    );

  return (
    <main className="min-h-screen bg-white">
      <Hero onExplore={handleExplore} onDiscover={handleDiscover} />

      <ExplorationSection />

      <WeeklyTreasure
        treasure={weeklyTreasure}
        isFavorite={favorite}
        onDiscover={(treasure) => {
          navigate(treasure.href);
        }}
        onFavorite={(treasure) => {
          setFavorite((current) => {
            const next = !current;
            try {
              window.localStorage.setItem(
                `heritia:favorite:${treasure.id}`,
                String(next),
              );
            } catch {
              /* Le favori reste actif pour cette session. */
            }
            return next;
          });
        }}
      />

      <HeritageStats />

      <JoinAdventure
      // onCreateAccount={handleCreateAccount}
      // onLogin={handleLogin}
      />
    </main>
  );
}
