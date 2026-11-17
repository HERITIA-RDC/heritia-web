import { useCallback, useEffect, useState } from "react";
import { explorerService } from "../services/explorer.service";
import type { ExplorerResource, ExplorerTopic } from "../types/explorer.types";
import { publicContentErrorMessage } from "@/services/public-content.api";

export function useExplorerTopics(): {
  resource: ExplorerResource<ExplorerTopic[]>;
  reload: () => void;
} {
  const [resource, setResource] = useState<ExplorerResource<ExplorerTopic[]>>({
    status: "loading",
  });
  const [requestKey, setRequestKey] = useState(0);
  const reload = useCallback(() => {
    setResource({ status: "loading" });
    setRequestKey((value) => value + 1);
  }, []);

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
      (error) => {
        if (active) {
          setResource({
            status: "error",
            message: publicContentErrorMessage(error, "Les contenus Explorer"),
          });
        }
      },
    );

    return () => {
      active = false;
    };
  }, [requestKey]);

  return { resource, reload };
}
