import { createContext } from "react";
import type { ExpeditionsResource } from "../types/expeditions.types";

export interface ExpeditionsContextValue {
  resource: ExpeditionsResource;
  reload: () => void;
}

export const ExpeditionsContext = createContext<ExpeditionsContextValue | null>(
  null,
);
