import { useEffect, useState } from "react";
import { type BrowserHints, type Detection, detectPlatform } from "./detectPlatform";

interface UserAgentData extends BrowserHints {
  getHighEntropyValues?: (names: readonly string[]) => Promise<BrowserHints>;
}

async function readHints(): Promise<BrowserHints | undefined> {
  const data = (navigator as Navigator & { userAgentData?: UserAgentData }).userAgentData;
  if (!data?.getHighEntropyValues) return data;
  try {
    return await data.getHighEntropyValues(["architecture", "model"]);
  } catch (error) {
    console.warn("Processor architecture unavailable", error);
    return data;
  }
}

async function readDetection(): Promise<Detection> {
  return detectPlatform({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    maxTouchPoints: navigator.maxTouchPoints,
    coarsePointer: window.matchMedia("(pointer: coarse)").matches,
    hints: await readHints(),
  });
}

export function useDetectedPlatform(): Detection | null {
  const [detection, setDetection] = useState<Detection | null>(null);

  useEffect(() => {
    let active = true;
    void readDetection().then((read) => {
      if (active) setDetection(read);
    });
    return () => {
      active = false;
    };
  }, []);

  return detection;
}
