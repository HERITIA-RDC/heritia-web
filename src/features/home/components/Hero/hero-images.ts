import africanCultureImage from "@/assets/images/african-culture.jpg";
import articleTwoImage from "@/assets/images/articles/article2.jpg";
import chronologyOneImage from "@/assets/images/chronologie/chrono1.jpg";
import chronologyThreeImage from "@/assets/images/chronologie/chrono3.jpg";
import cultureImage from "@/assets/images/culture.jpg";
import deerImage from "@/assets/images/deer.jpg";
import forestImage from "@/assets/images/foret.jpg";
import geographyImage from "@/assets/images/geographie.jpg";
import waterfallImage from "@/assets/images/heritia-waterfall.jpg";
import lumumbaImage from "@/assets/images/Lumumba.jpg";
import lumumbaPortraitImage from "@/assets/images/lumumbaP.jpg";
import lionImage from "@/assets/images/lion.jpg";
import okapiImage from "@/assets/images/okapi.webp";
import papaWembaImage from "@/assets/images/Papa wemba.jpg";
import familyImage from "@/assets/images/peuple, traditions et arts/Family.jpg";
import traditionalArtImage from "@/assets/images/peuple, traditions et arts/art.jpg";
import traditionalArtTwoImage from "@/assets/images/peuple, traditions et arts/art2.jpg";
import traditionalHairImage from "@/assets/images/peuple, traditions et arts/hair.jpg";
import peopleImage from "@/assets/images/peuple, traditions et arts/peuple2.jpg";
import royaumeKongoImage from "@/assets/images/royaume-kongo.jpg";
import womenImage from "@/assets/images/women.jpg";

export const HERO_STORY_ROTATION_MS = 15_000;

export interface HeroStoryImage {
  src: string;
  alt: string;
}

export interface HeroStory {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  images: readonly HeroStoryImage[];
}

export const heroStories: readonly HeroStory[] = [
  {
    id: "traditions-vivantes",
    eyebrow: "Traditions vivantes",
    title: "Rencontrez celles et ceux qui font vivre la mémoire du Congo.",
    description:
      "Des gestes transmis, des parures chargées de sens et des communautés qui racontent encore aujourd’hui la richesse de notre héritage.",
    images: [
      { src: womenImage, alt: "Jeune gardienne lors d’une célébration culturelle congolaise" },
      { src: traditionalHairImage, alt: "Coiffure traditionnelle et savoir-faire congolais" },
      { src: familyImage, alt: "Transmission culturelle au sein d’une famille congolaise" },
      { src: traditionalArtImage, alt: "Expression artistique traditionnelle du Congo" },
      { src: peopleImage, alt: "Portrait d’un jeune témoin de la mémoire congolaise" },
    ],
  },
  {
    id: "figures-historiques",
    eyebrow: "Figures historiques",
    title: "Revivez les parcours qui ont façonné l’histoire de la nation.",
    description:
      "Des archives aux grands témoins de l’indépendance, HERITIA relie les visages, les dates et les récits qui éclairent notre présent.",
    images: [
      { src: lumumbaPortraitImage, alt: "Portrait historique de Patrice Lumumba" },
      { src: chronologyOneImage, alt: "Archive de la chronologie congolaise" },
      { src: lumumbaImage, alt: "Patrice Lumumba dans l’histoire politique congolaise" },
      { src: chronologyThreeImage, alt: "Document d’archive de l’histoire du Congo" },
      { src: articleTwoImage, alt: "Mémoire photographique d’une époque congolaise" },
    ],
  },
  {
    id: "culture-en-mouvement",
    eyebrow: "Culture en mouvement",
    title: "Écoutez les voix et les rythmes qui traversent les générations.",
    description:
      "La musique, la danse et les arts populaires composent une mémoire vibrante où chaque création devient un passage entre hier et demain.",
    images: [
      { src: papaWembaImage, alt: "Papa Wemba, figure majeure de la musique congolaise" },
      { src: africanCultureImage, alt: "Scène de culture et d’expression africaine" },
      { src: cultureImage, alt: "Expression contemporaine de la culture congolaise" },
      { src: peopleImage, alt: "Jeune visage de la culture congolaise" },
      { src: traditionalArtTwoImage, alt: "Portrait artistique inspiré des traditions congolaises" },
    ],
  },
  {
    id: "territoires-memoire",
    eyebrow: "Territoires de mémoire",
    title: "Explorez les paysages où l’histoire et la nature se rencontrent.",
    description:
      "Des chutes majestueuses aux forêts profondes, chaque territoire conserve des récits, des espèces et des traces à préserver ensemble.",
    images: [
      { src: waterfallImage, alt: "Chutes et paysage naturel de la République Démocratique du Congo" },
      { src: okapiImage, alt: "Okapi, espèce emblématique du patrimoine naturel congolais" },
      { src: geographyImage, alt: "Relief et géographie de la République Démocratique du Congo" },
      { src: forestImage, alt: "Forêt du bassin du Congo" },
      { src: royaumeKongoImage, alt: "Héritage du Royaume Kongo" },
    ],
  },
  {
    id: "faune-congolaise",
    eyebrow: "Faune du Congo",
    title: "Approchez les espèces qui font la richesse de nos écosystèmes.",
    description:
      "De l’okapi aux grands félins, découvrez une biodiversité remarquable, ses habitats et les récits qui nous invitent à mieux la connaître et la protéger.",
    images: [
      { src: okapiImage, alt: "Okapi, animal emblématique de la République Démocratique du Congo" },
      { src: lionImage, alt: "Lion observé dans un paysage naturel africain" },
      { src: deerImage, alt: "Animal sauvage au cœur de son habitat naturel" },
      { src: forestImage, alt: "Forêt du bassin du Congo, habitat d’une faune exceptionnelle" },
      { src: geographyImage, alt: "Territoire naturel abritant la biodiversité congolaise" },
    ],
  },
] as const;

export const heroCriticalImages = heroStories[0].images.map(({ src }) => src);
