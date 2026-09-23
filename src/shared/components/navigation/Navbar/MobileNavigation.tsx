import { Menu, X } from "lucide-react";

import { cn } from "@/shared/utils/cn";
import { Button } from "@/shared/components/ui/Button";
import { useNavigate } from "react-router-dom";
import { useAuth, useLogoutConfirmation } from "@/shared/auth";
import { useEffect } from "react";

import { MobileNavigationItem } from "./MobileNavigationItem";
import { navbarConfig } from "./navbar.config";
import { useNavbar } from "./use-navbar";
import { LoginButton, GetStartedButton } from "./VisitorActions";

export function MobileNavigation() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { requestLogout } = useLogoutConfirmation();

  const handleGetStarted = () => {
    setMobileOpen(false);
    navigate("/auth");
  };

  const handleLogin = () => {
    setMobileOpen(false);
    navigate("/login");
  };

  const { mobileOpen, setMobileOpen } = useNavbar();

  function handleMenu() {
    setMobileOpen(!mobileOpen);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen, setMobileOpen]);

  return (
    <>
      {/* Navigation compacte sous la largeur nécessaire au menu complet. */}
      <div className="contents 2xl:hidden">
        <Button
          type="button"
          onClick={handleMenu}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          variant="ghost"
          size="icon"
          rounded="pill"
          className="h-10 w-10 shrink-0 border border-slate-200 bg-white p-0 text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 hover:shadow-md focus-visible:ring-emerald-500"
        >
          {mobileOpen ? (
            <X
              className="
                h-5
                w-5
              "
            />
          ) : (
            <Menu
              className="
                h-5
                w-5
              "
            />
          )}
        </Button>
      </div>

      {/* =====================================================
          MOBILE / TABLET NAVIGATION PANEL
      ===================================================== */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={cn(
          `
          absolute
          left-0
          right-0
          top-full
          z-50
          border-b
          border-slate-200/80
          bg-white
          shadow-xl
          backdrop-blur-xl
          transition-all
          duration-300
          ease-out
          2xl:hidden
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
            lg:py-2
            md:mx-auto
            md:max-w-3xl
            lg:max-w-5xl
            2xl:hidden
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
              lg:space-y-0
            "
          >
            {navbarConfig.navigation.map((item) => (
              <MobileNavigationItem
                key={item.id}
                item={item}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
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
            lg:my-2
            "
          />

          {/* =================================================
              VISITOR ACTIONS
          ================================================= */}
          {!isAuthenticated ? (
            <div
              className="
              space-y-2
              sm:flex
              sm:gap-3
              sm:space-y-0
            "
            >
              <LoginButton
                onClick={handleLogin}
                className="h-11 w-full sm:flex-1"
              />
              <GetStartedButton
                onClick={handleGetStarted}
                className="h-11 w-full sm:flex-1"
              />
            </div>
          ) : (
            <div className="space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
              <p className="font-semibold">{user?.name}</p>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  requestLogout();
                }}
                className="rounded-xl px-4 py-3 text-red-700 focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Déconnexion
              </button>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
