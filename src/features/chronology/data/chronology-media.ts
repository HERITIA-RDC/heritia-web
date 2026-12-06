import origins from "@/assets/images/peuple, traditions et arts/peuple.jpg";
import kingdoms from "@/assets/images/peuple, traditions et arts/hair.jpg";
import colonialEra from "@/assets/images/chronologie/chrono2.jpg";
import independence from "@/assets/images/chronologie/chrono3.jpg";
import wars from "@/assets/images/chronologie/chrono1.jpg";
import contemporary from "@/assets/images/peuple, traditions et arts/peuple2.jpg";
import today from "@/assets/images/peuple, traditions et arts/hair2.jpg";
import greatDates from "@/assets/images/peuple, traditions et arts/Family.jpg";
import territories from "@/assets/images/foret.jpg";
import journeys from "@/assets/images/peuple, traditions et arts/art2.jpg";

export interface ChronologyMedia {
  src: string;
  alt: string;
  position?: string;
}

export const chronologyFallbackMedia: ChronologyMedia = {
  src: today,
  alt: "Transmission de la mémoire entre plusieurs personnes",
  position: "center 40%",
};

// Associations éditoriales de visuels d'évocation. Aucune image ne prouve
// à elle seule un fait, une date ou l'appartenance à une période historique.
export const periodMedia: Record<string, ChronologyMedia> = {
  origins: {
    src: origins,
    alt: "Habitat et vie communautaire",
    position: "center 52%",
  },
  kingdoms: {
    src: kingdoms,
    alt: "Portrait artistique et coiffure ornée de peignes",
    position: "center 35%",
  },
  "colonial-era": {
    src: colonialEra,
    alt: "Photographie d'archive, lieu et date non identifiés",
    position: "center 35%",
  },
  independence: {
    src: independence,
    alt: "Illustration symbolique d'un poing enchaîné",
    position: "center 50%",
  },
  wars: {
    src: wars,
    alt: "Photographie d'archive d'un rassemblement, lieu et date non identifiés",
    position: "center 45%",
  },
  contemporary: {
    src: contemporary,
    alt: "Portrait photographique sans attribution de lieu",
    position: "center 30%",
  },
  today: {
    src: today,
    alt: "Groupe de personnes réunies aujourd'hui",
    position: "center 40%",
  },
};

export const referenceMedia: Record<string, ChronologyMedia> = {
  "great-dates": {
    src: greatDates,
    alt: "Photographie d'archive d'un groupe de femmes, sans date attribuée",
    position: "center 35%",
  },
  "territories-through-time": {
    src: territories,
    alt: "Paysage forestier, illustration du territoire",
    position: "center 55%",
  },
  "historical-journeys": {
    src: journeys,
    alt: "Portrait artistique, illustration d'un parcours transversal",
    position: "center 35%",
  },
};
