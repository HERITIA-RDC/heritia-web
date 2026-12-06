import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const homeSource = await readFile(
  new URL("../pages/Home/HomePage.tsx", import.meta.url),
  "utf8",
);
const statsSource = await readFile(
  new URL("../features/home/components/HeritiaStats/HeritiaStats.tsx", import.meta.url),
  "utf8",
);
const explorationSectionSource = await readFile(
  new URL("../features/home/components/Exploration/ExplorationSection.tsx", import.meta.url),
  "utf8",
);

test("les chiffres HERITIA viennent de l’API centrale et suivent le trésor", () => {
  assert.match(homeSource, /getPublicHeritiaStats/);
  assert.ok(homeSource.indexOf("<HeritiaStats") > homeSource.indexOf("<TreasureSlide"));
  assert.doesNotMatch(statsSource, /\+12K|10 000|10000 membres/);
});

test("la section des chiffres suit les gouttières de l’accueil", () => {
  assert.match(statsSource, /max-w-7xl px-4 sm:px-6/);
  assert.match(statsSource, /lg:px-8/);
  assert.doesNotMatch(statsSource, /w-\[90%\]|lg:w-\[82%\]|xl:w-\[80%\]/);
});

test("aucune estimation n’est affichée lorsque les données sont indisponibles", () => {
  assert.match(statsSource, /Aucune estimation n’est affichée/);
  assert.match(statsSource, /Réessayer/);
});

test("les huit chiffres réels restent compacts et sans trait coloré supérieur", () => {
  assert.match(statsSource, /publishedArticles/);
  assert.match(statsSource, /publishedMuseumResources/);
  assert.match(statsSource, /publishedWeeklyTreasures/);
  assert.match(statsSource, /length: 8/);
  assert.match(statsSource, /lg:grid-cols-4/);
  assert.doesNotMatch(statsSource, /inset-x-7 top-0 h-1/);
});

test("la section des chiffres reste plate et sans ancien libellé de vérification", () => {
  assert.doesNotMatch(statsSource, /Indicateurs vérifiés/i);
  assert.doesNotMatch(statsSource, /shadow-/);
  assert.match(statsSource, /gap-px/);
  assert.match(statsSource, /bg-\[var\(--heritia-blue\)\]/);
  assert.doesNotMatch(statsSource, /via-\[/);
  assert.match(statsSource, /border-slate-200 bg-slate-50 text-slate-500/);
  assert.doesNotMatch(statsSource, /border-fuchsia-200|border-blue-200/);
  assert.doesNotMatch(statsSource, /hover:-translate-y-1/);
});

test("les dix portes restent lisibles sur mobile et s'organisent en deux colonnes ensuite", () => {
  assert.match(explorationSectionSource, /grid-cols-1/);
  assert.match(explorationSectionSource, /sm:grid-cols-2/);
  assert.doesNotMatch(explorationSectionSource, /Dix portes vers notre mémoire/);
});
