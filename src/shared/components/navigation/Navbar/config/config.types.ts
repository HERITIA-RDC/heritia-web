// config/config.types.ts

import type { LucideIcon } from "lucide-react";

export interface NavbarBadgeConfig {
  label: string;
  variant?:
    | "history"
    | "culture"
    | "kingdom"
    | "province"
    | "nature"
    | "museum"
    | "expedition"
    | "guardian"
    | "community"
    | "success"
    | "warning"
    | "danger"
    | "neutral";
}

export interface NavbarFeaturedCard {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
  icon?: LucideIcon;
  buttonLabel: string;
  href: string;
}

export interface NavbarMegaMenuItem {
  id: string;

  title: string;

  description?: string;

  href: string;

  icon?: LucideIcon;

  badge?: NavbarBadgeConfig;

  disabled?: boolean;

  featured?: boolean;

  comingSoon?: boolean;

  requiresAuth?: boolean;

  requiresPassport?: boolean;
}

export interface NavbarMegaMenuSection {
  id: string;

  title: string;

  description?: string;

  items: NavbarMegaMenuItem[];
}

export interface NavbarMegaMenuColumn {
  id: string;

  sections: NavbarMegaMenuSection[];
}

export interface NavbarMegaMenuFooter {
  label: string;

  href: string;
}

export interface NavbarMegaMenu {
  title: string;

  description: string;

  layout?: "chronology";

  featured?: NavbarFeaturedCard;

  columns: NavbarMegaMenuColumn[];

  footer?: NavbarMegaMenuFooter;
}

export interface NavbarMenuConfig {
  id: string;

  label: string;

  href?: string;

  icon?: LucideIcon;

  disabled?: boolean;

  target?: "_self" | "_blank";

  badge?: NavbarBadgeConfig;

  megaMenu?: NavbarMegaMenu;
}
