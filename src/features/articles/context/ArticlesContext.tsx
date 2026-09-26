import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { articlesService } from "../services/articles.service";
import type { ArticlesResource } from "../types/articles.types";
import { ArticlesContext } from "./articles-context";

// Le provider reste dans un module de composants dédié pour préserver le HMR.
export function ArticlesProvider({ children }: { children: ReactNode }) {
  const [resource, setResource] = useState<ArticlesResource>({
    status: "loading",
  });
  const [requestKey, setRequestKey] = useState(0);

  const reload = useCallback(() => {
    setResource({ status: "loading" });
    setRequestKey((current) => current + 1);
  }, []);

  useEffect(() => {
    let active = true;

    articlesService.snapshot().then(
      (data) => {
        if (!active) return;
        setResource(
          data.articles.length > 0
            ? { status: "ready", data }
            : { status: "empty", data },
        );
      },
      () => {
        if (!active) return;
        setResource({
          status: "error",
          message:
            "Les récits HERITIA sont momentanément indisponibles. Vous pouvez réessayer dans quelques instants.",
        });
      },
    );

    return () => {
      active = false;
    };
  }, [requestKey]);

  const value = useMemo(() => ({ resource, reload }), [reload, resource]);

  return (
    <ArticlesContext.Provider value={value}>
      {children}
    </ArticlesContext.Provider>
  );
}
