import type { ComponentPropsWithoutRef, ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                   Navbar                                   */
/* -------------------------------------------------------------------------- */

export type NavbarVariant =
  | "visitor"
  | "authenticated"
  | "compact"
  | "transparent";

export type NavbarLinkTarget =
  | "_self"
  | "_blank";

export type NavbarBadgeVariant =
  | "success"
  | "warning"
  | "danger"
  | "neutral"
  | "community"
  | "heritage"
  | "culture"
  | "kingdom"
  | "province"
  | "nature"
  | "museum"
  | "expedition"
  | "guardian"
  | "ai"
  | "history";

/* -------------------------------------------------------------------------- */
/*                               Navigation                                   */
/* -------------------------------------------------------------------------- */

export interface NavbarNavigationItem {
  id: string;

  label: string;

  href?: string;

  icon?: ReactNode;

  description?: string;

  badge?: string;

  badgeVariant?: NavbarBadgeVariant;

  target?: NavbarLinkTarget;

  disabled?: boolean;

  external?: boolean;

  featured?: boolean;

  megaMenu?: string;

  children?: NavbarNavigationItem[];
}

/* -------------------------------------------------------------------------- */
/*                              Mega Menu                                     */
/* -------------------------------------------------------------------------- */

export interface NavbarMegaMenuCard {
  id: string;

  title: string;

  description: string;

  image?: string;

  href: string;

  featured?: boolean;
}

export interface NavbarMegaMenuColumn {
  id: string;

  title: string;

  items: NavbarNavigationItem[];
}

export interface NavbarMegaMenuSection {
  id: string;

  title: string;

  subtitle?: string;

  columns: NavbarMegaMenuColumn[];

  cards?: NavbarMegaMenuCard[];
}

/* -------------------------------------------------------------------------- */
/*                                  User                                      */
/* -------------------------------------------------------------------------- */

export interface NavbarUser {

  id: string;

  name: string;

  email: string;

  avatar?: string;

  role?: string;

  level?: number;

  authenticated: boolean;
}

/* -------------------------------------------------------------------------- */
/*                              Notifications                                */
/* -------------------------------------------------------------------------- */

export interface NavbarNotification {

  id: string;

  title: string;

  description: string;

  read: boolean;

  date: Date;

  href?: string;
}

/* -------------------------------------------------------------------------- */
/*                                 Passport                                   */
/* -------------------------------------------------------------------------- */

export interface NavbarPassport {

  level: number;

  points: number;

  nextLevel: number;

  progress: number;
}

/* -------------------------------------------------------------------------- */
/*                                 Guardian                                   */
/* -------------------------------------------------------------------------- */

export interface NavbarGuardian {

  online: boolean;

  unreadMessages: number;
}

/* -------------------------------------------------------------------------- */
/*                                Context                                     */
/* -------------------------------------------------------------------------- */

export interface NavbarContextValue {

  variant: NavbarVariant;

  activeItem?: string;

  openedMegaMenu?: string;

  mobileOpen: boolean;

  searchOpen: boolean;

  notificationsOpen: boolean;

  passportOpen: boolean;

  guardianOpen: boolean;

  userMenuOpen: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                   Props                                    */
/* -------------------------------------------------------------------------- */

export interface NavbarProps
  extends ComponentPropsWithoutRef<"header"> {

  variant?: NavbarVariant;

  navigation?: NavbarNavigationItem[];

  user?: NavbarUser;

  notifications?: NavbarNotification[];

  passport?: NavbarPassport;

  guardian?: NavbarGuardian;
}