import { useContext } from "react";
import { ExpeditionsContext } from "../context/expeditions-context";

export function useExpeditions() {
  const context = useContext(ExpeditionsContext);
  if (!context) throw new Error("ExpeditionsProvider est requis.");
  return context;
}
