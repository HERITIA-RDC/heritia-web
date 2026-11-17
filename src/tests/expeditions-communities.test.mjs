import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";
const publishedExpedition = {
  id: "expedition-api-1",
  title: "Sur les traces du patrimoine",
  subtitle: "Un parcours publié",
  description: "Une expédition validée par le circuit éditorial HERITIA.",
  coverName: "",
  coverImages: ["https://example.org/one.jpg", "https://example.org/two.jpg", "https://example.org/three.jpg"],
  category: "Patrimoine naturel",
  type: "Parcours",
  difficulty: "BEGINNER",
  estimatedDuration: "2 heures",
  startDate: "2026-12-01",
  endDate: "2026-12-02",
  registrationStart: "2026-11-01",
  registrationEnd: "2026-11-25",
  location: "RDC",
  mode: "HYBRID",
  audience: "Tous publics",
  steps: [
    {
      id: "step-1",
      title: "Observer",
      description: "Observer les ressources publiées.",
      content: "Contenu",
      task: "Lire",
      checkpoint: "Lecture terminée",
      attachments: [{ id: "resource-1", kind: "BOOK", title: "Livre source", url: "https://example.org/livre.pdf" }],
    },
  ],
  reward: {
    points: 10,
    badge: "Gardien du patrimoine",
    progression: 100,
  },
  status: "PUBLISHED",
  updatedAt: "2026-11-10T10:00:00.000Z",
  officialPublication: {
    publishedAt: "2026-11-10T09:00:00.000Z",
    visibleOnWeb: true,
  },
};
Object.defineProperty(globalThis, "fetch", {
  configurable: true,
  value: async () => new Response(JSON.stringify({
    success: true,
    data: {
      items: [publishedExpedition],
      pagination: { page: 1, pageSize: 1, total: 1, totalPages: 1 },
    },
  }), { status: 200, headers: { "Content-Type": "application/json" } }),
});
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
after(() => server.close());

const expeditionData = await server.ssrLoadModule(
  "/src/features/expeditions/data/expeditions.data.ts",
);
const { expeditionsService } = await server.ssrLoadModule(
  "/src/features/expeditions/services/expeditions.service.ts",
);
const { communitiesSnapshot } = await server.ssrLoadModule(
  "/src/features/communities/data/communities.data.ts",
);
const { communitiesService } = await server.ssrLoadModule(
  "/src/features/communities/services/communities.service.ts",
);
const { explorationItems } = await server.ssrLoadModule(
  "/src/features/home/data/exploration-items.ts",
);
const { topicBySlug } = await server.ssrLoadModule(
  "/src/features/explorer/data/explorer-catalog.ts",
);

const memory = new Map();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value),
  },
});

test("la taxonomie des expéditions conserve ses destinations publiques", () => {
  assert.deepEqual(
    expeditionData.expeditionSections.map((item) => item.slug),
    ["lieux-historiques", "patrimoine-naturel", "defis", "badges"],
  );
});

test("le service expose les expéditions publiées par l’API centrale", async () => {
  const snapshot = await expeditionsService.snapshot();
  assert.equal(snapshot.expeditions.length, 1);
  assert.equal(snapshot.expeditions[0].id, publishedExpedition.id);
  assert.equal(snapshot.expeditions[0].isDemonstration, false);
  assert.equal(snapshot.expeditions[0].section, "patrimoine-naturel");
  assert.equal(snapshot.expeditions[0].images.length, 3);
  assert.equal(snapshot.expeditions[0].steps[0].attachments[0].title, "Livre source");
  assert.equal(snapshot.badges[0].name, publishedExpedition.reward.badge);
});

test("les relations des expéditions pointent vers des espaces HERITIA connus", () => {
  const accepted = ["/explorer/", "/chronologie/", "/musee/", "/articles/"];
  assert.ok(
    expeditionData.expeditions
      .flatMap((item) => item.relations)
      .every((relation) =>
        accepted.some((prefix) => relation.href.startsWith(prefix)),
      ),
  );
});

test("les cartes d'exploration ouvrent des destinations existantes", () => {
  assert.equal(
    new Set(explorationItems.map((item) => item.href)).size,
    explorationItems.length,
  );
  const topicCards = explorationItems.filter((item) =>
    item.href.startsWith("/explorer/"),
  );
  assert.ok(topicCards.length >= 4);
  assert.ok(topicCards.every((item) =>
    topicBySlug.has(item.href.split("/").at(-1)),
  ));
});

test("l’espace communautaire ne fabrique aucun échange initial", () => {
  assert.deepEqual(communitiesSnapshot, {
    communities: [],
    discussions: [],
    contributions: [],
  });
  assert.deepEqual(communitiesService.load(), communitiesSnapshot);
});

test("les contenus locaux restent isolés par compte avec leur statut", () => {
  const sample = {
    communities: [],
    discussions: [
      {
        id: "d1",
        title: "T",
        body: "B",
        author: { id: "u1", name: "Membre", role: "member" },
        createdAt: new Date(0).toISOString(),
        moderationState: "under-review",
        replies: [],
      },
    ],
    contributions: [],
  };
  communitiesService.save("u1", sample);
  assert.equal(
    communitiesService.load("u1").discussions[0].moderationState,
    "under-review",
  );
  assert.deepEqual(communitiesService.load("u2").discussions, []);
});
