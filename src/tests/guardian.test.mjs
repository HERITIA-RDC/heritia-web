import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
after(() => server.close());
const contexts = await server.ssrLoadModule(
  "/src/features/guardian/services/guardian-context.service.ts",
);
const { guardianService } = await server.ssrLoadModule(
  "/src/features/guardian/services/guardian.service.ts",
);
const { guardianPreferencesService: preferences } = await server.ssrLoadModule(
  "/src/features/guardian/services/guardian-preferences.service.ts",
);
const { explorerTopics } = await server.ssrLoadModule(
  "/src/features/explorer/data/explorer-catalog.ts",
);
const { chronologyMock } = await server.ssrLoadModule(
  "/src/features/chronology/data/chronology.mock.ts",
);
const memory = new Map();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value),
  },
});

test("Explorer changes context and only resolves known editorial links", () => {
  const first = contexts.explorerGuardianContext(explorerTopics[0]);
  const second = contexts.explorerGuardianContext(explorerTopics[1]);
  assert.notEqual(first.currentEntity.id, second.currentEntity.id);
  assert.equal(first.currentModule, "Explorer");
  assert.ok(first.relatedEntities.every((link) => link.nature === "editorial"));
  assert.deepEqual(contexts.editorialConnections(["missing-id"]), []);
});

test("Chronology preserves date precision and period changes", () => {
  const [a, b] = chronologyMock.periods;
  assert.ok(a && b);
  const first = contexts.chronologyGuardianContext(a);
  const second = contexts.chronologyGuardianContext(b);
  assert.notEqual(first.currentPeriod.id, second.currentPeriod.id);
  assert.deepEqual(first.currentPeriod.dates, a.dates);
  assert.equal(first.sourceReferences[0].reference.nature, "cadrage");
  assert.equal(contexts.chronologyGuardianContext().currentPeriod, undefined);
});

test("Museum object carries its collection, institution, period and verified destinations", () => {
  // Explicit test fixtures, never shipped as museum content.
  const source = {
    origin: "museum-partner",
    title: "Institution de test",
    rights: "Droits de test",
  };
  const period = chronologyMock.periods[0];
  const topic = explorerTopics[0];
  const collection = {
    id: "test-collection",
    title: "Collection de test",
    objectIds: ["test-object"],
    periodIds: [period.id],
    territoryIds: [],
    institutionId: "test-museum",
    source,
  };
  const object = {
    id: "test-object",
    title: "Objet de test",
    description: "Texte de test",
    collectionId: collection.id,
    periodId: period.id,
    explorerEntityId: topic.id,
    source,
  };
  const data = {
    collections: [collection],
    objects: [object],
    institutions: [
      {
        id: "test-museum",
        name: "Musée de test",
        source,
        partnershipStatus: "none",
      },
    ],
  };
  const context = contexts.museumGuardianContext(
    { id: "objets", title: "Objets" },
    data,
    object,
    undefined,
    [period],
  );
  assert.equal(context.currentObject.id, object.id);
  assert.equal(context.currentCollection.id, collection.id);
  assert.equal(context.currentMuseum.id, "test-museum");
  assert.equal(context.currentPeriod.id, period.id);
  assert.ok(
    context.relatedEntities.some(
      (link) => link.entity.href === `/chronologie/${period.slug}`,
    ),
  );
  assert.ok(
    context.relatedEntities.some(
      (link) => link.entity.href === `/explorer/${topic.slug}`,
    ),
  );
  assert.equal(context.sourceReferences[0].reference.rights, source.rights);
  const unresolved = contexts.museumGuardianContext(
    { id: "objets", title: "Objets" },
    data,
    { ...object, periodId: "unknown", explorerEntityId: "unknown" },
  );
  assert.equal(unresolved.currentPeriod, undefined);
  assert.ok(
    unresolved.relatedEntities.every(
      (link) =>
        !link.entity.href?.startsWith("/explorer/") &&
        !link.entity.href?.startsWith("/chronologie/"),
    ),
  );
});

test("Preferences persist per account and reject corrupt values", () => {
  const chosen = {
    ...preferences.load("a"),
    profileId: "heritia",
    narration: false,
  };
  preferences.save("a", chosen);
  assert.deepEqual(preferences.load("a"), chosen);
  assert.equal(preferences.load("b").profileId, "avatar-02");
  memory.set(
    "heritia.guardian.preferences.v1.corrupt",
    '{"narration":"yes","suggestions":false}',
  );
  assert.equal(preferences.load("corrupt").narration, true);
  assert.equal(preferences.load("corrupt").suggestions, false);
  memory.set("heritia.guardian.preferences.v1.corrupt", "invalid json");
  assert.equal(preferences.load("corrupt").profileId, "avatar-02");
  assert.ok(
    [...memory.values()].every((value) => !value.includes("currentEntity")),
  );
});

test("Unavailable API never fabricates a historical answer or supporting sources", async () => {
  const context = contexts.explorerGuardianContext(explorerTopics[0]);
  const answer = await guardianService.answer("Pourquoi ?", context);
  assert.equal(answer.status, "unavailable");
  assert.deepEqual(answer.sources, []);
  assert.ok(answer.content.includes(context.currentEntity.title));
});
