import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, FileText, LayoutDashboard } from "lucide-react";
import { Navbar } from "@/shared/components/navigation/Navbar";
import { Footer } from "@/shared/components/navigation/Footer";
import { Breadcrumbs } from "@/shared/components/navigation/Breadcrumbs";
import { useAuth } from "@/shared/auth";
import { userDestinations } from "../data/user-content";

const institutionDestinations = [
  { href: "/profile", label: "Tableau de bord", icon: LayoutDashboard },
  {
    href: "/communautes/mes-contributions",
    label: "Contributions",
    icon: FileText,
  },
  { href: "/profile/settings", label: "Profil et documents", icon: Building2 },
];

export function UserLayout() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const { profileType } = useAuth();
  const destinations = ["school", "university", "museum"].includes(
    profileType ?? "",
  )
    ? institutionDestinations
    : userDestinations;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <div className="min-h-screen bg-[#f7f8f5] text-slate-900">
      <Navbar />
      <Breadcrumbs />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-[225px_minmax(0,1fr)] lg:gap-10 lg:px-8 lg:pt-10">
        <nav
          aria-label="Espace personnel"
          className="min-w-0 self-start lg:sticky lg:top-28"
        >
          <p className="mb-3 px-3 text-xs font-bold uppercase tracking-[.18em] text-emerald-800">
            Espace personnel
          </p>
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:overflow-visible">
            {destinations.map(({ href, label, icon: Icon }) => (
              <NavLink
                key={href}
                to={href}
                end={href === "/profile"}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 ${isActive ? "bg-emerald-900 text-white shadow-sm" : "bg-white text-slate-700 hover:bg-emerald-50"}`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
        <motion.main
          key={location.pathname}
          id="main-content"
          className="min-w-0"
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          <Outlet />
        </motion.main>
      </div>
      <Footer />
    </div>
  );
}
