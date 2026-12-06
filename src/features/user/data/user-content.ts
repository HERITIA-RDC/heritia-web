import type { LucideIcon } from "lucide-react";
import {
  Award,
  Bell,
  BookOpen,
  Building2,
  Compass,
  ChartNoAxesCombined,
  Heart,
  History,
  HelpCircle,
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  Settings,
  Star,
  Route,
  UserRound,
} from "lucide-react";

export interface UserDestination { label: string; href: string; icon: LucideIcon }

export const userDestinations: UserDestination[] = [
  { label: "Vue générale", href: "/profile", icon: LayoutDashboard },
  { label: "Profil", href: "/profile/account", icon: UserRound },
  { label: "Mon Gardien", href: "/profile/guardian", icon: Star },
  { label: "Carte de vie", href: "/profile/life-map", icon: Route },
  { label: "Passeport culturel", href: "/profile/passport", icon: BookOpen },
  { label: "Mes badges", href: "/profile/badges", icon: Award },
  { label: "Statistiques", href: "/profile/progress", icon: ChartNoAxesCombined },
  { label: "Activités", href: "/profile/activities", icon: History },
  { label: "Favoris", href: "/profile/favorites", icon: Heart },
  { label: "Mes expéditions", href: "/profile/expeditions", icon: Compass },
  { label: "Mon établissement", href: "/profile/institution", icon: Building2 },
  { label: "Messages", href: "/profile/messages", icon: MessageSquare },
  { label: "Notifications", href: "/profile/notifications", icon: Bell },
  { label: "Paramètres", href: "/profile/settings", icon: Settings },
  { label: "Sécurité", href: "/profile/settings/security", icon: ShieldCheck },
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
