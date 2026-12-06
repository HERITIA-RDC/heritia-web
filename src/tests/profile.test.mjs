import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";

const memory = new Map();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value),
  },
});

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});

after(() => server.close());

const profile = await server.ssrLoadModule("/src/shared/profile/index.ts");

test("les treize profils disposent d'une configuration unique", () => {
  assert.equal(profile.PROFILE_TYPES.length, 13);
  assert.equal(new Set(profile.PROFILE_OPTIONS.map((item) => item.value)).size, 13);
  assert.equal(profile.PROFILE_REQUIREMENTS.pupil.documents, undefined);
  assert.equal(profile.PROFILE_REQUIREMENTS.teacher.documents.required, true);
  assert.equal(profile.PROFILE_REQUIREMENTS.museum.images, true);
  assert.equal(profile.PROFILE_REQUIREMENTS.school.externalLinks, true);
  assert.equal(profile.PROFILE_REQUIREMENTS.university.externalLinks, true);
  assert.equal(profile.PROFILE_REQUIREMENTS.museum.externalLinks, true);
});

test("les anciens identifiants sont normalisés sans créer de doublons", () => {
  assert.equal(profile.normalizeProfileType("eleve"), "pupil");
  assert.equal(profile.normalizeProfileType("enseignant"), "teacher");
  assert.equal(
    profile.normalizeProfileType("professionnel-patrimoine"),
    "heritage-professional",
  );
});

test("le service persiste les métadonnées mais aucun objet File", () => {
  const details = {
    type: "teacher",
    institutionName: "École test",
    educationLevel: "Master",
    yearsOfExperience: 3,
    documents: [
      {
        id: "document-1",
        name: "diplome.pdf",
        mimeType: "application/pdf",
        size: 1024,
        status: "pending",
      },
    ],
    externalLinks: [],
  };

  profile.profileService.save("user-1", details);

  assert.deepEqual(profile.profileService.get("user-1"), details);
  assert.ok([...memory.values()].every((value) => !value.includes("base64")));
  assert.equal(profile.getPublicProfile(details).headline, "École test");
  assert.equal("documents" in profile.getPublicProfile(details), false);
});

test("la construction d'un profil institutionnel conserve une année durable", () => {
  const details = profile.buildProfileDetails(
    "museum",
    {
      institutionName: "Musée test",
      address: "Kinshasa",
      registrationNumber: "MUS-001",
      postalBox: "BP 10",
      foundedYear: "1984",
      description: "Institution de test",
    },
    [],
    [
      {
        id: "link-1",
        label: "Site officiel",
        url: "https://musee.example",
      },
    ],
    [],
  );

  assert.equal(details.foundedYear, 1984);
  assert.equal("yearsOfExistence" in details, false);
  assert.equal(details.externalLinks[0].label, "Site officiel");
});
