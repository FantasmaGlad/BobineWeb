import { PACKAGES_URL, type ReleaseInfo, SITE_DOWNLOAD_BASE } from "./release";

export interface PlatformLink {
  label: string;
  href: string;
}

export interface PlatformRow {
  id: string;
  label: string;
  icon: string;
  mono?: boolean;
  requirements: { fr: string; en: string };
  links: readonly PlatformLink[];
}

interface PlatformSpec {
  id: string;
  label: string;
  icon: string;
  mono?: boolean;
  requirements: { fr: string; en: string };
  links: (base: string, v: string) => readonly PlatformLink[];
}

const SPECS: readonly PlatformSpec[] = [
  {
    id: "windows",
    label: "Windows 10+",
    icon: "/images/icons/os/windows.svg",
    requirements: { fr: "Installeur .exe", en: ".exe installer" },
    links: (b, v) => [
      { label: "x64", href: `${b}/Bobine-Setup-${v}.exe` },
      { label: "ARM64", href: `${b}/Bobine-Setup-${v}-arm64.exe` },
    ],
  },
  {
    id: "macos",
    label: "macOS",
    icon: "/images/icons/os/apple.svg",
    mono: true,
    requirements: { fr: "Apple Silicon, .dmg", en: "Apple Silicon, .dmg" },
    links: (b, v) => [{ label: "Apple Silicon", href: `${b}/Bobine-${v}.dmg` }],
  },
  {
    id: "debian",
    label: "Debian, Ubuntu",
    icon: "/images/icons/distros/debian.svg",
    requirements: { fr: "glibc 2.38+", en: "glibc 2.38+" },
    links: (b, v) => [
      { label: "APT", href: `${PACKAGES_URL}/debian/` },
      { label: "amd64", href: `${b}/bobine_${v}_amd64.deb` },
      { label: "arm64", href: `${b}/bobine_${v}_arm64.deb` },
    ],
  },
  {
    id: "fedora",
    label: "Fedora, RHEL",
    icon: "/images/icons/distros/fedora.svg",
    requirements: { fr: "glibc 2.38+", en: "glibc 2.38+" },
    links: (b, v) => [
      { label: "DNF", href: `${PACKAGES_URL}/fedora/` },
      { label: "x86_64", href: `${b}/bobine-${v}-1.x86_64.rpm` },
      { label: "aarch64", href: `${b}/bobine-${v}-1.aarch64.rpm` },
    ],
  },
  {
    id: "arch",
    label: "Arch Linux",
    icon: "/images/icons/distros/arch.svg",
    requirements: { fr: "glibc 2.38+", en: "glibc 2.38+" },
    links: (b, v) => [
      { label: "pacman", href: `${PACKAGES_URL}/arch/` },
      { label: "x86_64", href: `${b}/bobine-${v}-1-x86_64.pkg.tar.zst` },
      { label: "aarch64", href: `${b}/bobine-${v}-1-aarch64.pkg.tar.zst` },
    ],
  },
  {
    id: "android",
    label: "Android",
    icon: "/images/icons/os/android.svg",
    requirements: { fr: "Android 14+, ARM64", en: "Android 14+, ARM64" },
    links: (b, v) => [{ label: "APK", href: `${b}/Bobine-${v}.apk` }],
  },
  {
    id: "androidtv",
    label: "Android TV",
    icon: "/images/icons/os/androidtv.svg",
    requirements: { fr: "ARM 32/64 bits", en: "ARM 32/64-bit" },
    links: (b, v) => [{ label: "APK TV", href: `${b}/Bobine-TV-${v}.apk` }],
  },
];

export function platformRows(release: ReleaseInfo): readonly PlatformRow[] {
  const base = `${SITE_DOWNLOAD_BASE}/${release.tag}`;
  return SPECS.map((spec) => ({
    id: spec.id,
    label: spec.label,
    icon: spec.icon,
    mono: spec.mono,
    requirements: spec.requirements,
    links: spec.links(base, release.version),
  }));
}
