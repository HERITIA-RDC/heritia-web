import { useEffect, useState } from "react";
import { explorerService } from "../services/explorer.service";
import type { ExplorerResource, ExplorerTopic } from "../types/explorer.types";

export function useExplorerTopics(): ExplorerResource<ExplorerTopic[]> {
  const [resource, setResource] = useState<ExplorerResource<ExplorerTopic[]>>({
    status: "loading",
  });

  useEffect(() => {
    let active = true;

    explorerService.listTopics().then(
      (topics) => {
        if (!active) return;
        setResource(
          topics.length
            ? { status: "ready", data: topics }
            : { status: "empty" },
        );
      },
      () => {
        if (active) {
          setResource({
            status: "error",
            message:
              "Les chemins d'exploration sont momentanément indisponibles.",
          });
        }
      },
    );

    return () => {
      active = false;
    };
  }, []);

  return resource;
}
