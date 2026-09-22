import { useEffect, useState } from "react";
import { chronologyService } from "../services/chronology.service";
import type { ChronologyDataset } from "../types/chronology.types";

type ChronologyResource =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ready"; data: ChronologyDataset };

export function useChronology(): ChronologyResource {
  const [resource, setResource] = useState<ChronologyResource>({
    status: "loading",
  });

  useEffect(() => {
    let active = true;
    chronologyService.getDataset().then(
      (data) => {
        if (active)
          setResource(
            data.periods.length
              ? { status: "ready", data }
              : { status: "empty" },
          );
      },
      () => {
        if (active)
          setResource({
            status: "error",
            message: "La Chronologie est momentanément indisponible.",
          });
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return resource;
}
