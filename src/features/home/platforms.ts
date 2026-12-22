import icons from "../../lib/assets.json";
import { HOMEBREW_INSTALL, type ReleaseInfo, SITE_DOWNLOAD_BASE, WINDOWS_INSTALL } from "./release";

type Localized = { fr: string; en: string };

export type Arch = "x64" | "arm";
export type PlatformId =
  "windows" | "macos" | "android" | "androidtv" | "debian" | "fedora" | "arch";

export interface PlatformLink {
  label: Localized;
  hardware: Localized;
  href: string;
}

export interface PlatformRow {
  id: PlatformId;
  name: Localized;
  label: string;
  icon: string;
  mono?: boolean;
  preferred: Arch;
  terminal?: { tool: "PowerShell" | "Homebrew"; command: string };
  repository?: "APT" | "DNF" | "pacman";
  x64?: PlatformLink;
  arm?: PlatformLink;
}

interface PlatformFile {
  label: Localized;
  hardware: Localized;
  file: (version: string) => string;
}

interface PlatformSpec extends Omit<PlatformRow, "icon" | Arch> {
  icon: keyof typeof icons;
  x64?: PlatformFile;
  arm?: PlatformFile;
}

const same = (text: string): Localized => ({ fr: text, en: text });
const INSTALLER: Localized = { fr: "Installeur", en: "Installer" };
const PACKAGE: Localized = { fr: "Paquet", en: "Package" };
const X64: Localized = { fr: "Intel ou AMD 64\u00a0bits", en: "Intel or AMD 64-bit" };
const ARM: Localized = same("ARM");

const APK: PlatformFile = {
  label: same("APK"),
  hardware: { fr: "Téléphone ou tablette", en: "Phone or tablet" },
  file: (v) => `Bobine-${v}.apk`,
};

const SPECS: readonly PlatformSpec[] = [
  {
    id: "windows",
    name: same("Windows"),
    label: "Windows 10+",
    icon: "os.windows",
    preferred: "x64",
    terminal: { tool: "PowerShell", command: WINDOWS_INSTALL },
    x64: { label: INSTALLER, hardware: X64, file: (v) => `Bobine-Setup-${v}.exe` },
    arm: { label: INSTALLER, hardware: ARM, file: (v) => `Bobine-Setup-${v}-arm64.exe` },
  },
  {
    id: "macos",
    name: same("macOS"),
    label: "macOS 11+",
    icon: "os.macos",
    mono: true,
    preferred: "arm",
    terminal: { tool: "Homebrew", command: HOMEBREW_INSTALL },
    x64: { label: same("Intel"), hardware: same("Intel"), file: (v) => `Bobine-Intel-${v}.dmg` },
    arm: {
      label: same("Apple Silicon"),
      hardware: same("Apple Silicon"),
      file: (v) => `Bobine-${v}.dmg`,
    },
  },
  {
    id: "android",
    name: same("Android"),
    label: "Android 14+",
    icon: "os.android",
    preferred: "arm",
    x64: APK,
    arm: APK,
  },
  {
    id: "androidtv",
    name: same("Android TV"),
    label: "Android TV 14+",
    icon: "os.androidtv",
    preferred: "arm",
    arm: { label: same("APK"), hardware: ARM, file: (v) => `Bobine-TV-${v}.apk` },
  },
  {
    id: "debian",
    name: { fr: "Debian et Ubuntu", en: "Debian and Ubuntu" },
    label: "Debian 13+, Ubuntu 24.04+",
    icon: "distro.debian",
    preferred: "x64",
    repository: "APT",
    x64: { label: same(".deb"), hardware: X64, file: (v) => `bobine_${v}_amd64.deb` },
    arm: { label: same(".deb"), hardware: ARM, file: (v) => `bobine_${v}_arm64.deb` },
  },
  {
    id: "fedora",
    name: { fr: "Fedora et RHEL", en: "Fedora and RHEL" },
    label: "Fedora 39+, RHEL 10+",
    icon: "distro.fedora",
    preferred: "x64",
    repository: "DNF",
    x64: { label: same(".rpm"), hardware: X64, file: (v) => `bobine-${v}-1.x86_64.rpm` },
    arm: { label: same(".rpm"), hardware: ARM, file: (v) => `bobine-${v}-1.aarch64.rpm` },
  },
  {
    id: "arch",
    name: same("Arch Linux"),
    label: "Arch Linux",
    icon: "distro.arch",
    preferred: "x64",
    repository: "pacman",
    x64: { label: PACKAGE, hardware: X64, file: (v) => `bobine-${v}-1-x86_64.pkg.tar.zst` },
    arm: { label: PACKAGE, hardware: ARM, file: (v) => `bobine-${v}-1-aarch64.pkg.tar.zst` },
  },
];

export function platformRows(release: ReleaseInfo): readonly PlatformRow[] {
  const base = `${SITE_DOWNLOAD_BASE}/${release.tag}`;
  const link = (target?: PlatformFile): PlatformLink | undefined =>
    target && {
      label: target.label,
      hardware: target.hardware,
      href: `${base}/${target.file(release.version)}`,
    };
  return SPECS.map(({ icon, x64, arm, ...spec }) => ({
    ...spec,
    icon: icons[icon].src,
    x64: link(x64),
    arm: link(arm),
  }));
}
