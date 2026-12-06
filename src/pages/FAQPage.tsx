import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Search, X } from "lucide-react";
import { getFaq } from "@/features/institutional/content";
import { LanguageSelector, useDocumentLanguage } from "@/features/institutional/language";
import { useDocumentSeo } from "@/features/institutional/useDocumentSeo";
import "@/features/institutional/institutional.css";

const normalized = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();

export function FAQPage() {
  const { language } = useDocumentLanguage();
  const content = getFaq(language);
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const search = normalized(query.trim());
  const categories = useMemo(() => content.categories
    .filter((category) => categoryId === "all" || category.id === categoryId)
    .map((category) => ({
      ...category,
      questions: category.questions.filter((item) =>
        !search || normalized(`${category.title} ${item.question} ${item.answer}`).includes(search)),
    }))
    .filter((category) => category.questions.length > 0), [content, categoryId, search]);
  useDocumentSeo(content.title, content.introduction, language);
  return (
    <div className="heritia-faq">
      <header className="heritia-faq__hero">
        <div className="heritia-faq__top"><span className="heritia-eyebrow">HERITIA</span><LanguageSelector /></div>
        <h1>{content.title}</h1>
        <p>{content.introduction}</p>
        <label className="heritia-search">
          <Search size={20} aria-hidden="true" />
          <span className="sr-only">{language === "fr" ? "Rechercher dans les questions et réponses" : "Search questions and answers"}</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={language === "fr" ? "Rechercher une question ou un sujet…" : "Search a question or topic…"} type="search" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label={language === "fr" ? "Effacer la recherche" : "Clear search"}><X size={18} /></button>}
        </label>
      </header>
      <div className="heritia-faq__layout">
        <nav className="heritia-faq__categories" aria-label={language === "fr" ? "Catégories de questions" : "Question categories"}>
          <button type="button" className={categoryId === "all" ? "is-active" : ""} onClick={() => setCategoryId("all")}>{language === "fr" ? "Toutes les catégories" : "All categories"}</button>
          {content.categories.map((category) => <button key={category.id} type="button" className={categoryId === category.id ? "is-active" : ""} onClick={() => setCategoryId(category.id)}>{category.title}</button>)}
        </nav>
        <div className="heritia-faq__answers" aria-live="polite">
          {categories.length ? categories.map((category) => (
            <section key={category.id} id={category.id}>
              <h2>{category.title}</h2>
              {category.questions.map((item) => <details key={item.id} className="heritia-faq__item" id={item.id}>
                <summary><span>{item.question}</span><ChevronDown size={20} aria-hidden="true" /></summary>
                <div className="heritia-faq__answer">{item.answer.split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
              </details>)}
            </section>
          )) : <div className="heritia-faq__empty"><h2>{language === "fr" ? "Aucun résultat" : "No results"}</h2><p>{language === "fr" ? "Essayez une autre recherche ou consultez la documentation." : "Try another search or browse the documentation."}</p><button type="button" onClick={() => { setQuery(""); setCategoryId("all"); }}>{language === "fr" ? "Réinitialiser" : "Reset"}</button></div>}
          <nav className="heritia-related" aria-label={language === "fr" ? "Autres ressources" : "Other resources"}>
            <Link to="/documentation">{language === "fr" ? "Consulter la documentation" : "Browse the documentation"} <span aria-hidden="true">→</span></Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
