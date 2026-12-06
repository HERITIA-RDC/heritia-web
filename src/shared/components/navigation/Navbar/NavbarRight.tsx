import { UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "@/shared/auth";
import { GuardianPanel } from "@/features/guardian/components/GuardianPanel";
import { MobileNavigation } from "./MobileNavigation";
import { Guardian } from "./Guardian";
import {
  NotificationPanel,
  NOTIFICATION_PANEL_ID,
  Notifications,
} from "./Notifications";
import { UserMenu } from "./UserMenu";
import { GetStartedButton, LoginButton } from "./VisitorActions";
import { useNavbar } from "./use-navbar";
import { usePlayerCommunications } from "@/features/user/communications/PlayerCommunicationsContext";

export function NavbarRight() {
  const {
    guardianOpen,
    notificationsOpen,
    setGuardianOpen,
    setNotificationsOpen,
  } = useNavbar();
  const { isAuthenticated, user } = useAuth();
  const {
    unreadNotificationCount,
  } = usePlayerCommunications();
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
      <div className="ml-auto flex shrink-0 items-center gap-2 2xl:hidden">
        <Guardian compact onClick={toggleGuardian} />
        {isAuthenticated && (
          <Notifications
            compact
            count={unreadNotificationCount}
            hasUnread={unreadNotificationCount > 0}
            onClick={toggleNotifications}
            expanded={notificationsOpen}
            controls={NOTIFICATION_PANEL_ID}
          />
        )}
        {isAuthenticated && (
          <UserMenu
            compact
            name={user?.name}
            role={user?.role}
            avatar={user?.avatar}
          />
        )}
        {!isAuthenticated && (
          <Link
            to="/auth/login"
            aria-label="Se connecter à son compte"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--heritia-blue-line)] text-[var(--heritia-blue)] transition hover:bg-[var(--heritia-blue-wash)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--heritia-green)]"
          >
            <UserRound aria-hidden="true" className="h-5 w-5" />
          </Link>
        )}
        <MobileNavigation />
      </div>

      <div className="ml-2 hidden shrink-0 items-center gap-2 2xl:flex">
        <Guardian compact onClick={toggleGuardian} />
        {isAuthenticated ? (
          <>
            <Notifications
              compact
              count={unreadNotificationCount}
              hasUnread={unreadNotificationCount > 0}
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
        <GuardianPanel open onClose={() => setGuardianOpen(false)} />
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
