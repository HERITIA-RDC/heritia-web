// navbar.config.ts

import {
  BrainCircuit,
  Home,
  Search,
} from "lucide-react";

import { articlesMenu } from "./config/articles";
import { authenticatedNavigation } from "./config/authenticated";
import { chronologyMenu } from "./config/chronology";
import { communitiesMenu } from "./config/communities";
import { expeditionsMenu } from "./config/expeditions";
import { explorerMenu } from "./config/explorer";
import { mobileNavigation } from "./config/mobile";
import { museumMenu } from "./config/museum";
import { visitorActions } from "./config/visitor";
import type { NavbarMenuConfig } from "./config/config.types";

export interface NavbarBrandConfig {
  title: string;
  subtitle: string;
  href: string;
  logo?: string;
}

export interface NavbarSearchConfig {
  placeholder: string;
  href: string;
  icon: typeof Search;
}

export interface NavbarGuardianConfig {
  label: string;
  description: string;
  href: string;
  icon: typeof BrainCircuit;
}

export interface NavbarConfig {
  brand: NavbarBrandConfig;

  navigation: NavbarMenuConfig[];

  search: NavbarSearchConfig;

  guardian: NavbarGuardianConfig;

  visitor: typeof visitorActions;

  authenticated: typeof authenticatedNavigation;

  mobile: typeof mobileNavigation;
}

export const navbarConfig: NavbarConfig = {
  brand: {
    title: "HERITIA",

    subtitle: "Le Jeu de la Mémoire",

    href: "/",
  },

  navigation: [
    {
      id: "home",

      label: "Accueil",

      href: "/",

      icon: Home,
    },

    explorerMenu,

    chronologyMenu,

    museumMenu,

    articlesMenu,

    expeditionsMenu,

    communitiesMenu,
  ],

  search: {
    placeholder: "Rechercher une histoire, un royaume...",

    href: "/search",

    icon: Search,
  },

  guardian: {
    label: "Guardian",

    description: "Votre guide culturel intelligent.",

    href: "/guardian",

    icon: BrainCircuit,
  },

  visitor: visitorActions,

  authenticated: authenticatedNavigation,

  mobile: mobileNavigation,
};

export default navbarConfig;