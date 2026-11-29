import generated from "./release.generated.json";

export const PACKAGE_REPOS_LIVE = true;
export const REPOSITORY_URL = "https://github.com/FantasmaGlad/Bobine";
export const MIRROR_URL = "https://gitlab.com/FantasmaGlad/Bobine";
export const PACKAGES_URL = "https://packages.bobine.fit";
export const SITE_DOWNLOAD_BASE = `${PACKAGES_URL}/dl/site`;
export const SECURITY_URL = "https://security.bobine.fit";
export const SIGNING_KEY_FINGERPRINT = "B77D 96D7 2F84 F36A CAA3 F872 9CBF 497D 829E E15A";

export interface ReleaseInfo {
  tag: string;
  version: string;
  published: string;
  publishedAt: string;
  downloads: number | null;
  countedUntil: string | null;
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  tag: "V5.2.2",
  version: "5.2.2",
  published: "2026-11-13",
  publishedAt: "2026-11-13T20:47:21Z",
  downloads: null,
  countedUntil: null,
};

export const RELEASE: ReleaseInfo = generated;
