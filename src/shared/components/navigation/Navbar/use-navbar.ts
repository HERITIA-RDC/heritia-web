import { useContext } from "react";

import {
  NavbarContext,
  type NavbarContextState,
} from "./navbar.context";

/**
 * Hook officiel de la Navbar.
 *
 * Permet d'accéder au contexte de navigation
 * de manière sécurisée.
 */
export function useNavbar(): NavbarContextState {
  const context = useContext(NavbarContext);

  if (context === undefined) {
    throw new Error(
      "useNavbar must be used within a NavbarProvider.",
    );
  }

  return context;
}