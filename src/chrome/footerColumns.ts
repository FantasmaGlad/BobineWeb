import {
  DOCS_URL,
  MIRROR_PROFILE_URL,
  PACKAGES_PAGE,
  REPOSITORY_URL,
  SECURITY_PAGE,
} from "../features/home/release";
import { type Locale, type PageId, routePath } from "../routing/routes";

const RELATED_REPOSITORIES = [
  "BobineWeb",
  "bobine-packages",
  "homebrew-bobine",
  "bobine-security",
  "bobine-collaboration",
] as const;

export interface FooterItem {
  label: string;
  href: string;
  internal?: boolean;
  forge?: "github" | "gitea";
}

export interface FooterColumn {
  heading: string;
  items: readonly FooterItem[];
}

function pageItem(locale: Locale, id: PageId, label: string): FooterItem {
  return { label, href: routePath(locale, id), internal: true };
}

export function legalItems(locale: Locale): readonly FooterItem[] {
  const isEn = locale === "en";
  return [
    pageItem(locale, "legal", isEn ? "Legal notice" : "Mentions légales"),
    pageItem(locale, "privacy", isEn ? "Privacy" : "Confidentialité"),
    { label: isEn ? "Site map" : "Plan du site", href: "#site-map" },
  ];
}

export function footerColumns(locale: Locale): readonly FooterColumn[] {
  const isEn = locale === "en";
  return [
    {
      heading: isEn ? "Reference" : "Référence",
      items: [
        pageItem(locale, "commands", isEn ? "Commands" : "Commandes"),
        pageItem(locale, "api", isEn ? "HTTP API" : "API HTTP"),
        { label: isEn ? "Release notes" : "Notes de version", href: `${REPOSITORY_URL}/releases` },
      ],
    },
    {
      heading: "Sites",
      items: [
        { label: "Documentation", href: DOCS_URL },
        { label: isEn ? "Linux packages" : "Paquets Linux", href: PACKAGES_PAGE[locale] },
        { label: isEn ? "Security" : "Sécurité", href: SECURITY_PAGE[locale] },
      ],
    },
    {
      heading: isEn ? "Repositories" : "Dépôts",
      items: [
        { label: "Bobine", href: REPOSITORY_URL, forge: "github" },
        ...RELATED_REPOSITORIES.map((name) => ({
          label: name,
          href: `https://github.com/FantasmaGlad/${name}`,
        })),
        {
          label: isEn ? "Backup copy" : "Copie de secours",
          href: MIRROR_PROFILE_URL,
          forge: "gitea",
        },
      ],
    },
  ];
}
