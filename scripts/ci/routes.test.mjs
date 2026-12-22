import assert from "node:assert/strict";
import { it } from "node:test";
import { localeOf, matchRoute } from "../../src/routing/routes.ts";

it("reads the language in the address and falls back to English", () => {
  assert.deepEqual(matchRoute("/fr"), { locale: "fr", page: "home" });
  assert.deepEqual(matchRoute("/en/commands"), { locale: "en", page: "commands" });
  assert.deepEqual(matchRoute("/"), { locale: "en", page: "home" });
  for (const [path, locale] of [
    ["/fr/inconnu", "fr"],
    ["/en/unknown", "en"],
    ["/404", "en"],
    ["/french", "en"],
  ]) {
    assert.equal(matchRoute(path), null, path);
    assert.equal(localeOf(path), locale, path);
  }
});
