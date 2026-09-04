import {
  ExplorationSection,
  HeritageStats,
  Hero,
  JoinAdventure,
} from "@/features/home";

import { WeeklyTreasure, type WeeklyTreasureData } from "@/shared/components/WeeklyTreasure/WeeklyTreasure";
import royaumeKongoImage from "@/assets/images/royaume-kongo.jpg";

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

  quickInfo: [
    "Bas-Congo",
    "XIVᵉ siècle",
    "8 min de lecture",
  ],

  href: "/chronologie/royaume-kongo",
};



export function Home() {
  function handleExplore() {
    document
      .getElementById("exploration")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  function handleDiscover() {
    console.log("Discover HERITIA");
  }

  // function handleCreateAccount() {
  //   console.log("Create account");
  // }

  // function handleLogin() {
  //   console.log("Login");
  // }

  return (
    <main className="min-h-screen bg-white">
      <Hero
        onExplore={handleExplore}
        onDiscover={handleDiscover}
      />

      <ExplorationSection />

      <WeeklyTreasure
        treasure={weeklyTreasure}
        onDiscover={(treasure) => {
          console.log(
            "Découvrir :",
            treasure.href,
          );
        }}
        onFavorite={(treasure) => {
          console.log(
            "Favori :",
            treasure.id,
          );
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