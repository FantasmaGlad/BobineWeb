#!/usr/bin/env node
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repository = "FantasmaGlad/Bobine";
const apiRoot = `https://api.github.com/repos/${repository}`;
const sha256 = (content) => createHash("sha256").update(content).digest("hex");
export const INSTALLER = { name: "install.ps1", source: "install-ps1-source.json" };

export async function releaseMetadata(tag, request = fetch, name = INSTALLER.name) {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const endpoint = tag ? `tags/${encodeURIComponent(tag)}` : "latest";
  const response = await request(`${apiRoot}/releases/${endpoint}`, {
    headers,
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`Stable release unreachable: HTTP ${response.status}`);
  const release = await response.json();
  if (
    release.draft !== false ||
    release.prerelease !== false ||
    !/^V?\d+\.\d+\.\d+$/.test(release.tag_name)
  )
    throw new Error("Stable release expected");
  const assets = release.assets.filter((asset) => asset.name === name);
  if (assets.length !== 1) throw new Error(`Exactly one ${name} asset is required`);
  const asset = assets[0];
  if (!/^sha256:[a-f0-9]{64}$/.test(asset.digest ?? ""))
    throw new Error("GitHub SHA-256 digest missing or invalid");
  const url = `https://github.com/${repository}/releases/download/${encodeURIComponent(release.tag_name)}/${name}`;
  if (
    asset.browser_download_url !== url ||
    !Number.isSafeInteger(asset.size) ||
    asset.size < 2 ||
    asset.size > 2_000_000
  )
    throw new Error(`Asset ${name} not as expected`);
  return {
    repository,
    tag: release.tag_name,
    release_id: release.id,
    asset_id: asset.id,
    url,
    size: asset.size,
    sha256: asset.digest.slice(7),
  };
}

export function verifyInstaller(script, source) {
  if (script.length !== source.size || sha256(script) !== source.sha256)
    throw new Error("The installer does not match the digest of the release");
  if (script.toString("utf8").trimStart().startsWith("<"))
    throw new Error("install.ps1 looks like an HTML page");
}

export async function syncInstaller(destination, request = fetch) {
  const source = await releaseMetadata(undefined, request);
  const response = await request(source.url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`Installer unreachable: HTTP ${response.status}`);
  const script = Buffer.from(await response.arrayBuffer());
  verifyInstaller(script, source);
  await mkdir(destination, { recursive: true });
  await writeFile(join(destination, `${INSTALLER.name}.tmp`), script);
  await writeFile(
    join(destination, `${INSTALLER.source}.tmp`),
    `${JSON.stringify(source, null, 2)}\n`,
  );
  await rename(join(destination, `${INSTALLER.name}.tmp`), join(destination, INSTALLER.name));
  await rename(join(destination, `${INSTALLER.source}.tmp`), join(destination, INSTALLER.source));
  console.log(`${INSTALLER.name} Stable ${source.tag}: SHA-256 ${source.sha256} verified.`);
}

export async function verifyServedInstaller(scriptPath, sourcePath, request = fetch) {
  const source = JSON.parse(await readFile(sourcePath, "utf8"));
  const canonical = await releaseMetadata(source.tag, request, source.url?.split("/").pop());
  for (const key of Object.keys(canonical))
    if (source[key] !== canonical[key])
      throw new Error(`Provenance differs from the release: ${key}`);
  verifyInstaller(await readFile(scriptPath), canonical);
  console.log(`Served installer matches the release ${canonical.tag}.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv[2] === "--verify-served")
      await verifyServedInstaller(process.argv[3], process.argv[4]);
    else await syncInstaller(resolve("public"));
  } catch (error) {
    if (error.message?.includes("HTTP 403")) {
      const { existsSync } = await import("node:fs");
      if (
        existsSync(join(resolve("public"), INSTALLER.name)) &&
        existsSync(join(resolve("public"), INSTALLER.source))
      ) {
        console.warn(
          "::warning::GitHub API rate-limited (HTTP 403); keeping the existing installer in public/",
        );
        process.exit(0);
      }
    }
    console.error(error.message);
    process.exitCode = 1;
  }
}
