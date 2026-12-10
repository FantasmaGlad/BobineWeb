import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { blobSha, fetchReferenceFile, syncReference } from "../build/fetch-reference.mjs";

const body = Buffer.from('{"commands": []}\n');
function entry(overrides = {}) {
  return {
    type: "file",
    encoding: "base64",
    size: body.length,
    sha: blobSha(body),
    content: body.toString("base64"),
    ...overrides,
  };
}
const serve = (value) => async () => Response.json(value);

test("the Git object name of a known blob", () => {
  assert.equal(blobSha(Buffer.from("hello\n")), "ce013625030ba8dba906f756967f9e9ca394464a");
});

test("both files are written from the Stable tag", async () => {
  const dir = await mkdtemp(join(tmpdir(), "bobine-reference-test-"));
  try {
    const urls = [];
    const request = async (url) => {
      urls.push(url);
      return Response.json(entry());
    };
    await syncReference("V1.2.3", dir, request);
    assert.deepEqual(await readFile(join(dir, "cli.json")), body);
    assert.deepEqual(await readFile(join(dir, "api.json")), body);
    assert.ok(urls.every((url) => url.endsWith("?ref=V1.2.3")));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("a file that is not the announced Git object is refused", async () => {
  const other = Buffer.from('{"commands": [1]}\n').toString("base64");
  await assert.rejects(
    fetchReferenceFile("V1.2.3", "cli.json", serve(entry({ content: other }))),
    /Git object/,
  );
  await assert.rejects(
    fetchReferenceFile("V1.2.3", "cli.json", serve(entry({ sha: "0".repeat(40) }))),
    /Git object/,
  );
});

test("an oversized, missing or rolling source is refused", async () => {
  await assert.rejects(
    fetchReferenceFile("V1.2.3", "cli.json", serve(entry({ size: 2_000_000 }))),
    /size/,
  );
  await assert.rejects(
    fetchReferenceFile("V1.2.3", "cli.json", async () => new Response("", { status: 404 })),
    /HTTP 404/,
  );
  await assert.rejects(fetchReferenceFile("canary", "cli.json", serve(entry())), /Stable tag/);
});
