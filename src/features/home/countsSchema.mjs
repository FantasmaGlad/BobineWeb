export const SCHEMA_VERSION = 1;

const FIELDS = [
  "schema_version",
  "sampled",
  "counted_until",
  "total",
  "raw",
  "github",
  "repositories",
  "channels",
];

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

function isCountMap(value) {
  return isObject(value) && Object.values(value).every(isCount);
}

function isIsoDate(value) {
  if (typeof value !== "string") return false;
  const match = ISO_DATE_RE.exec(value);
  if (!match) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function countsErrors(counts) {
  if (!isObject(counts)) return ["not a JSON object"];
  const errors = Object.keys(counts)
    .filter((field) => !FIELDS.includes(field))
    .map((field) => `unknown field ${field}`);
  if (counts.schema_version !== SCHEMA_VERSION) {
    errors.push(`schema_version must be ${SCHEMA_VERSION}`);
  }
  if (counts.counted_until !== null && !isIsoDate(counts.counted_until)) {
    errors.push("counted_until must be YYYY-MM-DD or null");
  }
  for (const field of ["total", "raw", "repositories"]) {
    if (!isCount(counts[field])) errors.push(`${field} must be a count`);
  }
  for (const field of ["github", "channels"]) {
    if (!isCountMap(counts[field])) errors.push(`${field} must map names to counts`);
  }
  if (!Array.isArray(counts.sampled) || !counts.sampled.every((field) => FIELDS.includes(field))) {
    errors.push("sampled must list fields of the counts");
  }
  return errors;
}

export function createInitialCounts() {
  return {
    schema_version: SCHEMA_VERSION,
    sampled: ["total", "raw", "repositories", "channels"],
    counted_until: null,
    total: 0,
    raw: 0,
    github: { total: 0, installer: 0, package: 0, android: 0, all_files: 0 },
    repositories: 0,
    channels: { apt: 0, dnf: 0, pacman: 0, site: 0, homebrew: 0, script: 0 },
  };
}

export function parseCounts(value) {
  return countsErrors(value).length === 0 ? value : null;
}

export function displayedDownloads(counts) {
  const githubAll = typeof counts.github.all_files === "number" ? counts.github.all_files : 0;
  return Math.max(counts.total, counts.raw, githubAll);
}
