import { type Locale, type MatchedRoute, type PageId, routePath, SITE_URL } from "./routes";

export const TITLES: Record<PageId, Record<Locale, string>> = {
  home: { fr: "Bobine", en: "Bobine" },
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

export function headTags(route: MatchedRoute | null): string {
  if (!route) {
    return '<title>404 - Bobine</title>\n  <meta name="robots" content="noindex">';
  }
  const title = TITLES[route.page][route.locale];
  const description = DESCRIPTIONS[route.page][route.locale];
  const canonical = `${SITE_URL}${routePath(route.locale, route.page)}`;
  const frUrl = `${SITE_URL}${routePath("fr", route.page)}`;
  const enUrl = `${SITE_URL}${routePath("en", route.page)}`;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${canonical}">`,
    `<link rel="alternate" hreflang="fr" href="${frUrl}">`,
    `<link rel="alternate" hreflang="en" href="${enUrl}">`,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:type" content="website">`,
  ].join("\n  ");
}
