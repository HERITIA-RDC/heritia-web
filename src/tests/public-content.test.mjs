import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";

let failureStatus = 0;
const resources = {
  museum: [
    {
      id: "museum-object-1",
      title: "Masque documenté",
      category: "Objet",
      detail: "Notice validée de l’objet.",
      status: "published",
      publishedAt: "2026-11-10T09:00:00.000Z",
      updatedAt: "2026-11-10T10:00:00.000Z",
    },
  ],
  chronology: [
    {
      id: "period-1",
      title: "Période documentée",
      category: "Période",
      detail: "Repères publiés pour cette période.",
      status: "published",
      updatedAt: "2026-11-10T10:00:00.000Z",
    },
    {
      id: "event-1",
      title: "Événement documenté",
      category: "Événement",
      detail: "Description validée de l’événement.",
      status: "published",
      updatedAt: "2026-11-10T10:00:00.000Z",
    },
  ],
  explorer: [
    {
      id: "language-1",
      title: "Une langue documentée",
      category: "Langues",
      detail: "Une fiche validée issue de HERITIA Docs.",
      status: "published",
      updatedAt: "2026-11-10T10:00:00.000Z",
    },
  ],
};

Object.defineProperty(globalThis, "fetch", {
  configurable: true,
  value: async (input) => {
    if (failureStatus) {
      return new Response(
        JSON.stringify({
          success: false,
          error: { code: "TEST_ERROR", message: "Service indisponible" },
        }),
        { status: failureStatus, headers: { "Content-Type": "application/json" } },
      );
    }
    const url = String(input);
    const domain = Object.keys(resources).find((key) =>
      url.includes(`/content/resources/${key}`),
    );
    const items = domain ? resources[domain] : [];
    return new Response(
      JSON.stringify({
        success: true,
        data: {
          items,
          pagination: {
            page: 1,
            pageSize: items.length,
            total: items.length,
            totalPages: items.length ? 1 : 0,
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

const { museumService } = await server.ssrLoadModule(
  "/src/features/museum/services/museum.service.ts",
);
const { chronologyService } = await server.ssrLoadModule(
  "/src/features/chronology/services/chronology.service.ts",
);
const { explorerService } = await server.ssrLoadModule(
  "/src/features/explorer/services/explorer.service.ts",
);
const api = await server.ssrLoadModule("/src/services/public-content.api.ts");

test("le Musée transforme les ressources publiées sans inventer de fiche", async () => {
  const snapshot = await museumService.snapshot();
  assert.equal(snapshot.objects.length, 1);
  assert.equal(snapshot.objects[0].title, resources.museum[0].title);
  assert.equal(snapshot.objects[0].source.origin, "heritia-documentation");
});

test("la Chronologie sépare périodes et événements publiés", async () => {
  const dataset = await chronologyService.getDataset();
  assert.equal(dataset.periods[0].title, resources.chronology[0].title);
  assert.equal(dataset.events[0].title, resources.chronology[1].title);
  assert.equal(dataset.periods[0].source.nature, "contenu");
});

test("Explorer ajoute les fiches réelles aux catégories de navigation", async () => {
  const topics = await explorerService.listTopics();
  const published = topics.find((item) => item.id === "language-1");
  assert.equal(published.domain, "languages");
  assert.equal(published.source.nature, "contenu");
});

test("les erreurs HTTP restent typées pour les états d’interface", async () => {
  failureStatus = 503;
  await assert.rejects(
    () => api.getPublishedResources("museum"),
    (error) => {
      assert.equal(error.status, 503);
      assert.equal(error.code, "TEST_ERROR");
      assert.match(api.publicContentErrorMessage(error, "Le Musée"), /service HERITIA/i);
      return true;
    },
  );
  failureStatus = 0;
});
