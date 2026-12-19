#!/usr/bin/env node
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  countsErrors,
  createInitialCounts,
  displayedDownloads,
} from "../../src/features/home/countsSchema.mjs";

const REPO = "FantasmaGlad/Bobine";
const COUNTS_URL =
  "https://raw.githubusercontent.com/FantasmaGlad/bobine-packages/compteurs/telechargements.json";
const MAX_BYTES = 1024 * 1024;
const OUTPUT = resolve("src/features/home/release.generated.json");
const API_COUNTS_PATH = resolve("public/api/downloads.json");
const VERSION_PATH = resolve("public/version.txt");

const SAMPLE_RELEASE = {
  tag: "V7.0.0",
  version: "7.0.0",
  published: "2026-12-08",
  publishedAt: "2026-12-08T11:18:16Z",
};

async function fetchJsonBounded(url, headers = {}, timeoutMs = 15_000, request = fetch) {
  const res = await request(url, { headers, signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  if (Buffer.byteLength(text, "utf8") > MAX_BYTES) {
    throw new Error(`response exceeds ${MAX_BYTES} bytes`);
  }
  return JSON.parse(text);
}

export async function fetchLatestStable(request = fetch) {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const data = await fetchJsonBounded(
    `https://api.github.com/repos/${REPO}/releases/latest`,
    headers,
    20_000,
    request,
  );
  if (data.draft || data.prerelease || !/^V\d+\.\d+\.\d+$/.test(data.tag_name ?? "")) {
    throw new Error(`unexpected release tag: ${data.tag_name}`);
  }
  const publishedAt = data.published_at;
  if (!/^\d{4}-\d{2}-\d{2}T/.test(publishedAt ?? "")) {
    throw new Error(`unexpected publication date: ${publishedAt}`);
  }
  return {
    tag: data.tag_name,
    version: data.tag_name.replace(/^V/, ""),
    published: publishedAt.slice(0, 10),
    publishedAt,
  };
}

async function fetchLedgerCounts() {
  try {
    const read = await fetchJsonBounded(COUNTS_URL, { Accept: "application/json" });
    const errors = countsErrors(read);
    if (errors.length === 0) return read;
    console.warn(`::warning::download counts refused (${errors.join("; ")})`);
    return null;
  } catch (err) {
    console.warn(`::warning::download counts unavailable: ${err.message}`);
    return null;
  }
}

async function writeCountsArtifact(counts) {
  if (!counts) {
    await rm(API_COUNTS_PATH, { force: true });
    return;
  }
  await mkdir(dirname(API_COUNTS_PATH), { recursive: true });
  await writeFile(API_COUNTS_PATH, `${JSON.stringify(counts, null, 2)}\n`);
}

async function main() {
  const isSample = process.argv.includes("--sample");
  const release = isSample ? SAMPLE_RELEASE : await fetchLatestStable();
  const counts = isSample ? createInitialCounts() : await fetchLedgerCounts();
  await writeCountsArtifact(counts);
  await writeFile(VERSION_PATH, `${release.version}\n`);
  const payload = {
    ...release,
    downloads: counts ? displayedDownloads(counts) : null,
    countedUntil: counts ? counts.counted_until : null,
  };
  await writeFile(OUTPUT, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`release: ${payload.tag} (${payload.version}), downloads=${payload.downloads}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await main();
  } catch (error) {
    console.error(`Stable release unavailable: ${error.message}`);
    process.exit(1);
  }
}
