import { useEffect } from "react";
import type { DocumentLanguage } from "./language";

export function useDocumentSeo(title: string, description: string, language: DocumentLanguage, provisional = false) {
  useEffect(() => {
    const previousTitle = document.title;
    const previousLanguage = document.documentElement.lang;
    document.title = `${title} | HERITIA`;
    document.documentElement.lang = language;
    const previous: Array<[HTMLMetaElement, string | null]> = [];
    for (const [name, content] of [
      ["description", description],
      ["og:title", `${title} | HERITIA`],
      ["og:description", description],
      ["robots", provisional ? "noindex,follow" : "index,follow"],
    ]) {
      const selector = name.startsWith("og:") ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.head.querySelector<HTMLMetaElement>(selector);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(name.startsWith("og:") ? "property" : "name", name);
        document.head.appendChild(meta);
      }
      previous.push([meta, meta.getAttribute("content")]);
      meta.setAttribute("content", content);
    }
    return () => {
      document.title = previousTitle;
      document.documentElement.lang = previousLanguage;
      for (const [meta, content] of previous) {
        if (content === null) meta.remove();
        else meta.setAttribute("content", content);
      }
    };
  }, [title, description, language, provisional]);
}
