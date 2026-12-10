#!/usr/bin/env node
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "FantasmaGlad/Bobine";
const FILES = ["cli.json", "api.json"];
const INLINE_CONTENT_LIMIT = 1024 * 1024;

export function blobSha(content) {
  return createHash("sha1").update(`blob ${content.length}\0`).update(content).digest("hex");
}

export async function fetchReferenceFile(tag, name, request = fetch) {
  if (!/^V\d+\.\d+\.\d+$/.test(tag)) throw new Error(`Stable tag expected, got ${tag}`);
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const url = `https://api.github.com/repos/${REPO}/contents/docs/reference/${name}?ref=${tag}`;
  const response = await request(url, { headers, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${name} at ${tag} unreachable: HTTP ${response.status}`);
  const entry = await response.json();
  if (entry.type !== "file" || entry.encoding !== "base64") {
    throw new Error(`${name} at ${tag} is not an inline file`);
  }
  if (!Number.isSafeInteger(entry.size) || entry.size < 2 || entry.size > INLINE_CONTENT_LIMIT) {
    throw new Error(`${name} at ${tag} has an unexpected size`);
  }
  const content = Buffer.from(entry.content, "base64");
  if (content.length !== entry.size || blobSha(content) !== entry.sha) {
    throw new Error(`${name} at ${tag} does not match its Git object`);
  }
  JSON.parse(content.toString("utf8"));
  return content;
}

export async function syncReference(tag, destination, request = fetch) {
  const contents = [];
  for (const name of FILES) contents.push(await fetchReferenceFile(tag, name, request));
  await mkdir(destination, { recursive: true });
  for (const [index, name] of FILES.entries()) {
    await writeFile(join(destination, `${name}.tmp`), contents[index]);
    await rename(join(destination, `${name}.tmp`), join(destination, name));
  }
  console.log(`reference: ${FILES.join(", ")} of Bobine ${tag}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const destination = resolve("src/content/reference");
  const release = JSON.parse(await readFile("src/features/home/release.generated.json", "utf8"));
  try {
    await syncReference(release.tag, destination);
  } catch (error) {
    if (!FILES.every((name) => existsSync(join(destination, name)))) {
      console.error(error.message);
      process.exit(1);
    }
    console.warn(`::warning::keeping the existing reference: ${error.message}`);
  }
}
