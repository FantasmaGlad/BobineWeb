import generated from "./release.generated.json";

export const REPOSITORY_URL = "https://github.com/FantasmaGlad/Bobine";
export const MIRROR_PROFILE_URL = "https://gitea.com/FantasmaGlad";
export const MIRROR_URL = `${MIRROR_PROFILE_URL}/Bobine`;
export const PACKAGES_URL = "https://packages.bobine.fit";
export const PACKAGES_PAGE = { en: PACKAGES_URL, fr: `${PACKAGES_URL}/fr/` };
export const SITE_DOWNLOAD_BASE = `${PACKAGES_URL}/dl/site`;
export const SECURITY_URL = "https://security.bobine.fit";
export const SECURITY_PAGE = { en: SECURITY_URL, fr: `${SECURITY_URL}/fr/` };
export const SIGNING_KEY_FINGERPRINT = "B77D 96D7 2F84 F36A CAA3 F872 9CBF 497D 829E E15A";
export const DOCS_URL = "https://docs.bobine.fit";
export const WINDOWS_INSTALL = "irm https://bobine.fit/install.ps1 | iex";
export const VERIFICATION_URL = {
  en: `${REPOSITORY_URL}/blob/main/docs/SECURITY.md#verification`,
  fr: `${REPOSITORY_URL}/blob/main/docs/fr/SECURITY.md#vérification`,
};
export const HOMEBREW_INSTALL = "brew install --cask fantasmaglad/bobine/bobine";

export interface ReleaseInfo {
  tag: string;
  version: string;
  published: string;
  publishedAt: string;
  downloads: number | null;
  countedUntil: string | null;
}

export const RELEASE: ReleaseInfo = generated;
