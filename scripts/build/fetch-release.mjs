#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const REPO = "FantasmaGlad/Bobine";
const OUTPUT = resolve("src/features/home/release.generated.json");
const FALLBACK = {
  tag: "V5.2.2",
  version: "5.2.2",
  publishedAt: "2026-11-13T20:47:21Z",
};

async function fetchLatestStable() {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
    headers,
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.draft || data.prerelease || !/^V\d+\.\d+\.\d+$/.test(data.tag_name ?? "")) {
    throw new Error(`unexpected release tag: ${data.tag_name}`);
  }
  return {
    tag: data.tag_name,
    version: data.tag_name.replace(/^V/, ""),
    publishedAt: data.published_at ?? FALLBACK.publishedAt,
  };
}

async function main() {
  let release = FALLBACK;
  if (!process.argv.includes("--sample")) {
    try {
      release = await fetchLatestStable();
    } catch (err) {
      console.warn(`::warning::using fallback release ${FALLBACK.tag}: ${err.message}`);
    }
  }
  await writeFile(OUTPUT, `${JSON.stringify(release, null, 2)}\n`);
  console.log(`release: ${release.tag} (${release.version})`);
}

await main();
