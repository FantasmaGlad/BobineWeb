import icons from "../../lib/assets.json";
import { type ReleaseInfo, SITE_DOWNLOAD_BASE } from "./release";

type Localized = { fr: string; en: string };

export interface PlatformLink {
  label: Localized;
  href: string;
}

export interface PlatformRow {
  id: string;
  label: string;
  icon: string;
  mono?: boolean;
  x64?: PlatformLink;
  arm?: PlatformLink;
}

interface PlatformSpec {
  id: string;
  label: string;
  icon: keyof typeof icons;
  mono?: boolean;
  format: Localized;
  x64Format?: Localized;
  x64?: (v: string) => string;
  arm?: (v: string) => string;
}

const INSTALLER: Localized = { fr: "Installeur", en: "Installer" };
const PACKAGE: Localized = { fr: "Paquet", en: "Package" };
const same = (text: string): Localized => ({ fr: text, en: text });

const SPECS: readonly PlatformSpec[] = [
  {
    id: "windows",
    label: "Windows 10+",
    icon: "os.windows",
    format: INSTALLER,
    x64: (v) => `Bobine-Setup-${v}.exe`,
    arm: (v) => `Bobine-Setup-${v}-arm64.exe`,
  },
  {
    id: "macos",
    label: "macOS 11+",
    icon: "os.macos",
    mono: true,
    format: same("Apple Silicon"),
    x64Format: same("Intel"),
    x64: (v) => `Bobine-Intel-${v}.dmg`,
    arm: (v) => `Bobine-${v}.dmg`,
  },
  {
    id: "debian",
    label: "Debian 13+, Ubuntu 24.04+",
    icon: "distro.debian",
    format: same(".deb"),
    x64: (v) => `bobine_${v}_amd64.deb`,
    arm: (v) => `bobine_${v}_arm64.deb`,
  },
  {
    id: "fedora",
    label: "Fedora 39+, RHEL 10+",
    icon: "distro.fedora",
    format: same(".rpm"),
    x64: (v) => `bobine-${v}-1.x86_64.rpm`,
    arm: (v) => `bobine-${v}-1.aarch64.rpm`,
  },
  {
    id: "arch",
    label: "Arch Linux",
    icon: "distro.arch",
    format: PACKAGE,
    x64: (v) => `bobine-${v}-1-x86_64.pkg.tar.zst`,
    arm: (v) => `bobine-${v}-1-aarch64.pkg.tar.zst`,
  },
  {
    id: "android",
    label: "Android 14+",
    icon: "os.android",
    format: same("APK"),
    x64: (v) => `Bobine-${v}.apk`,
    arm: (v) => `Bobine-${v}.apk`,
  },
  {
    id: "androidtv",
    label: "Android TV 14+",
    icon: "os.androidtv",
    format: same("APK"),
    arm: (v) => `Bobine-TV-${v}.apk`,
  },
];

export function platformRows(release: ReleaseInfo): readonly PlatformRow[] {
  const base = `${SITE_DOWNLOAD_BASE}/${release.tag}`;
  const link = (format: Localized, file?: (v: string) => string) =>
    file ? { label: format, href: `${base}/${file(release.version)}` } : undefined;
  return SPECS.map((spec) => ({
    id: spec.id,
    label: spec.label,
    icon: icons[spec.icon].src,
    mono: spec.mono,
    x64: link(spec.x64Format ?? spec.format, spec.x64),
    arm: link(spec.format, spec.arm),
  }));
}
