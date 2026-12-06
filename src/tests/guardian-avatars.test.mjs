import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

test("les quinze images de gardien sont toutes attribuées une seule fois", () => {
  const source = readFileSync("src/features/guardian/data/guardian-profiles.ts", "utf8");
  const imports = [...source.matchAll(/import (avatar\d+) from "@\/assets\/avatars\/([^"]+)";/g)];
  const files = readdirSync("src/assets/avatars").filter((file) => file.endsWith(".png"));
  assert.equal(files.length, 15);
  assert.equal(imports.length, 15);
  assert.deepEqual(imports.map((match) => match[2]).sort(), files.sort());

  const profileAssets = /\.\.\.\[([^\]]+)\]\.map\(\(asset, index\)/.exec(source)?.[1]
    .split(",")
    .map((name) => name.trim());
  assert.ok(profileAssets);
  assert.deepEqual(profileAssets.sort(), imports.map((match) => match[1]).sort());
});
