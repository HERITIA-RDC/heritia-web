import { AlertTriangle, ArrowRight, BookOpenText } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { Loader } from "@/shared/components/feedback/Loader";
import { Button } from "@/shared/components/ui/Button";

import { ArticleGrid } from "../components/ArticleGrid";
import { ArticlesHero } from "../components/ArticlesHero";
import { ArticlesNavigation } from "../components/ArticlesNavigation";
import { FeaturedArticle } from "../components/FeaturedArticle";
import {
  useArticles,
  useArticlesSection,
  useFeaturedArticle,
} from "../hooks/useArticles";
import type { ArticleSectionSlug } from "../types/articles.types";

const validSections: ArticleSectionSlug[] = [
  "a-la-une",
  "histoire",
  "culture-societe",
  "patrimoine",
  "dossiers",
  "temoignages",
  "actualites",
];

function isArticleSection(value?: string): value is ArticleSectionSlug {
  return Boolean(value && validSections.includes(value as ArticleSectionSlug));
}

export function ArticlesDashboard() {
  const { sectionSlug } = useParams();
  const navigate = useNavigate();
  const { resource, reload } = useArticles();
  const activeSection = isArticleSection(sectionSlug) ? sectionSlug : undefined;
  const articles = useArticlesSection(activeSection);
  const featuredArticle = useFeaturedArticle();

  if (resource.status === "loading") {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-white px-4">
        <Loader label="Chargement" />
      </main>
    );
  }

  if (resource.status === "error") {
    return (
      <main className="min-h-[65vh] bg-white">
        <EmptyState
          icon={AlertTriangle}
          eyebrow="LECTURE INTERROMPUE"
          title="Les récits ne peuvent pas être chargés"
          description={resource.message}
          action={{ label: "Réessayer", onClick: reload }}
        />
      </main>
    );
  }

  const { categories } = resource.data;

  if (sectionSlug && !activeSection) {
    return (
      <main className="min-h-[65vh] bg-white">
        <ArticlesNavigation categories={categories} />
        <EmptyState
          icon={BookOpenText}
          eyebrow="RUBRIQUE INTROUVABLE"
          title="Cette rubrique Articles n’existe pas"
          description="Retrouvez les récits et les catégories disponibles depuis la vue générale."
          action={{
            label: "Voir tous les Articles",
            onClick: () => navigate("/articles"),
          }}
        />
      </main>
    );
  }

  const category = categories.find((item) => item.slug === activeSection);
  const regularArticles = resource.data.articles.filter(
    (article) => article.id !== featuredArticle?.id,
  );

  return (
    <main className="min-h-screen bg-white">
      <ArticlesNavigation
        categories={categories}
        activeSection={activeSection}
      />

      {!activeSection ? <ArticlesHero /> : <SectionIntro category={category} />}

      <div
        id="articles-content"
        className="mx-auto max-w-7xl space-y-18 px-4 py-14 sm:px-6 sm:py-18 lg:space-y-24 lg:px-8 lg:py-22"
      >
        {!activeSection && featuredArticle && (
          <section aria-labelledby="featured-article-title">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
                  Sélection éditoriale
                </p>
                <h2
                  id="featured-article-title"
                  className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
                >
                  À la une
                </h2>
              </div>
              <Button
                asChild
                variant="ghost"
                rightIcon={<ArrowRight size={16} />}
              >
                <Link to="/articles/a-la-une">Voir la sélection</Link>
              </Button>
            </div>
            <FeaturedArticle article={featuredArticle} />
          </section>
        )}

        {!activeSection && (
          <section aria-labelledby="editorial-perspectives-title">
            <div className="mb-7 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
                Continuer la lecture
              </p>
              <h2
                id="editorial-perspectives-title"
                className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              >
                Perspectives éditoriales
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Ces aperçus servent à valider la future expérience Articles. Ils
                sont identifiés comme démonstrations et ne remplacent pas des
                publications documentées.
              </p>
            </div>
            {regularArticles.length > 0 ? (
              <ArticleGrid articles={regularArticles} />
            ) : (
              <SectionEmptyState onNavigate={() => navigate("/explorer")} />
            )}
          </section>
        )}

        {activeSection === "a-la-une" && featuredArticle && (
          <FeaturedArticle article={featuredArticle} />
        )}

        {activeSection && activeSection !== "a-la-une" && (
          <section aria-label={`Contenus ${category?.label ?? "Articles"}`}>
            {articles.length > 0 ? (
              <ArticleGrid
                articles={articles}
                layout={activeSection === "dossiers" ? "catalog" : "editorial"}
              />
            ) : (
              <EmptyState
                icon={BookOpenText}
                eyebrow="PROCHAINS RÉCITS"
                title={`Aucun contenu dans ${category?.label ?? "cette rubrique"}`}
                description={
                  category?.emptyMessage ??
                  "De nouvelles découvertes seront publiées ici prochainement."
                }
                action={{
                  label: "Explorer HERITIA",
                  onClick: () => navigate("/explorer"),
                }}
              />
            )}
          </section>
        )}

        <section className="rounded-[1.75rem] border border-emerald-100 bg-emerald-50/60 px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
              La lecture continue
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
              Un récit est une porte vers toute la mémoire HERITIA.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Retrouvez les peuples, périodes, territoires et objets reliés dans
              Explorer, la Chronologie et le Musée.
            </p>
          </div>
          <Button
            asChild
            className="mt-6 lg:mt-0"
            rightIcon={<ArrowRight size={16} />}
          >
            <Link to="/explorer">Poursuivre dans Explorer</Link>
          </Button>
        </section>
      </div>
    </main>
  );
}

function SectionIntro({
  category,
}: {
  category:
    | {
        label: string;
        description: string;
      }
    | undefined;
}) {
  return (
    <header className="border-b border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f0fdf4_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
          Articles HERITIA
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          {category?.label ?? "Récits"}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
          {category?.description}
        </p>
      </div>
    </header>
  );
}

function SectionEmptyState({ onNavigate }: { onNavigate: () => void }) {
  return (
    <EmptyState
      title="De nouveaux récits seront bientôt publiés"
      description="En attendant, poursuivez votre découverte dans les autres espaces de mémoire HERITIA."
      action={{ label: "Explorer HERITIA", onClick: onNavigate }}
    />
  );
}
