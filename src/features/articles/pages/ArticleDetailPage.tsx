import { useEffect } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  BookOpenText,
  Clock3,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useGuardian } from "@/features/guardian";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { Loader } from "@/shared/components/feedback/Loader";
import { SafeImage } from "@/shared/components/media/SafeImage";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";
import { Button } from "@/shared/components/ui/Button";

import { ArticlesNavigation } from "../components/ArticlesNavigation";
import { ArticleResources } from "../components/ArticleResources";
import { RelatedExploration } from "../components/RelatedExploration";
import { useArticle, useArticles } from "../hooks/useArticles";
import { articleGuardianContext } from "../services/article-guardian-context";
import {
  formatArticleDate,
  formatAuthors,
  formatReadingTime,
} from "../utils/article-format";

export function ArticleDetailPage() {
  const { articleSlug } = useParams();
  const navigate = useNavigate();
  const { resource, reload } = useArticles();
  const article = useArticle(articleSlug);
  const { setActive } = useGuardian();
  const { setGuardianOpen } = useNavbar();

  useEffect(() => {
    if (!article) return;
    const context = articleGuardianContext(article);
    setActive(context);
    const previousTitle = document.title;
    document.title = `${article.title} | HERITIA`;

    return () => {
      setActive((current) =>
        current?.currentArticle?.id === article.id ? null : current,
      );
      document.title = previousTitle;
    };
  }, [article, setActive]);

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
          title="Cet article ne peut pas être chargé"
          description={resource.message}
          action={{ label: "Réessayer", onClick: reload }}
        />
      </main>
    );
  }

  if (!article) {
    return (
      <main className="min-h-[65vh] bg-white">
        <ArticlesNavigation categories={resource.data.categories} />
        <EmptyState
          icon={BookOpenText}
          eyebrow="RÉCIT INTROUVABLE"
          title="Cet article n’est pas disponible"
          description="Il a peut-être été déplacé, archivé ou n’est pas encore publié."
          action={{
            label: "Retour aux Articles",
            onClick: () => navigate("/articles"),
          }}
        />
      </main>
    );
  }

  const date = formatArticleDate(article.publishedAt);
  const readingTime = formatReadingTime(article.readingTimeMinutes);
  const authors = formatAuthors(article.authors);

  return (
    <main className="min-h-screen bg-white">
      <ArticlesNavigation
        categories={resource.data.categories}
        activeSection={article.category.slug}
      />

      <article>
        <header className="mx-auto max-w-5xl px-4 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-16 lg:px-8 lg:pt-20">
          <Link
            to={`/articles/${article.category.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {article.category.label}
          </Link>

          <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
            {article.isDemonstration
              ? "Démonstration éditoriale"
              : article.category.label}
          </p>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-[-0.035em] text-[var(--heritia-blue)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {article.title}
          </h1>
          {article.subtitle && (
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
              {article.subtitle}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-200 pt-6 text-sm text-slate-500">
            {authors && <span>Par {authors}</span>}
            {date && <time dateTime={article.publishedAt}>{date}</time>}
            {readingTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                {readingTime}
              </span>
            )}
            <Button
              variant="outline"
              rounded="pill"
              leftIcon={<Bot className="h-4 w-4" />}
              onClick={() => setGuardianOpen(true)}
              className="sm:ml-auto"
            >
              Lire avec le Gardien
            </Button>
          </div>
        </header>

        {article.coverImage && (
          <figure className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-slate-100 sm:aspect-[16/10] lg:aspect-[16/8]">
              <SafeImage
                src={article.coverImage.src}
                alt={article.coverImage.alt}
                width={1200}
                height={760}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            {article.coverImage.caption && (
              <figcaption className="mx-auto mt-3 max-w-3xl text-xs leading-5 text-slate-500">
                {article.coverImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <p className="border-l-2 border-emerald-500 pl-5 text-lg font-medium leading-8 text-slate-800">
            {article.excerpt}
          </p>

          <div className="mt-10 space-y-7">
            {article.content.map((block) => {
              if (block.type === "heading") {
                return (
                  <h2
                    key={block.id}
                    className="pt-5 text-2xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-3xl"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "quote") {
                return (
                  <blockquote
                    key={block.id}
                    className="rounded-2xl bg-emerald-50 px-6 py-7 text-lg leading-8 text-[var(--heritia-blue)]"
                  >
                    <p>{block.text}</p>
                    {block.attribution && (
                      <footer className="mt-3 text-sm font-semibold">
                        {block.attribution}
                      </footer>
                    )}
                  </blockquote>
                );
              }

              return (
                <p
                  key={block.id}
                  className="text-base leading-8 text-slate-700 sm:text-lg sm:leading-9"
                >
                  {block.text}
                </p>
              );
            })}
          </div>

          <ArticleResources resources={article.resources ?? []} />

          {article.sources.length > 0 && (
            <section
              aria-labelledby="article-sources-title"
              className="mt-16 border-t border-slate-200 pt-9"
            >
              <h2
                id="article-sources-title"
                className="text-2xl font-bold tracking-tight text-[var(--heritia-blue)]"
              >
                Sources et références
              </h2>
              <ol className="mt-5 space-y-3">
                {article.sources.map((source) => (
                  <li
                    key={source.id}
                    className="text-sm leading-6 text-slate-600"
                  >
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-emerald-800 underline underline-offset-4"
                      >
                        {source.title}
                      </a>
                    ) : (
                      <span className="font-semibold text-slate-800">
                        {source.title}
                      </span>
                    )}
                    {source.reference && ` — ${source.reference}`}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <div className="border-t border-slate-200 bg-slate-50/70">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
            <RelatedExploration relations={article.relations} />
          </div>
        </div>
      </article>
    </main>
  );
}
