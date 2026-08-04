import {
  Bell,
  LayoutDashboard,
  ScrollText,
  Settings,
  ShieldCheck,
  User,
} from "lucide-react";

export const authenticatedNavigation = {
  passport: {
    label: "Passeport Culturel",
    href: "/passport",
    icon: ScrollText,
  },

  notifications: {
    label: "Notifications",
    href: "/notifications",
    icon: Bell,
  },

  userMenu: [
    {
      id: "dashboard",
      label: "Tableau de bord",
      href: "/dashboard",
      icon: LayoutDashboard,
    },

    {
      id: "profile",
      label: "Mon profil",
      href: "/profile",
      icon: User,
    },

    {
      id: "passport",
      label: "Passeport Culturel",
      href: "/passport",
      icon: ScrollText,
    },

    {
      id: "security",
      label: "Sécurité",
      href: "/settings/security",
      icon: ShieldCheck,
    },

    {
      id: "settings",
      label: "Paramètres",
      href: "/settings",
      icon: Settings,
    },
  ],
};