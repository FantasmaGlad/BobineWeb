import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { rangeErrors } from "./check-dependency-versions.mjs";

test("the manifest of the repository has only exact versions", () => {
  assert.deepEqual(rangeErrors(JSON.parse(readFileSync("package.json", "utf8"))), []);
});

test("exact versions pass, with or without a prerelease", () => {
  assert.deepEqual(
    rangeErrors({ dependencies: { a: "1.2.3" }, devDependencies: { b: "2.0.0-rc.1" } }),
    [],
  );
});

for (const version of ["^1.2.3", "~1.2.3", ">=1.2.3", "1.x", "*", "latest", "1.2", ""]) {
  test(`refuse the range "${version}"`, () => {
    assert.deepEqual(rangeErrors({ devDependencies: { a: version } }), [
      `devDependencies: a is "${version}", an exact version is required`,
    ]);
  });
}

test("every dependency field is read", () => {
  const manifest = {
    dependencies: { a: "^1.0.0" },
    devDependencies: { b: "~1.0.0" },
    optionalDependencies: { c: "*" },
  };
  assert.equal(rangeErrors(manifest).length, 3);
});
