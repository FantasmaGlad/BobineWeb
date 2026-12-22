#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const css = readFileSync(resolve("src/styles/tokens.css"), "utf8");

function parseVars(block) {
  return Object.fromEntries(
    [...block.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)].map((m) => [m[1], m[2]]),
  );
}

function luminance(hex) {
  const c = [0, 2, 4].map((i) => {
    const v = Number.parseInt(hex.slice(i + 1, i + 3), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const [lightPart, darkPart = ""] = css.split("@media (prefers-color-scheme: dark)");
const light = parseVars(lightPart);
const dark = { ...light, ...parseVars(darkPart) };

const pairs = [
  ["--text", "--bg", 7],
  ["--text", "--surface", 7],
  ["--text", "--sunk", 7],
  ["--muted", "--bg", 7],
  ["--muted", "--surface", 7],
  ["--muted", "--sunk", 7],
  ["--accent", "--bg", 7],
  ["--accent", "--surface", 7],
  ["--accent", "--sunk", 7],
  ["--accent-hover", "--bg", 7],
  ["--on-accent", "--accent-bg", 7],
  ["--on-accent", "--accent-hover", 7],
];

const errors = [];
for (const [mode, vars] of [
  ["ardoise-light", light],
  ["ardoise-dark", dark],
]) {
  for (const [fg, bg, min] of pairs) {
    if (!vars[fg] || !vars[bg]) {
      errors.push(`${mode}: missing token ${fg} or ${bg}`);
      continue;
    }
    const ratio = contrast(vars[fg], vars[bg]);
    if (ratio < min) {
      errors.push(`${mode}: ${fg} on ${bg} = ${ratio.toFixed(2)}:1 (min ${min}:1 AAA)`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.map((e) => `::error::${e}`).join("\n"));
  process.exit(1);
}
console.log(`check-contrast: 2 ardoise modes, ${pairs.length * 2} WCAG AAA pairs >= 7:1.`);
