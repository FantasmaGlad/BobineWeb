export type Locale = "fr" | "en";
export type PageId = "home" | "commands" | "api" | "legal" | "privacy";

export const SITE_URL = "https://bobine.fit";

export const PATHS: Record<PageId, Record<Locale, string>> = {
  home: { fr: "/fr", en: "/en" },
  commands: { fr: "/fr/commandes", en: "/en/commands" },
  api: { fr: "/fr/api", en: "/en/api" },
  legal: { fr: "/fr/mentions-legales", en: "/en/legal-notice" },
  privacy: { fr: "/fr/confidentialite", en: "/en/privacy" },
};

export interface MatchedRoute {
  locale: Locale;
  page: PageId;
}

export function routePath(locale: Locale, page: PageId): string {
  return PATHS[page][locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "fr" ? "en" : "fr";
}

export function matchRoute(pathname: string): MatchedRoute | null {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return { locale: "fr", page: "home" };
  if (clean === "/en/commandes") return { locale: "en", page: "commands" };
  for (const page of Object.keys(PATHS) as PageId[]) {
    if (PATHS[page].fr === clean) return { locale: "fr", page };
    if (PATHS[page].en === clean) return { locale: "en", page };
  }
  return null;
}

export const ALL_PAGES: readonly MatchedRoute[] = (
  ["home", "commands", "api", "legal", "privacy"] as const
).flatMap((page) => [
  { locale: "fr" as const, page },
  { locale: "en" as const, page },
]);
