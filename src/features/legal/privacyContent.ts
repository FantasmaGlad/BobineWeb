import type { Locale } from "../../routing/routes";
import type { LegalCopy } from "./LegalDocument";

export const PRIVACY_COPY: Record<Locale, LegalCopy> = {
  fr: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : 22 décembre 2026",
    sections: [
      {
        heading: "1. Responsable du traitement",
        body: "Le responsable du traitement est Clément Barillot (FantasmaGlad), éditeur de bobine.fit. Contact : clement.barillot@bobine.fit. Le site ne comporte ni compte utilisateur, ni formulaire, ni paiement.",
      },
      {
        heading: "2. Cookies, stockage local et mesure d'audience",
        body: "bobine.fit ne dépose aucun cookie, n'utilise aucun stockage local (localStorage ou sessionStorage) et n'embarque aucun script de mesure d'audience, de publicité ou de suivi tiers. Le thème suit uniquement la préférence système du navigateur (prefers-color-scheme). La page d'accueil lit le système et le processeur annoncés par le navigateur pour suggérer un téléchargement ; ce calcul reste dans le navigateur, sans envoi ni enregistrement. Le compteur public de téléchargements repose uniquement sur des compteurs agrégés de GitHub et Cloudflare, sans télémétrie ni identifiant.",
      },
      {
        heading: "3. Prestataires techniques et transferts hors UE",
        body: "Les connexions sont chiffrées en HTTPS/TLS. L'hébergement et la diffusion s'appuient sur Cloudflare, Inc. et GitHub, Inc. (États-Unis), qui traitent des journaux techniques de connexion (adresse IP, requête HTTP) selon leurs propres engagements. Aucune donnée n'est vendue ni cédée.",
      },
      {
        heading: "4. Contact par courriel et droits RGPD",
        body: "Les courriels envoyés à clement.barillot@bobine.fit servent uniquement à répondre à votre demande (article 6.1.f du RGPD). Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition, et pouvez saisir la CNIL (cnil.fr).",
      },
    ],
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated: 22 December 2026",
    sections: [
      {
        heading: "1. Data controller",
        body: "The data controller for bobine.fit is Clément Barillot (FantasmaGlad). Contact: clement.barillot@bobine.fit. The site has no user accounts, forms or payments.",
      },
      {
        heading: "2. Cookies, local storage and analytics",
        body: "bobine.fit sets no cookies, writes nothing to browser localStorage or sessionStorage, and loads no analytics, advertising or third-party tracking script. Color mode follows the browser system setting (prefers-color-scheme) only. The home page reads the system and processor announced by the browser to suggest a download; this stays in the browser, and nothing is sent or stored. The public download counter uses aggregated GitHub and Cloudflare request counts only, with no telemetry or identifiers.",
      },
      {
        heading: "3. Infrastructure providers and transfers",
        body: "Connections use HTTPS/TLS. Hosting and delivery rely on Cloudflare, Inc. and GitHub, Inc. (United States), which process technical connection logs (IP address, HTTP request) under their own privacy policies. No data is sold or shared commercially.",
      },
      {
        heading: "4. Email contact and GDPR rights",
        body: "Emails sent to clement.barillot@bobine.fit are used solely to answer your request (GDPR Article 6(1)(f)). Under the GDPR and the French Data Protection Act, you have rights of access, rectification, erasure, restriction, portability and objection, and may file a complaint with the CNIL (cnil.fr).",
      },
    ],
  },
};
