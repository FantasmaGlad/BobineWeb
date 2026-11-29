#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("../../", import.meta.url));
const iconsDir = join(repo, "public/images/icons");
const registry = JSON.parse(readFileSync(join(repo, "src/lib/assets.json"), "utf8"));
const notice = readFileSync(join(repo, "docs/NOTICE.md"), "utf8").toLowerCase();
const MAX_BYTES = 12288;
const errors = [];

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

const used = new Set();
for (const [key, def] of Object.entries(registry)) {
  const file = join(repo, "public", def.src);
  used.add(file);
  if (!existsSync(file)) {
    errors.push(`${key}: missing ${def.src}`);
    continue;
  }
  const size = statSync(file).size;
  const limit = Math.min(def.maxBytes ?? MAX_BYTES, 250 * 1024);
  if (size > limit) errors.push(`${key}: ${size} bytes (max ${limit})`);
  const svg = readFileSync(file, "utf8");
  if (!/^\s*<svg[\s>]/.test(svg)) errors.push(`${key}: not an SVG`);
  if (/<image\b|data:image|<script\b|<foreignObject\b/i.test(svg)) {
    errors.push(`${key}: embedded raster, script or foreignObject`);
  }
  if (!def.name || !notice.includes(def.name.toLowerCase())) {
    errors.push(`${key}: brand "${def.name}" missing from docs/NOTICE.md`);
  }
}

for (const file of walk(iconsDir)) {
  if (!used.has(file)) errors.push(`orphan icon: ${relative(repo, file)}`);
}

if (errors.length > 0) {
  console.error(errors.map((e) => `::error::${e}`).join("\n"));
  process.exit(1);
}
console.log(`check-assets: ${Object.keys(registry).length} registered SVG icons verified.`);
