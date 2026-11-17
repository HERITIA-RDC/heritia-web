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
  assert.ok(homeSource.indexOf("<HeritiaStats") > homeSource.indexOf("<WeeklyTreasureFromArticle"));
  assert.doesNotMatch(statsSource, /\+12K|10 000|10000 membres/);
});

test("la section garde les mêmes largeurs et marges que le trésor", () => {
  assert.match(statsSource, /w-\[90%\]/);
  assert.match(statsSource, /lg:w-\[82%\]/);
  assert.match(statsSource, /xl:w-\[80%\]/);
  assert.match(statsSource, /mt-10/);
  assert.match(statsSource, /mb-12/);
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
  assert.match(statsSource, /from-\[#14483f\] to-\[#28566b\]/);
  assert.doesNotMatch(statsSource, /via-\[/);
  assert.match(statsSource, /border-amber-200 bg-amber-50 text-amber-700/);
  assert.match(statsSource, /border-blue-200 bg-blue-50 text-blue-700/);
  assert.match(statsSource, /border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700/);
  assert.doesNotMatch(statsSource, /hover:-translate-y-1/);
});

test("les dix portes utilisent une grille mobile de deux colonnes sans surtitre", () => {
  assert.match(explorationSectionSource, /grid-cols-2/);
  assert.doesNotMatch(explorationSectionSource, /Dix portes vers notre mémoire/);
});
