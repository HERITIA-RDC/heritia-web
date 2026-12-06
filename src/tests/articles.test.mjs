import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";

const contribution = {
  id: "publication-1",
  title: "Mémoire du fleuve",
  subtitle: "Une publication validée",
  slug: "memoire-du-fleuve",
  shortDescription: "Un récit documenté consacré à la mémoire du fleuve.",
  fullDescription: "Premier paragraphe documenté.\n\nSecond paragraphe publié.",
  type: "ARTICLE",
  category: "Histoire",
  contributorId: "author-1",
  contributorName: "Amina K.",
  institution: "HERITIA",
  language: "fr",
  tags: ["mémoire", "fleuve"],
  references: ["Référence A"],
  sources: ["Source A"],
  relations: ["EXPLORER"],
  media: [
    {
      id: "media-1",
      name: "Fleuve Congo",
      type: "IMAGE",
      previewUrl: "https://cdn.example.org/fleuve.jpg",
    },
  ],
  status: "PUBLISHED",
  updatedAt: "2026-11-10T10:00:00.000Z",
  officialPublication: {
    publishedAt: "2026-11-10T09:00:00.000Z",
    visibleOnWeb: true,
  },
};

const resource = {
  id: "article-resource-1",
  title: "Regards sur le patrimoine",
  category: "Patrimoine",
  detail: "Une ressource éditoriale publiée depuis HERITIA Docs.",
  status: "published",
  publishedAt: "2026-11-09T09:00:00.000Z",
  updatedAt: "2026-11-09T10:00:00.000Z",
};

const requestedUrls = [];
let treasures = [];
Object.defineProperty(globalThis, "fetch", {
  configurable: true,
  value: async (input) => {
    const url = String(input);
    requestedUrls.push(url);
    const items = url.includes("/content/weekly-treasures")
      ? treasures
      : url.includes("/content/resources/articles") ? [resource] : [contribution];
    return new Response(
      JSON.stringify({
        success: true,
        data: {
          items,
          pagination: {
            page: 1,
            pageSize: items.length,
            total: items.length,
            totalPages: 1,
          },
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  },
});

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
after(() => server.close());

const { articlesService } = await server.ssrLoadModule(
  "/src/features/articles/services/articles.service.ts",
);
const { createEditorialArticleGroups } = await server.ssrLoadModule(
  "/src/features/articles/utils/article-grid.ts",
);
const { articleGuardianContext } = await server.ssrLoadModule(
  "/src/features/articles/services/article-guardian-context.ts",
);

test("les publications Articles proviennent des routes publiques centrales", async () => {
  const snapshot = await articlesService.snapshot();
  assert.equal(snapshot.articles.length, 2);
  assert.ok(snapshot.articles.every((article) => article.status === "published"));
  assert.ok(requestedUrls.some((url) => url.includes("/content/contributions")));
  assert.ok(requestedUrls.some((url) => url.includes("/content/resources/articles")));
});

test("la sélection éditoriale pointe vers une publication publique unique", async () => {
  const snapshot = await articlesService.snapshot();
  const matches = snapshot.articles.filter(
    (article) => article.id === snapshot.featuredPlacement?.articleId,
  );
  assert.equal(matches.length, 1);
  assert.equal(matches[0].coverImage.src, contribution.media[0].previewUrl);
});

test("les ressources du domaine Articles sont fusionnées sans contenu fictif", async () => {
  const snapshot = await articlesService.snapshot();
  const merged = snapshot.articles.find((article) => article.id === resource.id);
  assert.equal(merged.title, resource.title);
  assert.equal(merged.isDemonstration, undefined);
  assert.equal(merged.category.slug, "patrimoine");
});

test("la recherche globale retrouve les articles sans dépendre des accents", async () => {
  await articlesService.snapshot();
  const results = articlesService.search("memoire");
  assert.ok(results.length > 0);
  assert.ok(results.every((result) => result.href.startsWith("/articles/lire/")));
});

test("la grille conserve tous les articles pour chaque volume cible", async () => {
  const snapshot = await articlesService.snapshot();
  const fixture = snapshot.articles[0];

  for (const count of [0, 1, 2, 3, 4, 5, 6, 8, 12, 20]) {
    const articles = Array.from({ length: count }, (_, index) => ({
      ...fixture,
      id: `article-${index}`,
      slug: `article-${index}`,
    }));
    const groups = createEditorialArticleGroups(articles);
    const total = (groups.lead ? 1 : 0) + groups.side.length + groups.rest.length;
    assert.equal(total, count);
    assert.ok(groups.side.length <= 2);
  }
});

test("un article transmet son contexte et ses connexions au Gardien", async () => {
  const snapshot = await articlesService.snapshot();
  const article = snapshot.articles.find((item) => item.id === contribution.id);
  const context = articleGuardianContext(article);

  assert.equal(context.currentModule, "Articles");
  assert.equal(context.currentArticle.id, article.id);
  assert.equal(context.currentCategory.id, article.category.id);
  assert.equal(context.sourceReferences.length, article.sources.length);
  assert.ok(context.relatedEntities.every((connection) => connection.nature === "editorial"));
});

test("un trésor publié devient lisible dans Articles et sélectionné pour la semaine", async () => {
  const now = new Date();
  const monday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - ((now.getUTCDay() + 6) % 7)));
  treasures = [{
    id: "treasure-test-1",
    slug: "tresor-treasure-test-1",
    title: "Source de démonstration",
    description: "Une capsule explicitement marquée comme donnée de test.",
    story: "Cette notice de démonstration sert uniquement à valider le chemin de publication.",
    imageUrl: "https://cdn.example.org/treasure.jpg",
    sourceDate: "1900-01-15",
    sourcePlace: "Kinshasa",
    sourceReference: "Catalogue de démonstration HERITIA",
    linkedArticleSlug: contribution.slug,
    linkedResources: [
      { id: "linked-article", kind: "ARTICLE", title: contribution.title, url: `/articles/lire/${contribution.slug}` },
      { id: "linked-site", kind: "LINK", title: "Archives en ligne", url: "https://example.org/archives" },
      { id: "linked-document", kind: "DOCUMENT", title: "Notice documentaire", url: "https://example.org/notice.pdf" },
    ],
    authorId: "author-2",
    authorName: "Auteur de test",
    workspaceName: "HERITIA",
    weekStart: monday.toISOString().slice(0, 10),
    publishedAt: now.toISOString(),
    status: "PUBLISHED",
  }];
  try {
    const snapshot = await articlesService.snapshot();
    const treasure = snapshot.articles.find((article) => article.id === "treasure-test-1");
    assert.equal(snapshot.featuredPlacement?.articleId, treasure.id);
    assert.equal(treasure.slug, "tresor-treasure-test-1");
    assert.equal(treasure.coverImage.src, treasures[0].imageUrl);
    assert.match(treasure.sources[0].reference, /1900 · Kinshasa$/);
    assert.equal(treasure.relations[0].href, `/articles/lire/${contribution.slug}`);
    assert.equal(treasure.resources.length, 3);
    assert.equal(treasure.resources.find((item) => item.kind === "DOCUMENT").url, "https://example.org/notice.pdf");
  } finally {
    treasures = [];
  }
});
