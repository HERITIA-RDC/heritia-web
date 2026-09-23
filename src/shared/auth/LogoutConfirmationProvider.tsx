/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import { ConfirmDialog } from "@/shared/components/feedback";
import { useAuth } from "./use-auth";

interface LogoutConfirmationValue {
  requestLogout: () => void;
}

const LogoutConfirmationContext = createContext<LogoutConfirmationValue | null>(
  null,
);

export function LogoutConfirmationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const value = useMemo(() => ({ requestLogout: () => setOpen(true) }), []);

  function confirmLogout() {
    signOut();
    navigate("/", { replace: true });
  }

  return (
    <LogoutConfirmationContext.Provider value={value}>
      {children}
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Se déconnecter ?"
        description="Êtes-vous sûr de vouloir vous déconnecter de votre espace HERITIA ?"
        confirmLabel="Oui, me déconnecter"
        cancelLabel="Non, rester connecté"
        destructive
        onConfirm={confirmLogout}
      />
    </LogoutConfirmationContext.Provider>
  );
}

export function useLogoutConfirmation() {
  const value = useContext(LogoutConfirmationContext);
  if (!value) throw new Error("LogoutConfirmationProvider est requis.");
  return value;
}
