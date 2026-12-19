import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";

function assets(tag, suffix, without = []) {
  const release = tag.startsWith("V") ? `${suffix}-1` : suffix;
  const separator = tag.startsWith("V") ? "-1-" : "-";
  return [
    `bobine-${release}.x86_64.rpm`,
    `bobine-${release}.aarch64.rpm`,
    `bobine-${suffix}${separator}x86_64.pkg.tar.zst`,
    `bobine-${suffix}${separator}aarch64.pkg.tar.zst`,
    `Bobine-Setup-${suffix}.exe`,
    `Bobine-Setup-${suffix}-arm64.exe`,
    `bobine_${suffix}_amd64.deb`,
    `bobine_${suffix}_arm64.deb`,
    `Bobine-${suffix}.dmg`,
    `Bobine-Intel-${suffix}.dmg`,
    `Bobine-${suffix}.apk`,
    `Bobine-TV-${suffix}.apk`,
  ]
    .filter((name) => !without.includes(name))
    .map((name) => ({ name }));
}

function run(releases) {
  const stubs = mkdtempSync(join(tmpdir(), "release-sync-"));
  try {
    writeFileSync(join(stubs, "releases.json"), JSON.stringify(releases));
    writeFileSync(
      join(stubs, "curl"),
      [
        "#!/bin/sh",
        "for last; do :; done",
        'case "$last" in',
        `  *releases*) cat "${join(stubs, "releases.json")}" ;;`,
        '  *) printf \'{"content":"%s"}\' "$(printf \'9.9.9\' | base64)" ;;',
        "esac",
        "",
      ].join("\n"),
    );
    writeFileSync(join(stubs, "node"), "#!/bin/sh\ncat > /dev/null\n");
    chmodSync(join(stubs, "curl"), 0o700);
    chmodSync(join(stubs, "node"), 0o700);
    return spawnSync("bash", ["scripts/ci/check-release-sync.sh"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, PATH: `${stubs}:${process.env.PATH}`, GITHUB_TOKEN: "" },
    });
  } finally {
    rmSync(stubs, { recursive: true, force: true });
  }
}

function releases(stableWithout = []) {
  return [
    {
      tag_name: "V9.9.9",
      draft: false,
      prerelease: false,
      assets: assets("V9.9.9", "9.9.9", stableWithout),
    },
    { tag_name: "beta", draft: false, prerelease: true, assets: assets("beta", "beta") },
    { tag_name: "canary", draft: false, prerelease: true, assets: assets("canary", "canary") },
  ];
}

describe("check-release-sync", () => {
  it("reports every channel whose files are all published", () => {
    const result = run(releases());
    assert.equal(result.status, 0, result.stdout + result.stderr);
    for (const line of ["Stable (V9.9.9)", "Beta (beta)", "Canary (canary)"]) {
      assert.ok(result.stdout.includes(`${line}: expected files present`), result.stdout);
    }
  });

  it("does not report a channel with a missing file as complete", () => {
    const result = run(releases(["Bobine-TV-9.9.9.apk"]));
    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.ok(
      result.stdout.includes("Stable (V9.9.9): file Bobine-TV-9.9.9.apk missing"),
      result.stdout,
    );
    assert.ok(!result.stdout.includes("Stable (V9.9.9): expected files present"), result.stdout);
    assert.ok(result.stdout.includes("Beta (beta): expected files present"), result.stdout);
  });
});
