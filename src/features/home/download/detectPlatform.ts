export type DetectedArch = "x64" | "arm" | null;
export type DetectedSystem =
  | "windows"
  | "macos"
  | "android"
  | "androidtv"
  | "debian"
  | "fedora"
  | "arch"
  | "linux"
  | "ios"
  | null;

export interface BrowserHints {
  platform: string;
  mobile: boolean;
  architecture?: string;
  model?: string;
}

export interface BrowserSignals {
  userAgent: string;
  platform: string;
  maxTouchPoints: number;
  coarsePointer: boolean;
  hints?: BrowserHints;
}

export interface Detection {
  system: DetectedSystem;
  arch: DetectedArch;
}

const ROBOT = /(?:bot|crawler|spider)\/|\+https?:\/\//i;
const WITHOUT_RELEASE = /CrOS|Tizen|Web0S|webOS|KAIOS|Windows Phone|Xbox/i;
const TELEVISION =
  /\bTV\b|Smart-?TV|Google-?TV|MiTV|MIBOX|BRAVIA|Chromecast|\bCrKey\b|\bAFT[A-Z0-9]+\b/i;
const ARM_MACHINE = /\b(?:aarch64|arm64|armv8l?)\b/i;

const DISTRIBUTIONS = [
  ["debian", /\b(?:Debian|Ubuntu)\b/],
  ["fedora", /\b(?:Fedora|Red Hat|RHEL)\b/],
  ["arch", /\bArch Linux\b/],
] as const;

function isApplePortable({ userAgent, maxTouchPoints }: BrowserSignals): boolean {
  return /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
}

function isAndroid({ userAgent, maxTouchPoints, coarsePointer, hints }: BrowserSignals): boolean {
  if (/Android/i.test(userAgent) || hints?.platform === "Android") return true;
  return /X11; Linux/.test(userAgent) && maxTouchPoints > 0 && coarsePointer;
}

function detectSystem(signals: BrowserSignals): DetectedSystem {
  const { userAgent, hints } = signals;
  if (ROBOT.test(userAgent) || WITHOUT_RELEASE.test(userAgent)) return null;
  if (/^Chrom(?:e|ium) OS$/.test(hints?.platform ?? "")) return null;
  if (isApplePortable(signals)) return "ios";
  if (isAndroid(signals)) {
    return TELEVISION.test(`${userAgent} ${hints?.model ?? ""}`) ? "androidtv" : "android";
  }
  if (/Windows NT/.test(userAgent)) return "windows";
  if (/Macintosh/.test(userAgent)) return "macos";
  if (!/Linux/.test(userAgent)) return null;
  return DISTRIBUTIONS.find(([, name]) => name.test(userAgent))?.[0] ?? "linux";
}

function detectArch({ userAgent, platform, hints }: BrowserSignals): DetectedArch {
  if (hints?.architecture === "arm") return "arm";
  if (hints?.architecture === "x86") return "x64";
  return ARM_MACHINE.test(`${userAgent} ${platform}`) ? "arm" : null;
}

export function detectPlatform(signals: BrowserSignals): Detection {
  const system = detectSystem(signals);
  return { system, arch: system === null ? null : detectArch(signals) };
}
