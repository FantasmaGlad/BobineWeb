#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL("../../", import.meta.url)), "public/.well-known/csaf");
const errors = [];
const fail = (m) => errors.push(m);

let meta = {};
try {
  meta = JSON.parse(readFileSync(join(root, "provider-metadata.json"), "utf8"));
} catch (e) {
  fail(`provider-metadata.json unreadable: ${e.message}`);
}

const BASE = "https://bobine.fit/.well-known/csaf";
if (meta.canonical_url !== `${BASE}/provider-metadata.json`) fail("unexpected canonical_url");
if (meta.metadata_version !== "2.0") fail("metadata_version must be 2.0");
if (!["csaf_publisher", "csaf_provider", "csaf_trusted_provider"].includes(meta.role))
  fail("invalid role");
if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/.test(meta.last_updated ?? ""))
  fail("invalid last_updated");
if (
  typeof meta.list_on_CSAF_aggregators !== "boolean" ||
  typeof meta.mirror_on_CSAF_aggregators !== "boolean"
)
  fail("aggregator flags missing");
const pub = meta.publisher ?? {};
if (pub.category !== "vendor" || !pub.name || pub.namespace !== "https://bobine.fit")
  fail("incomplete publisher");
const dirs = meta.distributions ?? [];
if (
  !dirs.length ||
  dirs.some(
    (d) =>
      !String(d.directory_url ?? "").startsWith(`${BASE}/`) ||
      !String(d.directory_url).endsWith("/"),
  )
)
  fail("invalid distributions.directory_url");
const fpr = readFileSync(join(root, "../../../security/fingerprint.txt"), "utf8").trim();
const keys = meta.public_openpgp_keys ?? [];
if (!keys.some((k) => k.fingerprint === fpr))
  fail(`public_openpgp_keys must contain the fingerprint ${fpr}`);

for (const file of ["white/index.txt", "white/changes.csv"])
  if (!existsSync(join(root, file))) fail(`${file} missing`);
if (existsSync(join(root, "white/index.txt"))) {
  for (const line of readFileSync(join(root, "white/index.txt"), "utf8")
    .split("\n")
    .filter(Boolean)) {
    for (const ext of ["", ".asc", ".sha512"])
      if (!existsSync(join(root, "white", line + ext)))
        fail(`listed advisory without a file: white/${line}${ext}`);
  }
}

if (errors.length) {
  console.error(errors.map((e) => `::error::${e}`).join("\n"));
  process.exit(1);
}
console.log("check-csaf: valid metadata, no published advisory, index and change log present.");
