import { platformRows } from "../features/home/platforms";
import { MIRROR_URL, RELEASE, REPOSITORY_URL } from "../features/home/release";
import { type Locale, type MatchedRoute, type PageId, routePath, SITE_URL } from "./routes";

export const TITLES: Record<PageId, Record<Locale, string>> = {
  home: {
    fr: "Bobine : régie vidéo et radio pour salles de sport",
    en: "Bobine: video playout and club radio for gyms",
  },
  commands: { fr: "Commande bobine - Bobine", en: "The bobine command - Bobine" },
  api: { fr: "API HTTP - Bobine", en: "HTTP API - Bobine" },
  legal: { fr: "Mentions légales - Bobine", en: "Legal notice - Bobine" },
  privacy: { fr: "Politique de confidentialité - Bobine", en: "Privacy policy - Bobine" },
};

const DESCRIPTIONS: Record<PageId, Record<Locale, string>> = {
  home: {
    fr: "Logiciel gratuit de régie vidéo hors ligne, borne adhérents, pupitre coach et radio pour salles de sport.",
    en: "Free offline-first video playout, member kiosk, coach console and club radio for gyms.",
  },
  commands: {
    fr: "Référence de la commande bobine : sous-commandes, arguments et codes de sortie.",
    en: "Reference of the bobine command: subcommands, arguments and exit codes.",
  },
  api: {
    fr: "Référence de l'API HTTP locale de Bobine : routes, paramètres et codes d'erreur.",
    en: "Reference of Bobine's local HTTP API: routes, parameters and error codes.",
  },
  legal: {
    fr: "Mentions légales de bobine.fit : éditeur, hébergement et propriété intellectuelle.",
    en: "Legal notice for bobine.fit: publisher, hosting and intellectual property.",
  },
  privacy: {
    fr: "Politique de confidentialité de bobine.fit : zéro cookie, zéro traceur, droits RGPD.",
    en: "Privacy policy for bobine.fit: zero cookies, zero trackers, GDPR rights.",
  },
};

const OG_LOCALE: Record<Locale, string> = { fr: "fr_FR", en: "en_US" };
const SITE_NAME = "Bobine";

function softwareApplication(route: MatchedRoute, url: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    description: DESCRIPTIONS.home[route.locale],
    url,
    applicationCategory: "MultimediaApplication",
    operatingSystem: platformRows(RELEASE)
      .map((row) => row.label)
      .join(", "),
    softwareVersion: RELEASE.version,
    datePublished: RELEASE.published,
    isAccessibleForFree: true,
    downloadUrl: `${REPOSITORY_URL}/releases/tag/${RELEASE.tag}`,
    sameAs: [REPOSITORY_URL, MIRROR_URL],
  };
}

function breadcrumbs(route: MatchedRoute, url: string): Record<string, unknown> {
  const item = (position: number, name: string, href: string) => ({
    "@type": "ListItem",
    position,
    name,
    item: href,
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      item(1, SITE_NAME, `${SITE_URL}${routePath(route.locale, "home")}`),
      item(2, TITLES[route.page][route.locale].replace(/ - Bobine$/, ""), url),
    ],
  };
}

function structuredData(route: MatchedRoute, url: string): string {
  const data = route.page === "home" ? softwareApplication(route, url) : breadcrumbs(route, url);
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

export function headTags(route: MatchedRoute | null): string {
  if (!route) {
    return '<title>404 - Bobine</title>\n  <meta name="robots" content="noindex">';
  }
  const title = TITLES[route.page][route.locale];
  const description = DESCRIPTIONS[route.page][route.locale];
  const canonical = `${SITE_URL}${routePath(route.locale, route.page)}`;
  const frUrl = `${SITE_URL}${routePath("fr", route.page)}`;
  const enUrl = `${SITE_URL}${routePath("en", route.page)}`;
  const other: Locale = route.locale === "fr" ? "en" : "fr";
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${canonical}">`,
    `<link rel="alternate" hreflang="fr" href="${frUrl}">`,
    `<link rel="alternate" hreflang="en" href="${enUrl}">`,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="${OG_LOCALE[route.locale]}">`,
    `<meta property="og:locale:alternate" content="${OG_LOCALE[other]}">`,
    `<meta property="og:image" content="${SITE_URL}/logo_bobine_entier.png">`,
    `<meta property="og:image:width" content="1280">`,
    `<meta property="og:image:height" content="470">`,
    `<meta property="og:image:alt" content="Bobine">`,
    structuredData(route, canonical),
  ].join("\n  ");
}
