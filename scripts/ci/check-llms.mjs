#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const DIST = resolve(process.argv[2] ?? "dist");
const SITE_URL = "https://bobine.fit";
const CLI = JSON.parse(readFileSync("src/content/reference/cli.json", "utf8"));
const API = JSON.parse(readFileSync("src/content/reference/api.json", "utf8"));
const RELEASE = JSON.parse(readFileSync("src/features/home/release.generated.json", "utf8"));
const FILES = [
  { llms: "llms.txt", home: "en/index.html" },
  { llms: "fr/llms.txt", home: "fr/index.html" },
];

function read(path) {
  return readFileSync(join(DIST, path), "utf8");
}

function coverageErrors(text) {
  const errors = [];
  const need = (fragment, what) => {
    if (!text.includes(fragment)) errors.push(`${what} missing: ${fragment}`);
  };
  need(`# Bobine\n\n> `, "llms.txt header");
  need(RELEASE.version, "Stable version");
  need(`/releases/tag/${RELEASE.tag}`, "notes of the Stable version");
  for (const command of CLI.commands) {
    need(`### bobine ${command.name}\n`, "command");
    for (const action of command.actions) need(`\`bobine ${command.name} ${action.name}`, "action");
  }
  for (const option of CLI.options) need(`- \`${option.name}\``, "common option");
  for (const exit of CLI.exit_codes) need(`- \`${exit.code}\``, "exit code");
  for (const group of API.groups) {
    need(`### /api/${group.name}\n`, "API domain");
    for (const route of group.routes) need(`\`${route.method} ${route.path}\``, "route");
  }
  return errors;
}

function downloadErrors(text, home) {
  const links = [...read(home).matchAll(/href="(https:\/\/packages\.bobine\.fit\/dl\/[^"]+)"/g)];
  if (links.length === 0) return [`no download link in ${home}`];
  return links
    .filter(([, href]) => !text.includes(`(${href})`))
    .map(([, href]) => `missing link: ${href}`);
}

function linkErrors(text) {
  const errors = [];
  for (const [url] of text.matchAll(/https:\/\/bobine\.fit[^\s)`]*/g)) {
    const [path, hash] = url
      .replace(/[.,;:]+$/, "")
      .slice(SITE_URL.length)
      .split("#");
    const clean = path.replace(/\/$/, "");
    const file = /\.[a-z0-9]+$/.test(clean) ? clean : `${clean}/index.html`;
    if (!existsSync(join(DIST, file))) {
      errors.push(`dead link: ${url}`);
    } else if (hash && !read(file).includes(`id="${hash}"`)) {
      errors.push(`missing anchor: ${url}`);
    }
  }
  return errors;
}

function punctuationErrors(text) {
  return [...text.matchAll(/https?:\/\/[^\s)`]*[.,;:](?=\s|$)/g)].map(
    ([url]) => `punctuation attached to the link: ${url}`,
  );
}

let failed = false;
for (const { llms, home } of FILES) {
  const text = read(llms);
  const errors = [
    ...coverageErrors(text),
    ...downloadErrors(text, home),
    ...linkErrors(text),
    ...punctuationErrors(text),
  ];
  if (/\bundefined\b|\[object |\bNaN\b/.test(text)) errors.push("value not rendered");
  for (const error of errors) console.error(`::error::${llms}: ${error}`);
  failed ||= errors.length > 0;
  console.log(`${llms}: ${text.split("\n").length} lines, ${errors.length} error(s)`);
}
process.exit(failed ? 1 : 0);
