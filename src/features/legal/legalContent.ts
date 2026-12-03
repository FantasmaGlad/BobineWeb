import type { Locale } from "../../routing/routes";
import type { LegalCopy } from "./LegalDocument";

export const LEGAL_COPY: Record<Locale, LegalCopy> = {
  fr: {
    title: "Mentions légales",
    updated: "Dernière mise à jour : 29 novembre 2026",
    sections: [
      {
        heading: "1. Éditeur et direction de publication",
        body: "Le site bobine.fit est édité par Clément Barillot (FantasmaGlad), directeur de la publication (LCEN). Contact : clement.barillot@bobine.fit. Dépôt du logiciel : github.com/FantasmaGlad/Bobine.",
      },
      {
        heading: "2. Hébergement et infrastructure",
        body: "Le site bobine.fit est hébergé par Vercel Inc. (340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis). Le trafic transite par Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, États-Unis). Les dépôts packages.bobine.fit et le site security.bobine.fit sont hébergés par GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis).",
      },
      {
        heading: "3. Licence et propriété intellectuelle",
        body: "Le logiciel Bobine est gratuit, sans vente ni abonnement ; sa licence figure dans son dépôt (github.com/FantasmaGlad/Bobine). Le code source de bobine.fit est publié en consultation seule (tous droits réservés). Les marques et logos tiers cités (Debian, Ubuntu, Fedora, Arch Linux, Linux, Windows, macOS, Android, Android TV, GitHub, GitLab) appartiennent à leurs titulaires respectifs.",
      },
      {
        heading: "4. Absence de garantie",
        body: "Le logiciel et sa documentation sont fournis en l'état, sans garantie expresse ou implicite, conformément à sa licence.",
      },
    ],
  },
  en: {
    title: "Legal notice",
    updated: "Last updated: 29 November 2026",
    sections: [
      {
        heading: "1. Publisher",
        body: "bobine.fit is published by Clément Barillot (FantasmaGlad), publication director under French law (LCEN). Contact: clement.barillot@bobine.fit. Software repository: github.com/FantasmaGlad/Bobine.",
      },
      {
        heading: "2. Hosting and infrastructure",
        body: "bobine.fit is hosted by Vercel Inc. (340 S Lemon Ave #4133, Walnut, CA 91789, USA). Traffic passes through Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA). packages.bobine.fit and security.bobine.fit are hosted on GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA).",
      },
      {
        heading: "3. License and intellectual property",
        body: "The Bobine software is free of charge, with no sales or subscriptions; its license is in its repository (github.com/FantasmaGlad/Bobine). The bobine.fit website source is published view-only (all rights reserved). Third-party names and marks (Debian, Ubuntu, Fedora, Arch Linux, Linux, Windows, macOS, Android, Android TV, GitHub, GitLab) belong to their respective owners.",
      },
      {
        heading: "4. No warranty",
        body: "The software and documentation are provided as is, without warranty of any kind, under its license.",
      },
    ],
  },
};
