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
const compositionSource = await readFile(
  new URL("../features/home/components/Hero/hero-compositions.ts", import.meta.url),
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

test("les cinq récits ont chacun cinq positions et une sortie propres", () => {
  for (const id of ["traditions-vivantes", "figures-historiques", "culture-en-mouvement", "territoires-memoire", "faune-congolaise"]) {
    assert.match(compositionSource, new RegExp(`"${id}": \\{`));
  }
  assert.equal(compositionSource.match(/position: "/g)?.length, 25);
  assert.equal(compositionSource.match(/^    exit: \{/gm)?.length, 5);
  assert.match(heroSource, /slot\.position/);
  assert.match(heroSource, /mode="sync"/);
  assert.match(heroSource, /duration: reduceMotion \? 0 : 1, ease: "easeInOut"/);
  assert.match(heroSource, /preloadStoryImages\(heroStories\[next\]\)/);
  assert.match(heroSource, /Promise\.all\(story\.images\.map/);
  assert.match(heroSource, /border-0 bg-transparent p-0 shadow-none ring-0/);
  assert.doesNotMatch(heroSource, /border-white\/40|ring-slate-900|bg-slate-100/);
  assert.doesNotMatch(heroSource, /absolute inset-\[7%\]/);
  assert.match(heroSource, /rounded-\[1\.35rem\]/);
  assert.doesNotMatch(heroSource, /heritia-hero-belt|heritia-hero-belt-window/);
  assert.doesNotMatch(globalStyles, /heritia-hero-belt-down|mask-image/);
});

test("les récits restent navigables avec un mouvement réduit", () => {
  assert.match(heroSource, /AnimatePresence/);
  assert.match(heroSource, /useReducedMotion/);
  assert.match(heroSource, /setPaused/);
  assert.match(heroSource, /aria-label=\{paused \?/);
  assert.match(heroSource, /paused \|\| reduceMotion/);
  assert.match(heroSource, /sr-only focus:not-sr-only/);
  assert.match(heroSource, /Afficher le récit suivant/);
  assert.doesNotMatch(heroSource, /Choisir un récit du hero|Afficher :|<Pause|<Play/);
  assert.doesNotMatch(heroSource, /clipPath|filter: "blur|scale: 0\.82/);
});

test("les portes d’exploration gardent une lecture uniforme", () => {
  assert.match(explorationSource, /border-\[var\(--heritia-blue-line\)\] bg-white/);
  assert.match(explorationSource, /heritia-home-card/);
  assert.match(globalStyles, /\.heritia-home-card:hover\s*\{\s*transform: scale\(1\.03\)/);
  assert.match(globalStyles, /transition: transform 250ms ease-in-out/);
  assert.doesNotMatch(explorationSource, /bg-violet-700|bg-fuchsia-700/);
  assert.doesNotMatch(explorationSource, /top-0 h-1\.5/);
});
