import type { LucideIcon } from "lucide-react";
import { Award, BookOpen, Compass, HelpCircle, Settings, UserRound } from "lucide-react";

export interface UserDestination { label: string; href: string; icon: LucideIcon }

export const userDestinations: UserDestination[] = [
  { label: "Mon profil", href: "/profile", icon: UserRound },
  { label: "Passeport culturel", href: "/profile/passport", icon: BookOpen },
  { label: "Mes badges", href: "/profile/badges", icon: Award },
  { label: "Mes expéditions", href: "/profile/expeditions", icon: Compass },
  { label: "Paramètres", href: "/profile/settings", icon: Settings },
  { label: "Centre d'aide", href: "/help", icon: HelpCircle },
];

export const helpEntries = [
  { question: "À quoi sert mon profil ?", answer: "Il rassemble votre identité, vos centres d'intérêt et, lorsque ces fonctionnalités seront disponibles, les traces de votre parcours culturel." },
  { question: "Qu'est-ce que le Passeport culturel ?", answer: "Il est conçu comme le carnet de votre exploration : niveaux, découvertes, badges et étapes franchies y trouveront leur place." },
  { question: "Comment obtenir un badge ?", answer: "Les badges reconnaîtront des réalisations liées à la découverte et à l'apprentissage. Les conditions d'attribution ne sont pas encore actives dans cette version." },
  { question: "Comment fonctionnent les expéditions ?", answer: "Une expédition relie plusieurs étapes de lecture et de découverte autour d'un territoire, d'une période ou d'un thème. Le suivi des expéditions arrivera avec les contenus dédiés." },
  { question: "Puis-je modifier mes centres d'intérêt ?", answer: "Oui. Dans Paramètres, sélectionnez les thèmes qui vous intéressent et enregistrez vos préférences." },
  { question: "Que sait le Gardien de la Mémoire de moi ?", answer: "Le Gardien est conçu pour orienter la découverte selon le parcours et les intérêts du membre. Cette personnalisation n'est pas encore connectée à un service d'intelligence artificielle dans cette version." },
];
