import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { expeditionsService } from "../services/expeditions.service";
import type { ExpeditionsResource } from "../types/expeditions.types";
import { ExpeditionsContext } from "./expeditions-context";
import { publicContentErrorMessage } from "@/services/public-content.api";

export function ExpeditionsProvider({ children }: { children: ReactNode }) {
  const [resource, setResource] = useState<ExpeditionsResource>({
    status: "loading",
  });
  const [requestKey, setRequestKey] = useState(0);
  const reload = useCallback(() => {
    setResource({ status: "loading" });
    setRequestKey((value) => value + 1);
  }, []);

  useEffect(() => {
    let active = true;
    expeditionsService.snapshot().then(
      (data) => {
        if (active)
          setResource(
            data.expeditions.length
              ? { status: "ready", data }
              : { status: "empty", data },
          );
      },
      (error) => {
        if (active)
          setResource({
            status: "error",
            message: publicContentErrorMessage(error, "Les expéditions"),
          });
      },
    );
    return () => {
      active = false;
    };
  }, [requestKey]);

  const value = useMemo(() => ({ resource, reload }), [resource, reload]);
  return (
    <ExpeditionsContext.Provider value={value}>
      {children}
    </ExpeditionsContext.Provider>
  );
}
