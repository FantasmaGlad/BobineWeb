import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { fetchLatestStable } from "../build/fetch-release.mjs";

const SCRIPT = resolve("scripts/build/fetch-release.mjs");
const OFFLINE = 'data:text/javascript,globalThis.fetch=async()=>{throw new Error("offline")}';
const serve = (value) => async () => Response.json(value);

function runOffline(args) {
  const dir = mkdtempSync(join(tmpdir(), "bobine-release-test-"));
  try {
    mkdirSync(join(dir, "src/features/home"), { recursive: true });
    mkdirSync(join(dir, "public"), { recursive: true });
    const result = spawnSync(process.execPath, ["--import", OFFLINE, SCRIPT, ...args], {
      cwd: dir,
      encoding: "utf8",
      env: { ...process.env, GITHUB_TOKEN: "" },
    });
    return {
      ...result,
      written: existsSync(join(dir, "src/features/home/release.generated.json")),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("the build stops when the Stable release cannot be read", () => {
  const result = runOffline([]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, /Stable release unavailable: offline/);
  assert.equal(result.written, false);
});

test("the sample release needs no network", () => {
  const result = runOffline(["--sample"]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.equal(result.written, true);
});

test("the published Stable release is read from the API", async () => {
  const release = await fetchLatestStable(
    serve({ tag_name: "V1.2.3", published_at: "2026-12-01T10:00:00Z" }),
  );
  assert.deepEqual(release, {
    tag: "V1.2.3",
    version: "1.2.3",
    published: "2026-12-01",
    publishedAt: "2026-12-01T10:00:00Z",
  });
});

test("a pre-release, a malformed tag or a missing date is refused", async () => {
  const date = "2026-12-01T10:00:00Z";
  await assert.rejects(
    fetchLatestStable(serve({ tag_name: "V1.2.3", prerelease: true, published_at: date })),
    /release tag/,
  );
  await assert.rejects(
    fetchLatestStable(serve({ tag_name: "canary", published_at: date })),
    /release tag/,
  );
  await assert.rejects(fetchLatestStable(serve({ tag_name: "V1.2.3" })), /publication date/);
  await assert.rejects(
    fetchLatestStable(async () => new Response("", { status: 503 })),
    /HTTP 503/,
  );
});
