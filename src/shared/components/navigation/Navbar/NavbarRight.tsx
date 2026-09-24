import { useNavigate } from "react-router-dom";

import { useAuth } from "@/shared/auth";
import { useToast } from "@/shared/components/feedback/Toast/useToast";

import { lazy, Suspense } from "react";
import { Guardian } from "./Guardian/Guardian";
const GuardianPanel = lazy(() =>
  import("@/features/guardian/components/GuardianPanel").then((module) => ({
    default: module.GuardianPanel,
  })),
);
import { MobileNavigation } from "./MobileNavigation";
import { Notifications } from "./Notifications";
import { Search } from "./Search";
import { UserMenu } from "./UserMenu";
import { GetStartedButton, LoginButton } from "./VisitorActions";
import { useNavbar } from "./use-navbar";

export function NavbarRight() {
  const { guardianOpen, setGuardianOpen } = useNavbar();
  const { isAuthenticated, user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const showNotifications = () =>
    toast.info("Notifications", "Vous n'avez aucune nouvelle notification.");

  return (
    <>
      <div className="flex shrink-0 items-center gap-1.5 2xl:hidden">
        <Search compact />
        <Guardian compact onClick={() => setGuardianOpen(!guardianOpen)} />
        {isAuthenticated && (
          <>
            <Notifications compact onClick={showNotifications} />
            <UserMenu
              compact
              name={user?.name}
              role={user?.role}
              avatar={user?.avatar}
            />
          </>
        )}
        <MobileNavigation />
      </div>

      <div className="hidden shrink-0 items-center gap-2 2xl:flex">
        <Search compact />
        <Guardian compact onClick={() => setGuardianOpen(!guardianOpen)} />
        {isAuthenticated ? (
          <>
            <Notifications compact onClick={showNotifications} />
            <UserMenu
              compact
              name={user?.name}
              role={user?.role}
              avatar={user?.avatar}
            />
          </>
        ) : (
          <>
            <LoginButton onClick={() => navigate("/auth/login")} />
            <GetStartedButton onClick={() => navigate("/auth")} />
          </>
        )}
      </div>

      {guardianOpen && (
        <Suspense
          fallback={
            <button
              onClick={() => setGuardianOpen(false)}
              className="fixed right-3 top-24 z-90 rounded-full bg-white p-4 shadow-lg"
              role="status"
            >
              Chargement du Gardien… · Fermer
            </button>
          }
        >
          <GuardianPanel open onClose={() => setGuardianOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
