import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
after(() => server.close());

const expeditionData = await server.ssrLoadModule(
  "/src/features/expeditions/data/expeditions.data.ts",
);
const { communitiesSnapshot } = await server.ssrLoadModule(
  "/src/features/communities/data/communities.data.ts",
);
const { communitiesService } = await server.ssrLoadModule(
  "/src/features/communities/services/communities.service.ts",
);

const memory = new Map();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value),
  },
});

test("le catalogue des expéditions respecte la taxonomie publique", () => {
  assert.deepEqual(
    expeditionData.expeditionSections.map((item) => item.slug),
    ["lieux-historiques", "patrimoine-naturel", "defis", "badges"],
  );
  assert.equal(
    new Set(expeditionData.expeditions.map((item) => item.slug)).size,
    expeditionData.expeditions.length,
  );
  assert.ok(
    expeditionData.expeditions.every(
      (item) => item.isDemonstration && Array.isArray(item.sources),
    ),
  );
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
