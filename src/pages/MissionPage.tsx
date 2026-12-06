import { Link } from "react-router-dom";
import missionImage from "@/assets/images/heritia-main.jpg";
import { getDocument } from "@/features/institutional/content";
import { InstitutionalSections } from "@/features/institutional/InstitutionalSections";
import { LanguageSelector, useDocumentLanguage } from "@/features/institutional/language";
import { useDocumentSeo } from "@/features/institutional/useDocumentSeo";
import "@/features/institutional/institutional.css";

export function MissionPage() {
  const { language } = useDocumentLanguage();
  const blocks = getDocument("mission", language);
  const title = blocks[0].text;
  const slogan = blocks[1].text;
  useDocumentSeo(title, slogan, language);
  return (
    <div className="heritia-institutional heritia-mission">
      <header className="heritia-institutional-hero">
        <div className="heritia-institutional-hero__copy">
          <LanguageSelector />
          <p className="heritia-eyebrow">HERITIA</p>
          <h1>{title}</h1>
          <p className="heritia-institutional-hero__lead">{slogan}</p>
        </div>
        <img src={missionImage} alt="" className="heritia-institutional-hero__image" />
      </header>
      <div className="heritia-institutional-body">
        <InstitutionalSections blocks={blocks.slice(2)} kind="mission" />
        <nav className="heritia-related" aria-label={language === "fr" ? "Poursuivre la lecture" : "Continue reading"}>
          <Link to="/a-propos">{language === "fr" ? "À propos de HERITIA" : "About HERITIA"} <span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </div>
  );
}
