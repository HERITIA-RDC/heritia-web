import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";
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

test("la source publique ne retourne que les articles publiés", async () => {
  const snapshot = await articlesService.snapshot();
  assert.ok(snapshot.articles.length > 0);
  assert.ok(
    snapshot.articles.every((article) => article.status === "published"),
  );
});

test("la sélection éditoriale pointe vers un article public unique", async () => {
  const snapshot = await articlesService.snapshot();
  const matches = snapshot.articles.filter(
    (article) => article.id === snapshot.featuredPlacement?.articleId,
  );
  assert.equal(matches.length, 1);
  assert.ok(matches[0].coverImage.src.includes("royaume-kongo"));
});

test("la rubrique Dossiers propose quatre lectures éditoriales illustrées", async () => {
  const snapshot = await articlesService.snapshot();
  const dossiers = snapshot.articles.filter(
    (article) => article.category.slug === "dossiers",
  );

  assert.equal(dossiers.length, 4);
  assert.equal(
    new Set(dossiers.map((article) => article.coverImage?.src)).size,
    4,
  );
});

test("la recherche globale retrouve les articles sans dépendre des accents", () => {
  const results = articlesService.search("memoire");
  assert.ok(results.length > 0);
  assert.ok(
    results.every((result) => result.href.startsWith("/articles/lire/")),
  );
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
    const total =
      (groups.lead ? 1 : 0) + groups.side.length + groups.rest.length;
    assert.equal(total, count);
    assert.ok(groups.side.length <= 2);
  }
});

test("un article transmet son contexte et ses connexions au Gardien", async () => {
  const snapshot = await articlesService.snapshot();
  const article = snapshot.articles[0];
  const context = articleGuardianContext(article);

  assert.equal(context.currentModule, "Articles");
  assert.equal(context.currentArticle.id, article.id);
  assert.equal(context.currentCategory.id, article.category.id);
  assert.equal(context.sourceReferences.length, article.sources.length);
  assert.ok(
    context.relatedEntities.every(
      (connection) => connection.nature === "editorial",
    ),
  );
});
