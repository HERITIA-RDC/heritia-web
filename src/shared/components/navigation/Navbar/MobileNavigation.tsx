import {
  Menu,
  Search,
  X,
} from "lucide-react";

import { cn } from "@/shared/utils/cn";
import { useNavigate } from "react-router-dom";

import { MobileNavigationItem } from "./MobileNavigationItem";
import { navbarConfig } from "./navbar.config";
import { useNavbar } from "./use-navbar";

export function MobileNavigation() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/auth");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const {
    mobileOpen,
    setMobileOpen,
    setSearchOpen,
  } = useNavbar();

  function handleSearch() {
    setMobileOpen(false);
    setSearchOpen(true);
  }

  function handleMenu() {
    setMobileOpen(!mobileOpen);
  }

  return (
    <>
      {/* =====================================================
          MOBILE / TABLET ACTIONS
          Visible below lg breakpoint
      ===================================================== */}
      <div
        className="
          flex
          items-center
          gap-1
          sm:gap-2
          lg:hidden
        "
      >
        {/* Search */}
        <button
          type="button"
          onClick={handleSearch}
          aria-label="Rechercher"
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-full
            text-slate-600
            transition-all
            duration-200
            hover:bg-emerald-50
            hover:text-emerald-700
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-emerald-500
            focus-visible:ring-offset-2
            sm:h-11
            sm:w-11
          "
        >
          <Search
            className="
              h-5
              w-5
              sm:h-5.25
              sm:w-5.25
            "
          />
        </button>

        {/* Menu */}
        <button
          type="button"
          onClick={handleMenu}
          aria-label={
            mobileOpen
              ? "Fermer le menu"
              : "Ouvrir le menu"
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-full
            text-slate-700
            transition-all
            duration-200
            hover:bg-emerald-50
            hover:text-emerald-700
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-emerald-500
            focus-visible:ring-offset-2
            sm:h-11
            sm:w-11
          "
        >
          {mobileOpen ? (
            <X
              className="
                h-5
                w-5
                sm:h-5.25
                sm:w-5.25
              "
            />
          ) : (
            <Menu
              className="
                h-5
                w-5
                sm:h-5.25
                sm:w-5.25
              "
            />
          )}
        </button>
      </div>

      {/* =====================================================
          MOBILE / TABLET NAVIGATION PANEL
      ===================================================== */}
      <div
        id="mobile-navigation"
        className={cn(
          `
          absolute
          left-0
          right-0
          top-full
          z-50
          border-b
          border-slate-200/80
          bg-white/95
          shadow-xl
          backdrop-blur-xl
          transition-all
          duration-300
          ease-out
          lg:hidden
          `,
          mobileOpen
            ? `
              visible
              translate-y-0
              opacity-100
            `
            : `
              invisible
              -translate-y-2
              opacity-0
              pointer-events-none
            `,
        )}
      >
        <nav
          className="
            max-h-[calc(100vh-5rem)]
            overflow-y-auto
            overscroll-contain
            px-4
            py-5
            sm:px-6
            sm:py-6
            md:mx-auto
            md:max-w-3xl
            lg:hidden
          "
          aria-label="Navigation mobile"
        >
          {/* =================================================
              MAIN NAVIGATION
          ================================================= */}
          <div
            className="
              space-y-1
              sm:space-y-1.5
            "
          >
            {navbarConfig.navigation.map(
              (item) => (
                <MobileNavigationItem
                  key={item.id}
                  item={item}
                  onNavigate={() =>
                    setMobileOpen(false)
                  }
                />
              ),
            )}
          </div>

          {/* =================================================
              SEPARATOR
          ================================================= */}
          <div
            className="
              my-5
              h-px
              bg-slate-200
              sm:my-6
            "
          />

          {/* =================================================
              VISITOR ACTIONS
          ================================================= */}
          <div
            className="
              space-y-2
              sm:flex
              sm:gap-3
              sm:space-y-0
            "
          >
            {/* Sign in */}
            <button
              type="button"
              onClick={handleLogin}
              className="
                w-full
                rounded-xl
                border
                border-emerald-600
                px-4
                py-3
                text-sm
                font-semibold
                text-emerald-700
                transition-all
                duration-200
                hover:bg-emerald-50
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-emerald-500
                focus-visible:ring-offset-2
                sm:flex-1
                sm:py-3.5
              "
            >
              Se connecter
            </button>

            {/* Start */}
            <button
              type="button"
              onClick={handleGetStarted}
              className="
                w-full
                rounded-xl
                bg-emerald-700
                px-4
                py-3
                text-sm
                font-semibold
                text-white
                shadow-sm
                transition-all
                duration-200
                hover:bg-emerald-800
                hover:shadow-md
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-emerald-500
                focus-visible:ring-offset-2
                sm:flex-1
                sm:py-3.5
              "
            >
              Commencer
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}