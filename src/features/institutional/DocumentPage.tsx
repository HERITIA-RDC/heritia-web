import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ChevronDown, Printer, Search } from "lucide-react";
import { getDocument, legalReviewPending, type DocumentKind, type ContentBlock } from "./content";
import { DocumentText } from "./DocumentText";
import { LanguageSelector, useDocumentLanguage } from "./language";
import { useDocumentSeo } from "./useDocumentSeo";
import "./institutional.css";

const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();

function documentSearch(blocks: ContentBlock[], query: string) {
  const hits = new Map<string, { id: string; title: string; excerpt: string }>();
  let chapter: ContentBlock | undefined;
  let subsection: ContentBlock | undefined;
  for (const block of blocks) {
    if (block.type === "heading" && block.level === 2) {
      chapter = block;
      subsection = undefined;
    } else if (block.type === "heading" && block.level === 3) {
      subsection = block;
    }
    if (!query || !normalize(block.text).includes(query)) continue;
    const target = block.type === "heading" ? block : subsection ?? chapter;
    if (!target?.id || hits.has(target.id)) continue;
    hits.set(target.id, {
      id: target.id,
      title: target.text,
      excerpt: block.type === "paragraph" ? block.text.slice(0, 145) : "",
    });
  }
  return [...hits.values()];
}

export function DocumentPage({ kind }: { kind: Extract<DocumentKind, "documentation" | "terms" | "privacy"> }) {
  const { language } = useDocumentLanguage();
  const blocks = getDocument(kind, language);
  const title = blocks[0].text;
  const provisional = kind === "documentation" ? false : legalReviewPending[kind];
  const description = kind === "documentation"
    ? blocks[1].text
    : language === "fr" ? `Consultez ${title} de HERITIA.` : `Read HERITIA's ${title}.`;
  const headings = blocks.filter((block) => block.type === "heading" && (block.level === 2 || block.level === 3));
  const chapters = headings.filter((block) => block.level === 2);
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState("");
  const results = documentSearch(blocks, normalize(query.trim()));
  useDocumentSeo(title, description, language, provisional);

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>(".heritia-document-text h2[id], .heritia-document-text h3[id]"));
    const update = () => {
      const current = headings.filter((heading) => heading.getBoundingClientRect().top <= 150).at(-1);
      setActiveId(current?.id ?? headings[0]?.id ?? "");
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      window.requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }
    return () => window.removeEventListener("scroll", update);
  }, [language, kind]);

  const sidebar = (
    <>
      <label className="heritia-doc-search">
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">{language === "fr" ? "Rechercher dans le document" : "Search this document"}</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={language === "fr" ? "Rechercher…" : "Search…"} />
      </label>
      {query.trim() && <p className="heritia-doc-count" role="status">{results.length} {language === "fr" ? "résultat(s)" : "result(s)"}</p>}
      {query.trim() ? (
        <>
          <ol className="heritia-doc-nav-list heritia-doc-results">
            {results.map((result) => <li key={result.id}>
              <a href={`#${result.id}`} onClick={() => setQuery("")}>
                <strong>{result.title}</strong>
                {result.excerpt && <small>{result.excerpt}</small>}
              </a>
            </li>)}
          </ol>
          {!results.length && <p className="heritia-doc-count">{language === "fr" ? "Aucun passage trouvé. Essayez un autre terme." : "No passage found. Try another term."}</p>}
          <button type="button" className="heritia-doc-reset" onClick={() => setQuery("")}>{language === "fr" ? "Effacer la recherche" : "Clear search"}</button>
        </>
      ) : <ol className="heritia-doc-nav-list">
        {chapters.map((chapter) => (
          <li key={chapter.id}>
            <a href={`#${chapter.id}`} className={activeId === chapter.id ? "is-active" : ""}>{chapter.text}</a>
            {kind === "documentation" && (
              <ol>
                {headings.filter((heading) => heading.level === 3 && heading.id?.startsWith(`${chapter.id}-`)).map((heading) => (
                  <li key={heading.id}><a href={`#${heading.id}`} className={activeId === heading.id ? "is-active" : ""}>{heading.text}</a></li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>}
    </>
  );

  return (
    <div className="heritia-document-page">
      <header className="heritia-document-hero">
        <div className="heritia-document-hero__top"><span className="heritia-eyebrow"><BookOpen size={16} aria-hidden="true" /> HERITIA</span><LanguageSelector /></div>
        <h1>{title}</h1>
        {kind === "documentation" ? <p>{blocks[1].text}</p> : <div className="heritia-legal-metadata"><DocumentText blocks={blocks.slice(1, 3)} /></div>}
        {provisional && <p className="heritia-legal-status">{language === "fr" ? "Document en attente de validation juridique professionnelle" : "Document pending professional legal review"}</p>}
        {kind !== "documentation" && <button type="button" className="heritia-print" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />{language === "fr" ? "Imprimer ou enregistrer en PDF" : "Print or save as PDF"}</button>}
      </header>
      <div className="heritia-document-layout">
        <aside className="heritia-document-sidebar" aria-label={language === "fr" ? "Navigation documentaire" : "Document navigation"}>
          <h2>{language === "fr" ? "Dans ce document" : "In this document"}</h2>
          {sidebar}
        </aside>
        <details className="heritia-document-mobile-nav">
          <summary>{language === "fr" ? "Sommaire et recherche" : "Contents and search"} <ChevronDown size={19} aria-hidden="true" /></summary>
          <div>{sidebar}</div>
        </details>
        <article className="heritia-document-main">
          <DocumentText blocks={blocks.slice(kind === "documentation" ? 2 : 3)} />
          <nav className="heritia-related" aria-label={language === "fr" ? "Autres ressources" : "Other resources"}>
            {kind === "documentation" ? <Link to="/faq">{language === "fr" ? "Consulter la FAQ" : "Browse the FAQ"} <span aria-hidden="true">→</span></Link>
              : <Link to={kind === "terms" ? "/confidentialite" : "/conditions"}>{kind === "terms" ? (language === "fr" ? "Politique de confidentialité" : "Privacy policy") : (language === "fr" ? "Conditions d’utilisation" : "Terms of use")} <span aria-hidden="true">→</span></Link>}
          </nav>
        </article>
        <aside className="heritia-document-toc" aria-label={language === "fr" ? "Sommaire" : "Table of contents"}>
          <h2>{language === "fr" ? "Sur cette page" : "On this page"}</h2>
          <ol>{chapters.map((chapter) => <li key={chapter.id}><a href={`#${chapter.id}`} className={activeId === chapter.id ? "is-active" : ""}>{chapter.text}</a></li>)}</ol>
        </aside>
      </div>
    </div>
  );
}
