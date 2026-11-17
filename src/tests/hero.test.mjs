import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const heroSource = await readFile(
  new URL("../features/home/components/Hero/Hero.tsx", import.meta.url),
  "utf8",
);
const imageSource = await readFile(
  new URL("../features/home/components/Hero/hero-images.ts", import.meta.url),
  "utf8",
);
const explorationSource = await readFile(
  new URL("../features/home/components/Exploration/ExplorationCard.tsx", import.meta.url),
  "utf8",
);
const globalStyles = await readFile(new URL("../index.css", import.meta.url), "utf8");

test("le Hero propose cinq récits illustrés et synchronisés toutes les quinze secondes", () => {
  assert.equal(imageSource.match(/id: "/g)?.length, 5);
  assert.equal(imageSource.match(/\{ src:/g)?.length, 25);
  assert.match(imageSource, /id: "faune-congolaise"/);
  assert.match(imageSource, /Faune du Congo/);
  assert.match(imageSource, /HERO_STORY_ROTATION_MS = 15_000/);
  assert.match(heroSource, /HERO_STORY_ROTATION_MS/);
  assert.match(heroSource, /setActiveStory/);
  assert.match(heroSource, /story\.title/);
  assert.match(heroSource, /story\.description/);
});

test("la galerie reprend une composition éditoriale nette sans ancien effet de nuage", () => {
  assert.match(heroSource, /const imageSlots = \[/);
  assert.match(heroSource, /border border-white\/40/);
  assert.doesNotMatch(heroSource, /border-\[3px\] border-white/);
  assert.match(heroSource, /rounded-\[1\.35rem\]/);
  assert.doesNotMatch(heroSource, /heritia-hero-belt|heritia-hero-belt-window/);
  assert.doesNotMatch(globalStyles, /heritia-hero-belt-down|mask-image/);
});

test("les apparitions combinent pop-up, morphing liquide et réduction des mouvements", () => {
  assert.match(heroSource, /AnimatePresence/);
  assert.match(heroSource, /useReducedMotion/);
  assert.match(heroSource, /clipPath/);
  assert.match(heroSource, /filter: "blur\(12px\)"/);
  assert.match(heroSource, /scale: 0\.82/);
});

test("les icônes de l’exploration utilisent des fonds pleins et variés", () => {
  assert.match(explorationSource, /bg-emerald-700 text-white/);
  assert.match(explorationSource, /bg-orange-600 text-white/);
  assert.match(explorationSource, /bg-violet-700 text-white/);
  assert.match(explorationSource, /bg-blue-700 text-white/);
  assert.match(explorationSource, /bg-fuchsia-700 text-white/);
  assert.doesNotMatch(explorationSource, /bg-emerald-50 text-emerald-800/);
  assert.doesNotMatch(explorationSource, /top-0 h-1\.5/);
});
