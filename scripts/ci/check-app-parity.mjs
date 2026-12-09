#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const COPIES = [
  ["src/content/reference/cli.json", "docs/reference/cli.json"],
  ["src/content/reference/api.json", "docs/reference/api.json"],
];

const source = process.argv[2] ?? process.env.BOBINE_SOURCE_DIR;
if (!source || !existsSync(source)) {
  console.log("::warning::application sources not found: parity not checked.");
  process.exit(0);
}
const stale = COPIES.filter(
  ([ours, theirs]) => readFileSync(ours, "utf8") !== readFileSync(join(source, theirs), "utf8"),
);
for (const [ours, theirs] of stale) {
  console.error(
    `::error::${ours} differs from ${theirs} of Bobine: copy the file of the application.`,
  );
}
if (stale.length) process.exit(1);
console.log(`check-app-parity: ${COPIES.length} files identical to those of the application.`);
