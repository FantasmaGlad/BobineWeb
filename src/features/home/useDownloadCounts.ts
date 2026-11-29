import { useEffect, useState } from "react";
import { displayedDownloads, parseCounts } from "./countsSchema.mjs";

const COUNTS_ENDPOINT = "/api/downloads.json";
const FETCH_TIMEOUT_MS = 10_000;

export function useDownloadCounts(initial: number | null): number | null {
  const [downloads, setDownloads] = useState<number | null>(initial);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    async function refresh() {
      try {
        const res = await fetch(COUNTS_ENDPOINT, {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        if (!res.ok) return;
        const parsed = parseCounts(await res.json());
        if (parsed !== null) setDownloads(displayedDownloads(parsed));
      } catch {
        return;
      } finally {
        window.clearTimeout(timer);
      }
    }

    void refresh();
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return downloads;
}
