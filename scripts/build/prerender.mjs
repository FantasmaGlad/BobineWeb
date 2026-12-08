#!/usr/bin/env node
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { writeSiteFiles } from "./site-files.mjs";

const DIST = resolve("dist");
const SSR_DIR = resolve("dist-ssr");
const ROOT_REDIRECT =
  '<script>location.replace(/^fr\\b/i.test(navigator.language||"")?"/fr":"/en");</script>';

function fillTemplate(template, lang, head, body, extraHead = "") {
  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>.*?<\/title>/s, `${head}${extraHead ? `\n  ${extraHead}` : ""}`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

async function main() {
  const entry = await import(pathToFileURL(join(SSR_DIR, "prerender.js")).href);
  const template = await readFile(join(DIST, "index.html"), "utf8");
  const paths = [];
  for (const route of entry.ALL_PAGES) {
    const urlPath = entry.routePath(route.locale, route.page);
    paths.push(urlPath);
    const html = fillTemplate(
      template,
      route.locale,
      entry.headTags(route),
      entry.renderPath(urlPath),
    );
    const outFile = join(DIST, urlPath.slice(1), "index.html");
    await mkdir(dirname(outFile), { recursive: true });
    await writeFile(outFile, html);
    console.log(`prerender: ${urlPath}`);
  }
  const rootHtml = fillTemplate(
    template,
    "en",
    entry.headTags({ locale: "en", page: "home" }),
    entry.renderPath("/en"),
    ROOT_REDIRECT,
  );
  await writeFile(join(DIST, "index.html"), rootHtml);
  await writeFile(
    join(DIST, "404.html"),
    fillTemplate(template, "en", entry.headTags(null), entry.renderPath("/404")),
  );
  await writeFile(join(DIST, "llms.txt"), entry.buildLlms("en"));
  await writeFile(join(DIST, "fr", "llms.txt"), entry.buildLlms("fr"));
  await writeSiteFiles(DIST, entry.SITE_URL, paths);
  await rm(SSR_DIR, { recursive: true, force: true });
}

await main();
