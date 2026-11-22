import { useNavigate } from "react-router-dom";

import { useAuth } from "@/shared/auth";

import { lazy, Suspense } from "react";
const GuardianPanel = lazy(() =>
  import("@/features/guardian/components/GuardianPanel").then((module) => ({
    default: module.GuardianPanel,
  })),
);
import { MobileNavigation } from "./MobileNavigation";
import { Guardian } from "./Guardian";
import {
  NotificationPanel,
  NOTIFICATION_PANEL_ID,
  Notifications,
} from "./Notifications";
import { Search } from "./Search";
import { UserMenu } from "./UserMenu";
import { GetStartedButton, LoginButton } from "./VisitorActions";
import { useNavbar } from "./use-navbar";

export function NavbarRight() {
  const {
    guardianOpen,
    notificationsOpen,
    setGuardianOpen,
    setNotificationsOpen,
  } = useNavbar();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const toggleNotifications = () => {
    setGuardianOpen(false);
    setNotificationsOpen(!notificationsOpen);
  };
  const toggleGuardian = () => {
    setNotificationsOpen(false);
    setGuardianOpen(!guardianOpen);
  };

  return (
    <>
      <div className="ml-auto flex shrink-0 items-center gap-2 xl:hidden">
        <Search compact className="hidden sm:inline-flex" />
        <Guardian compact onClick={toggleGuardian} />
        {isAuthenticated && (
          <>
            <Notifications
              compact
              className="hidden sm:inline-flex"
              onClick={toggleNotifications}
              expanded={notificationsOpen}
              controls={NOTIFICATION_PANEL_ID}
            />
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

      <div className="ml-2 hidden shrink-0 items-center gap-2 xl:flex">
        <Search compact />
        <Guardian compact onClick={toggleGuardian} />
        {isAuthenticated ? (
          <>
            <Notifications
              compact
              onClick={toggleNotifications}
              expanded={notificationsOpen}
              controls={NOTIFICATION_PANEL_ID}
            />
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

      {isAuthenticated && (
        <NotificationPanel
          open={notificationsOpen}
          onClose={() => setNotificationsOpen(false)}
        />
      )}
    </>
  );
}
