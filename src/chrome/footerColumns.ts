import { PACKAGES_URL, REPOSITORY_URL, SECURITY_URL } from "../features/home/release";
import { type Locale, type PageId, routePath } from "../routing/routes";

export interface FooterItem {
  label: string;
  href: string;
  internal?: boolean;
  github?: boolean;
}

export interface FooterColumn {
  heading: string;
  items: readonly FooterItem[];
}

export function footerColumns(locale: Locale): readonly FooterColumn[] {
  const isEn = locale === "en";
  const page = (id: PageId, label: string): FooterItem => ({
    label,
    href: routePath(locale, id),
    internal: true,
  });
  return [
    {
      heading: isEn ? "Reference" : "Référence",
      items: [
        page("commands", isEn ? "Commands" : "Commandes"),
        page("api", isEn ? "HTTP API" : "API HTTP"),
        { label: "Releases", href: `${REPOSITORY_URL}/releases` },
        {
          label: isEn ? "Linux packages" : "Paquets Linux",
          href: isEn ? PACKAGES_URL : `${PACKAGES_URL}/fr/`,
        },
      ],
    },
    {
      heading: isEn ? "Repositories" : "Dépôts",
      items: [
        { label: "Bobine", href: REPOSITORY_URL, github: true },
        { label: "bobine-packages", href: "https://github.com/FantasmaGlad/bobine-packages" },
        { label: "homebrew-bobine", href: "https://github.com/FantasmaGlad/homebrew-bobine" },
        { label: "BobineWeb", href: "https://github.com/FantasmaGlad/BobineWeb" },
      ],
    },
    {
      heading: isEn ? "Legal" : "Légal",
      items: [
        page("legal", isEn ? "Legal notice" : "Mentions légales"),
        page("privacy", isEn ? "Privacy" : "Confidentialité"),
        {
          label: isEn ? "Security" : "Sécurité",
          href: isEn ? SECURITY_URL : `${SECURITY_URL}/fr/`,
        },
      ],
    },
  ];
}
