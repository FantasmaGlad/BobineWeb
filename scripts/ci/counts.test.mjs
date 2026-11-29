import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  countsErrors,
  createInitialCounts,
  displayedDownloads,
  parseCounts,
} from "../../src/features/home/countsSchema.mjs";

function makeCounts(overrides = {}) {
  return {
    schema_version: 1,
    sampled: ["total", "raw", "repositories", "channels"],
    counted_until: "2026-12-01",
    total: 85,
    raw: 145,
    github: { total: 65, installer: 40, package: 15, android: 10, all_files: 125 },
    repositories: 20,
    channels: { apt: 12, dnf: 5, pacman: 3, site: 7, homebrew: 4, script: 0 },
    ...overrides,
  };
}

describe("countsSchema", () => {
  const cases = [
    ["valid payload", makeCounts(), true],
    ["initial zero payload", createInitialCounts(), true],
    ["null counted_until", makeCounts({ counted_until: null }), true],
    ["missing schema_version", makeCounts({ schema_version: undefined }), false],
    ["wrong schema_version", makeCounts({ schema_version: 2 }), false],
    ["negative total", makeCounts({ total: -1 }), false],
    ["string total", makeCounts({ total: "85" }), false],
    ["float raw", makeCounts({ raw: 1.5 }), false],
    ["array github", makeCounts({ github: [1, 2] }), false],
    ["non-integer channel", makeCounts({ channels: { apt: "many" } }), false],
    ["bad date syntax", makeCounts({ counted_until: "yesterday" }), false],
    ["impossible calendar date", makeCounts({ counted_until: "2026-02-31" }), false],
    ["unknown sampled field", makeCounts({ sampled: ["visitors"] }), false],
    ["unknown extra field", makeCounts({ message: "<script>" }), false],
    ["array root", [], false],
    ["null root", null, false],
  ];

  for (const [label, data, expected] of cases) {
    it(label, () => {
      assert.equal(countsErrors(data).length === 0, expected);
      assert.equal(parseCounts(data) !== null, expected);
    });
  }

  it("picks the highest valid download count", () => {
    assert.equal(displayedDownloads(makeCounts()), 145);
    assert.equal(
      displayedDownloads(
        makeCounts({ total: 200, raw: 145, github: { total: 100, all_files: 120 } }),
      ),
      200,
    );
    assert.equal(
      displayedDownloads(makeCounts({ total: 10, raw: 20, github: { total: 10, all_files: 979 } })),
      979,
    );
  });
});
