/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from "react";

export type DocumentLanguage = "fr" | "en";

const LanguageContext = createContext<{
  language: DocumentLanguage;
  setLanguage: (language: DocumentLanguage) => void;
} | null>(null);

export function DocumentLanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<DocumentLanguage>(() =>
    typeof window !== "undefined" && window.localStorage.getItem("heritia-document-language") === "en"
      ? "en"
      : "fr",
  );
  const setLanguage = (next: DocumentLanguage) => {
    updateLanguage(next);
    window.localStorage.setItem("heritia-document-language", next);
  };
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useDocumentLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("DocumentLanguageProvider manquant");
  return value;
}

export function LanguageSelector() {
  const { language, setLanguage } = useDocumentLanguage();
  return (
    <div className="heritia-language" role="group" aria-label={language === "fr" ? "Langue du document" : "Document language"}>
      <button type="button" className={language === "fr" ? "is-active" : ""} aria-pressed={language === "fr"} onClick={() => setLanguage("fr")}>FR</button>
      <button type="button" className={language === "en" ? "is-active" : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
    </div>
  );
}
