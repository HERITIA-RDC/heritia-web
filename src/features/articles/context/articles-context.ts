import { createContext } from "react";

import type { ArticlesResource } from "../types/articles.types";

export interface ArticlesContextValue {
  resource: ArticlesResource;
  reload: () => void;
}

export const ArticlesContext = createContext<ArticlesContextValue | null>(null);
