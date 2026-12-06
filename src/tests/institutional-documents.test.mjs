import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const content = (language, name) => readFileSync(join("src", "content", language, name), "utf8");
const headings = (markdown, level) => [...markdown.matchAll(new RegExp(`^${"#".repeat(level)} (.+)$`, "gm"))].map((match) => match[1]);

test("les versions documentaires gardent la même structure dans les deux langues", () => {
  for (const [name, chapters, subsections] of [
    ["about", 6, 0],
    ["mission", 3, 6],
    ["documentation", 12, 34],
    ["terms", 21, 0],
    ["privacy", 21, 7],
  ]) {
    const french = content("fr", `${name}.md`);
    const english = content("en", `${name}.md`);
    assert.equal(headings(french, 1).length, 1, `${name}: titre français`);
    assert.equal(headings(english, 1).length, 1, `${name}: titre anglais`);
    assert.equal(headings(french, 2).length, chapters, `${name}: sections françaises`);
    assert.equal(headings(english, 2).length, chapters, `${name}: sections anglaises`);
    assert.equal(headings(french, 3).length, subsections, `${name}: sous-sections françaises`);
    assert.equal(headings(english, 3).length, subsections, `${name}: sous-sections anglaises`);
    assert.equal(french.trim().split(/\n\s*\n/).length, english.trim().split(/\n\s*\n/).length, `${name}: nombre de blocs`);
  }
});

test("les sections juridiques conservent leur numérotation et leurs champs provisoires", () => {
  for (const language of ["fr", "en"]) {
    const terms = content(language, "terms.md");
    const privacy = content(language, "privacy.md");
    assert.deepEqual(headings(terms, 2).map((title) => Number(/^Article (\d+)\./.exec(title)?.[1])), Array.from({ length: 21 }, (_, index) => index + 1));
    assert.deepEqual(headings(privacy, 2).map((title) => Number(/^(\d+)\./.exec(title)?.[1])), Array.from({ length: 21 }, (_, index) => index + 1));
    for (const text of [terms, privacy]) {
      assert.match(text, /Version\s*:\s*1\.0/);
      assert.equal([...text.matchAll(/\[[^\]]+\]/g)].length, 10);
    }
  }
});

test("la FAQ garde les mêmes neuf catégories et 42 questions", () => {
  const french = JSON.parse(content("fr", "faq.json"));
  const english = JSON.parse(content("en", "faq.json"));
  assert.equal(french.categories.length, 9);
  assert.equal(french.categories.reduce((total, category) => total + category.questions.length, 0), 42);
  assert.deepEqual(french.categories.map((category) => category.id), english.categories.map((category) => category.id));
  for (const [index, category] of french.categories.entries()) {
    assert.deepEqual(category.questions.map((question) => question.id), english.categories[index].questions.map((question) => question.id));
    assert.ok(category.questions.every((question) => question.question && question.answer));
    assert.ok(english.categories[index].questions.every((question) => question.question && question.answer));
    for (const [questionIndex, question] of category.questions.entries()) {
      assert.equal(
        question.answer.split("\n\n").length,
        english.categories[index].questions[questionIndex].answer.split("\n\n").length,
        `${category.id}/${question.id}: nombre de paragraphes de réponse`,
      );
    }
  }
});
