import {
  Compass,
  CalendarClock,
  Landmark,
  Newspaper,
  Mountain,
  Users,
} from "lucide-react";

export const mobileNavigation = [
  {
    id: "explorer",
    label: "Explorer",
    href: "/explorer",
    icon: Compass,
  },

  {
    id: "chronology",
    label: "Chronologie",
    href: "/chronology",
    icon: CalendarClock,
  },

  {
    id: "museum",
    label: "Musée",
    href: "/museum",
    icon: Landmark,
  },

  {
    id: "articles",
    label: "Articles",
    href: "/articles",
    icon: Newspaper,
  },

  {
    id: "expeditions",
    label: "Expéditions",
    href: "/expeditions",
    icon: Mountain,
  },

  {
    id: "communities",
    label: "Communautés",
    href: "/communities",
    icon: Users,
  },
];