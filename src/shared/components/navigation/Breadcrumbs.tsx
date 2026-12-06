import { Link, useLocation } from "react-router-dom";
import { explorerTopics } from "@/features/explorer/data/explorer-catalog";
import { chronologyMenu } from "./Navbar/config/chronology";
import { userDestinations } from "@/features/user/data/user-content";
import { useDocumentLanguage } from "@/features/institutional/language";

type Crumb = { label: string; to?: string };

const publicTitles: Record<string, string> = {
  musee: "Musée",
  articles: "Articles",
  expeditions: "Expéditions",
  communautes: "Communautés",
  "a-propos": "À propos",
  mission: "Notre mission",
  faq: "FAQ",
  documentation: "Documentation",
  conditions: "Conditions d’utilisation",
  confidentialite: "Politique de confidentialité",
  "reseaux-sociaux": "Réseaux sociaux",
};

const museumTitles: Record<string, string> = {
  collections: "Collections",
  objets: "Objets",
  institutions: "Musées & institutions",
  expositions: "Expositions",
  visites: "Visites guidées",
  archives: "Archives",
  arts: "Arts & œuvres",
  evenements: "Événements",
  actualites: "Actualités",
  bibliotheque: "Bibliothèque",
};

const sectionTitles: Record<string, string> = {
  "a-la-une": "À la une",
  "culture-societe": "Culture & société",
  temoignages: "Témoignages",
  actualites: "Actualités",
  "lieux-historiques": "Lieux historiques",
  "patrimoine-naturel": "Patrimoine naturel",
  defis: "Défis",
  badges: "Badges",
};

function readableSegment(segment: string): string {
  const normalized = segment.replace(/[-_]+/g, " ");
  return normalized.charAt(0).toLocaleUpperCase("fr") + normalized.slice(1);
}

function trail(pathname: string, language: "fr" | "en"): Crumb[] {
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length) return [];
  const home: Crumb = { label: "Accueil", to: "/" };
  const englishDocumentTitles: Record<string, string> = {
    "a-propos": "About HERITIA",
    mission: "Our mission",
    faq: "FAQ",
    documentation: "Documentation",
    conditions: "Terms of use",
    confidentialite: "Privacy policy",
  };
  if (language === "en" && englishDocumentTitles[parts[0]]) {
    return [{ label: "Home", to: "/" }, { label: englishDocumentTitles[parts[0]] }];
  }

  if (parts[0] === "explorer") {
    const topic = explorerTopics.find((item) => item.slug === parts[1]);
    return [
      home,
      { label: "Explorer", to: parts[1] ? "/explorer" : undefined },
      ...(parts[1] ? [{ label: topic?.title ?? parts[1] }] : []),
    ];
  }
  if (parts[0] === "chronologie") {
    const item = chronologyMenu.megaMenu?.columns
      .flatMap((column) => column.sections.flatMap((section) => section.items))
      .find((entry) => entry.href.endsWith(`/${parts[1]}`));
    return [
      home,
      { label: "Chronologie", to: parts[1] ? "/chronologie" : undefined },
      ...(parts[1] ? [{ label: item?.title ?? parts[1] }] : []),
    ];
  }
  if (parts[0] === "musee") {
    return [
      home,
      { label: "Musée", to: parts[1] ? "/musee" : undefined },
      ...(parts[1]
        ? [{
            label: museumTitles[parts[1]] ?? readableSegment(parts[1]),
            ...(parts[2] ? { to: `/musee/${parts[1]}` } : {}),
          }]
        : []),
      ...(parts[2] ? [{ label: readableSegment(parts[2]) }] : []),
    ];
  }
  if (parts[0] === "articles" || parts[0] === "expeditions") {
    const articles = parts[0] === "articles";
    const root = articles ? "Articles" : "Expéditions";
    const detail = parts[1] === "lire" || parts[1] === "parcours";
    return [
      home,
      { label: root, to: parts[1] ? `/${parts[0]}` : undefined },
      ...(parts[1]
        ? [{
            label: detail
              ? articles ? "Lecture" : "Parcours"
              : sectionTitles[parts[1]] ?? readableSegment(parts[1]),
            ...(parts[2] ? { to: `/${parts[0]}` } : {}),
          }]
        : []),
      ...(parts[2] ? [{ label: readableSegment(parts[2]) }] : []),
    ];
  }
  if (parts[0] === "profile") {
    const destination = userDestinations.find((item) => item.href === pathname);
    return [
      home,
      { label: "Mon profil", to: parts[1] ? "/profile" : undefined },
      ...(parts[1]
        ? [{ label: destination?.label ?? readableSegment(parts[1]) }]
        : []),
    ];
  }
  const destination = userDestinations.find((item) => item.href === pathname);
  return [
    home,
    { label: destination?.label ?? publicTitles[parts[0]] ?? parts[0] },
  ];
}

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const { language } = useDocumentLanguage();
  const crumbs = trail(pathname, language);
  if (!crumbs.length) return null;
  const parent = crumbs[crumbs.length - 2];

  return (
    <nav
      aria-label="Fil d’Ariane"
      className="border-b border-slate-100 bg-white px-5 py-2.5 text-xs text-slate-500 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="sm:hidden">
          <Link
            to={parent?.to ?? "/"}
            className="inline-flex min-h-8 items-center font-semibold text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            ← {parent?.label ?? "Accueil"}
          </Link>
        </div>
        <ol className="hidden min-w-0 items-center gap-2 sm:flex">
          {crumbs.map((crumb, index) => (
            <li
              key={`${crumb.label}-${index}`}
              className="flex min-w-0 items-center gap-2"
            >
              {index > 0 && (
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
              )}
              {crumb.to ? (
                <Link
                  to={crumb.to}
                  className="truncate hover:text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className="truncate font-semibold text-slate-700"
                >
                  {crumb.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
