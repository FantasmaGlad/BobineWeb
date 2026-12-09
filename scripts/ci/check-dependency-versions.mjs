#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXACT = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;
const FIELDS = ["dependencies", "devDependencies", "optionalDependencies"];

export function rangeErrors(manifest) {
  return FIELDS.flatMap((field) =>
    Object.entries(manifest[field] ?? {})
      .filter(([, version]) => !EXACT.test(version))
      .map(([name, version]) => `${field}: ${name} is "${version}", an exact version is required`),
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = rangeErrors(JSON.parse(readFileSync("package.json", "utf8")));
  for (const error of errors) console.error(`::error::${error}`);
  if (errors.length) process.exit(1);
  console.log("check-dependency-versions: every dependency has an exact version.");
}
