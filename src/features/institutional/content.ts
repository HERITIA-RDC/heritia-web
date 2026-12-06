import aboutFr from "@/content/fr/about.md?raw";
import missionFr from "@/content/fr/mission.md?raw";
import documentationFr from "@/content/fr/documentation.md?raw";
import termsFr from "@/content/fr/terms.md?raw";
import privacyFr from "@/content/fr/privacy.md?raw";
import faqFr from "@/content/fr/faq.json";
import aboutEn from "@/content/en/about.md?raw";
import missionEn from "@/content/en/mission.md?raw";
import documentationEn from "@/content/en/documentation.md?raw";
import termsEn from "@/content/en/terms.md?raw";
import privacyEn from "@/content/en/privacy.md?raw";
import faqEn from "@/content/en/faq.json";
import type { DocumentLanguage } from "./language";

export type DocumentKind = "about" | "mission" | "documentation" | "terms" | "privacy";
export type ContentBlock = {
  type: "heading" | "paragraph";
  level?: number;
  id?: string;
  text: string;
};
export type FaqCategory = {
  id: string;
  title: string;
  questions: { id: string; question: string; answer: string }[];
};
export type FaqContent = {
  title: string;
  introduction: string;
  categories: FaqCategory[];
};

const documents = {
  fr: { about: aboutFr, mission: missionFr, documentation: documentationFr, terms: termsFr, privacy: privacyFr },
  en: { about: aboutEn, mission: missionEn, documentation: documentationEn, terms: termsEn, privacy: privacyEn },
};

export function getDocument(kind: DocumentKind, language: DocumentLanguage): ContentBlock[] {
  const sections: number[] = [0, 0, 0, 0];
  return documents[language][kind]
    .trim()
    .split(/\n\s*\n/)
    .map((part) => {
      const heading = /^(#{1,3}) (.*)$/s.exec(part);
      if (!heading) return { type: "paragraph", text: part } as ContentBlock;
      const level = heading[1].length;
      sections[level] += 1;
      for (let i = level + 1; i < sections.length; i += 1) sections[i] = 0;
      const id = level === 1
        ? "document-title"
        : level === 2
          ? `section-${String(sections[2]).padStart(2, "0")}`
          : `section-${String(sections[2]).padStart(2, "0")}-${String(sections[3]).padStart(2, "0")}`;
      return { type: "heading", level, id, text: heading[2] } as ContentBlock;
    });
}

export function getFaq(language: DocumentLanguage): FaqContent {
  return language === "fr" ? faqFr : faqEn;
}

export const documentRoutes = {
  about: "/a-propos",
  mission: "/mission",
  documentation: "/documentation",
  terms: "/conditions",
  privacy: "/confidentialite",
} as const;

export const legalReviewPending: Readonly<Record<"terms" | "privacy", boolean>> = {
  terms: true,
  privacy: true,
};
