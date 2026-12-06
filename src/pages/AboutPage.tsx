import { Link } from "react-router-dom";
import historyImage from "@/assets/images/heritia-history.jpg";
import { getDocument } from "@/features/institutional/content";
import { InstitutionalSections } from "@/features/institutional/InstitutionalSections";
import { LanguageSelector, useDocumentLanguage } from "@/features/institutional/language";
import { useDocumentSeo } from "@/features/institutional/useDocumentSeo";
import "@/features/institutional/institutional.css";

export function AboutPage() {
  const { language } = useDocumentLanguage();
  const blocks = getDocument("about", language);
  const title = blocks[0].text;
  const slogan = blocks[1].text;
  useDocumentSeo(title, slogan, language);
  return (
    <div className="heritia-institutional">
      <header className="heritia-institutional-hero">
        <div className="heritia-institutional-hero__copy">
          <LanguageSelector />
          <p className="heritia-eyebrow">HERITIA</p>
          <h1>{title}</h1>
          <p className="heritia-institutional-hero__lead">{slogan}</p>
        </div>
        <img src={historyImage} alt="" className="heritia-institutional-hero__image" />
      </header>
      <div className="heritia-institutional-body">
        <InstitutionalSections blocks={blocks.slice(2)} kind="about" />
        <nav className="heritia-related" aria-label={language === "fr" ? "Poursuivre la lecture" : "Continue reading"}>
          <Link to="/mission">{language === "fr" ? "Découvrir notre mission" : "Discover our mission"} <span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </div>
  );
}
