import {
  Guardian,
  GuardianPanel,
} from "./Guardian";

import { useNavigate } from "react-router-dom";
import { MobileNavigation } from "./MobileNavigation";
import { Notifications } from "./Notifications";
import { Passport } from "./Passport";
import { Search } from "./Search";

import {
  GetStartedButton,
} from "./VisitorActions";

import { UserMenu } from "./UserMenu";

import { useNavbar } from "./use-navbar";
import { useAuth } from "@/shared/auth";

export function NavbarRight() {

  const {
    guardianOpen,
    setGuardianOpen,
  } = useNavbar();

  const {
    isAuthenticated,
  } = useAuth();

  function handleGuardianClick() {
    setGuardianOpen(!guardianOpen);
  }

  function handleGuardianClose() {
    setGuardianOpen(false);
  }

   const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/auth");
  };

  return (
    <>
      <div
        className="
          flex
          min-w-0
          shrink-0
          items-center
        "
      >
        {/* =====================================================
            MOBILE + SMALL TABLET
            < 1024px

            Le menu mobile contient déjà :
            - Se connecter
            - Commencer
            - Navigation

            La navbar affiche donc uniquement :
            Guardian + Notifications + Menu
        ====================================================== */}

        <div
          className="
            flex
            items-center
            gap-0.5

            lg:hidden
          "
        >
          {/* Esprit Sage */}

          <Guardian
            compact
            onClick={handleGuardianClick}
          />

          {/* Notifications uniquement pour
              les utilisateurs connectés */}

          {isAuthenticated && (
            <Notifications
              className="
                h-10
                w-10
              "
            />
          )}

          {/* Search + Menu */}

          <MobileNavigation />
        </div>

        {/* =====================================================
            TABLET
            1024px → 1279px
        ====================================================== */}

        <div
          className="
            hidden
            min-w-0

            lg:flex
            xl:hidden

            items-center
            gap-1.5
          "
        >
          <Search
            className="
              w-[min(220px,22vw)]
            "
          />

          <Guardian
            compact
            onClick={handleGuardianClick}
          />

          {isAuthenticated ? (
            <>
              <Notifications compact />

              <UserMenu compact />
            </>
          ) : (
            <GetStartedButton onClick={handleGetStarted} />
          )}
        </div>

        {/* =====================================================
            LAPTOP
            1280px → 1535px

            Version compacte pour les écrans 15-16 pouces.
        ====================================================== */}

        <div
          className="
            hidden
            min-w-0

            xl:flex
            2xl:hidden

            items-center
            gap-1.5
          "
        >
          <Search
            className="
              w-[min(250px,20vw)]
            "
          />

          <Guardian
            onClick={handleGuardianClick}
          />

          {isAuthenticated ? (
            <>
              <Notifications />

              <UserMenu compact />
            </>
          ) : (
            <GetStartedButton onClick={handleGetStarted} />
          )}
        </div>

        {/* =====================================================
            DESKTOP COMPACT
            1536px → 1799px

            Version volontairement légère afin d'éviter
            les débordements.
        ====================================================== */}

        <div
          className="
            hidden

            2xl:flex
            min-[1800px]:hidden

            min-w-0

            items-center
            gap-1.5
          "
        >
          <Search
            className="
              w-60
              max-w-[18vw]
            "
          />

          <Guardian
            onClick={handleGuardianClick}
          />

          {isAuthenticated ? (
            <>
              <Notifications />

              <Passport
                className="
                  hidden
                  min-[1650px]:flex
                "
              />

              <UserMenu compact />
            </>
          ) : (
            <GetStartedButton onClick={handleGetStarted} />
          )}
        </div>

        {/* =====================================================
            LARGE DESKTOP
            ≥ 1800px
        ====================================================== */}

        <div
          className="
            hidden

            min-[1800px]:flex

            min-w-0

            items-center
            gap-2
          "
        >
          <Search
            className="
              w-65
              max-w-[18vw]
            "
          />

          <Guardian
            onClick={handleGuardianClick}
          />

          {isAuthenticated ? (
            <>
              <Notifications />

              <Passport />

              <UserMenu />
            </>
          ) : (
            <GetStartedButton onClick={handleGetStarted} />
          )}
        </div>
      </div>

      {/* =======================================================
          ESPRIT SAGE
      ======================================================== */}

      <GuardianPanel
        open={guardianOpen}
        onClose={handleGuardianClose}
      />
    </>
  );
}