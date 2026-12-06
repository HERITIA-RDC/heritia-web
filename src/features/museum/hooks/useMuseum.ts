import { useCallback, useEffect, useState } from "react";
import { museumService } from "../services/museum.service";
import type { MuseumResource, MuseumSnapshot } from "../types/museum.types";
import { publicContentErrorMessage } from "@/services/public-content.api";

export function useMuseum(): {
  resource: MuseumResource<MuseumSnapshot>;
  reload: () => void;
} {
  const [resource, setResource] = useState<MuseumResource<MuseumSnapshot>>({
    status: "loading",
  });
  const [requestKey, setRequestKey] = useState(0);
  const reload = useCallback(() => {
    setResource({ status: "loading" });
    setRequestKey((value) => value + 1);
  }, []);

  useEffect(() => {
    let active = true;
    museumService
      .snapshot()
      .then((data) => {
        if (!active) return;
        const isEmpty = Object.values(data).every(
          (items) => items.length === 0,
        );
        setResource(
          isEmpty ? { status: "empty", data } : { status: "ready", data },
        );
      })
      .catch((error: unknown) => {
        if (active)
          setResource({
            status: "error",
            message: publicContentErrorMessage(error, "Le Musée"),
          });
      });
    return () => {
      active = false;
    };
  }, [requestKey]);

  return { resource, reload };
}
