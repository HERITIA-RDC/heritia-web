import { useEffect, useState } from "react";
import { museumService } from "../services/museum.service";
import type { MuseumResource, MuseumSnapshot } from "../types/museum.types";

export function useMuseum(): MuseumResource<MuseumSnapshot> {
  const [resource, setResource] = useState<MuseumResource<MuseumSnapshot>>({
    status: "loading",
  });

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
      .catch(() => {
        if (active)
          setResource({
            status: "error",
            message: "Le Musée ne peut pas charger ses données pour le moment.",
          });
      });
    return () => {
      active = false;
    };
  }, []);

  return resource;
}
