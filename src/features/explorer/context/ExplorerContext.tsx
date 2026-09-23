/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from "react";
import type { GuardianExplorerContext } from "../types/explorer.types";
import type { GuardianChronologyContext } from "@/features/chronology/types/chronology.types";
import type { GuardianMuseumContext } from "@/features/museum/types/museum.types";

type GuardianActiveContext =
  GuardianExplorerContext | GuardianChronologyContext | GuardianMuseumContext;

interface ExplorerContextValue {
  active: GuardianActiveContext | null;
  setActive: (context: GuardianActiveContext | null) => void;
}

const ExplorerContext = createContext<ExplorerContextValue | null>(null);

// Seul le sujet courant est partagé : il sert au Gardien de la Mémoire.
// La recherche, les filtres et les panneaux locaux restent dans leurs composants.
export function ExplorerProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<GuardianActiveContext | null>(null);

  return (
    <ExplorerContext.Provider value={{ active, setActive }}>
      {children}
    </ExplorerContext.Provider>
  );
}

export function useExplorerContext() {
  const context = useContext(ExplorerContext);
  if (!context) {
    throw new Error("ExplorerProvider est requis pour le contexte Explorer.");
  }
  return context;
}
