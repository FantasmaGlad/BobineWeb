export interface DownloadCounts {
  schema_version: 1;
  sampled: string[];
  counted_until: string | null;
  total: number;
  raw: number;
  github: Record<string, number>;
  repositories: number;
  channels: Record<string, number>;
}

export const SCHEMA_VERSION: 1;

export function countsErrors(counts: unknown): string[];
export function createInitialCounts(): DownloadCounts;
export function parseCounts(value: unknown): DownloadCounts | null;
export function displayedDownloads(counts: DownloadCounts): number;
