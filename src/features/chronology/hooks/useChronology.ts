import { useCallback, useEffect, useState } from "react";
import { chronologyService } from "../services/chronology.service";
import type { ChronologyDataset } from "../types/chronology.types";
import { publicContentErrorMessage } from "@/services/public-content.api";

type ChronologyResource =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ready"; data: ChronologyDataset };

export function useChronology(): {
  resource: ChronologyResource;
  reload: () => void;
} {
  const [resource, setResource] = useState<ChronologyResource>({
    status: "loading",
  });
  const [requestKey, setRequestKey] = useState(0);
  const reload = useCallback(() => {
    setResource({ status: "loading" });
    setRequestKey((value) => value + 1);
  }, []);

  useEffect(() => {
    let active = true;
    chronologyService.getDataset().then(
      (data) => {
        if (active)
          setResource(
            data.periods.length || data.references.length || data.events.length
              ? { status: "ready", data }
              : { status: "empty" },
          );
      },
      (error) => {
        if (active)
          setResource({
            status: "error",
            message: publicContentErrorMessage(error, "La Chronologie"),
          });
      },
    );
    return () => {
      active = false;
    };
  }, [requestKey]);

  return { resource, reload };
}
