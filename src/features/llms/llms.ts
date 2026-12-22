import { type Locale, type PageId, routePath, SITE_URL } from "../../routing/routes";
import { LEAD } from "../home/lead";
import { type PlatformLink, type PlatformRow, platformRows } from "../home/platforms";
import {
  DOCS_URL,
  HOMEBREW_INSTALL,
  MIRROR_URL,
  PACKAGES_URL,
  RELEASE,
  REPOSITORY_URL,
  SECURITY_URL,
  SIGNING_KEY_FINGERPRINT,
  WINDOWS_INSTALL,
} from "../home/release";
import { anchor } from "../reference/anchor";
import { API } from "../reference/api/schema";
import { CLI, type CliArgument, type CliCommand, usage } from "../reference/cli/schema";

type Text = Record<Locale, string>;

const TEXT = {
  about: {
    en: "Bobine is free software: its source is under the MIT license, and releases up to 7.1.0 are under the GNU Affero General Public License v3.0. It runs on a machine of the local network and plays without an Internet connection: Internet access is needed only to download and update it. It is driven from a web browser on the local network (port 1903 by default), with the `bobine` command, or through its local HTTP API.",
    fr: "Bobine est un logiciel libre : son code source est sous licence MIT, et les versions jusqu'à 7.1.0 sont sous licence GNU Affero General Public License v3.0. Il tourne sur une machine du réseau local et joue sans connexion à Internet : Internet ne sert qu'à le télécharger et à le mettre à jour. Il se pilote depuis un navigateur du réseau local (port 1903 par défaut), avec la commande `bobine` ou par son API HTTP locale.",
  },
  components: {
    en: "Components: a Python backend (FastAPI, SQLite, FFmpeg), a Next.js web interface, native components in Rust and an Android application in Kotlin.",
    fr: "Composants : un serveur Python (FastAPI, SQLite, FFmpeg), une interface web Next.js, des composants natifs en Rust et une application Android en Kotlin.",
  },
  otherLanguage: {
    en: `French version: ${SITE_URL}/fr/llms.txt`,
    fr: `Version anglaise : ${SITE_URL}/llms.txt`,
  },
  release: { en: "Stable release", fr: "Version Stable" },
  published: { en: "published", fr: "publiée le" },
  notes: { en: "release notes", fr: "notes de version" },
  channels: { en: "Other channels", fr: "Autres canaux" },
  downloads: { en: "Downloads", fr: "Téléchargements" },
  terminal: { en: "Install from a terminal", fr: "Installer depuis un terminal" },
  linux: {
    en: `Linux (APT, DNF, pacman): [signed repositories](${PACKAGES_URL}), key fingerprint \`${SIGNING_KEY_FINGERPRINT}\`, [instructions](${PACKAGES_URL}/llms.txt)`,
    fr: `Linux (APT, DNF, pacman) : [dépôts signés](${PACKAGES_URL}), empreinte de la clé \`${SIGNING_KEY_FINGERPRINT}\`, [instructions](${PACKAGES_URL}/llms.txt)`,
  },
  cli: { en: "The bobine command", fr: "La commande bobine" },
  cliNote: {
    en: "Help strings as printed by `bobine --help`. Add `--json` for structured output.",
    fr: "Textes d'aide tels qu'affichés par `bobine --help`. Ajouter `--json` pour une sortie structurée.",
  },
  options: { en: "Common options", fr: "Options communes" },
  exitCodes: { en: "Exit codes", fr: "Codes de sortie" },
  api: { en: "Local HTTP API", fr: "API HTTP locale" },
  apiNote: {
    en: 'Default port 1903, local network only. Every error returns `{"detail": {"code": ..., "message": ...}}`.',
    fr: 'Port 1903 par défaut, réseau local seulement. Toute erreur renvoie `{"detail": {"code": ..., "message": ...}}`.',
  },
  errorCodes: { en: "Error codes", fr: "Codes d'erreur" },
  reference: { en: "Reference", fr: "Référence" },
  sites: { en: "Related sites", fr: "Sites liés" },
  project: { en: "Project", fr: "Projet" },
} satisfies Record<string, Text>;

const SITES: readonly { url: string; label: Text }[] = [
  { url: DOCS_URL, label: { en: "Project documentation", fr: "Documentation du projet" } },
  { url: PACKAGES_URL, label: { en: "Linux package repositories", fr: "Dépôts de paquets Linux" } },
  {
    url: SECURITY_URL,
    label: { en: "Vulnerability disclosure", fr: "Signalement des vulnérabilités" },
  },
];

const ARCH: Record<"x64" | "arm" | "both", string> = {
  x64: "x86-64",
  arm: "ARM64",
  both: "x86-64, ARM64",
};

function pageUrl(locale: Locale, page: PageId, hash?: string): string {
  return `${SITE_URL}${routePath(locale, page)}${hash ? `#${hash}` : ""}`;
}

function downloadLines(row: PlatformRow, locale: Locale): string[] {
  const line = (arch: string, link: PlatformLink) =>
    `- [${row.label}, ${arch}, ${link.label[locale]}](${link.href})`;
  if (row.x64 && row.arm && row.x64.href === row.arm.href) return [line(ARCH.both, row.arm)];
  return [
    ...(row.x64 ? [line(ARCH.x64, row.x64)] : []),
    ...(row.arm ? [line(ARCH.arm, row.arm)] : []),
  ];
}

function releaseSection(locale: Locale): string[] {
  const releases = `${REPOSITORY_URL}/releases`;
  return [
    `## ${TEXT.release[locale]} ${RELEASE.version}`,
    "",
    `- ${RELEASE.version}, ${TEXT.published[locale]} ${RELEASE.published}, ${TEXT.notes[locale]}: ${releases}/tag/${RELEASE.tag}`,
    `- ${TEXT.channels[locale]}: [Beta](${releases}/tag/beta), [Canary](${releases}/tag/canary)`,
    "",
    `## ${TEXT.downloads[locale]}`,
    "",
    ...platformRows(RELEASE).flatMap((row) => downloadLines(row, locale)),
    "",
    `## ${TEXT.terminal[locale]}`,
    "",
    `- Windows (PowerShell): \`${WINDOWS_INSTALL}\``,
    `- macOS (Homebrew): \`${HOMEBREW_INSTALL}\``,
    `- ${TEXT.linux[locale]}`,
  ];
}

function argumentLine(arg: CliArgument): string {
  const choices = arg.choices ? ` (${arg.choices.join(", ")})` : "";
  return `- \`${arg.name}\`: ${arg.help}${choices}`;
}

function usageLine(words: string[], entry: { help: string; arguments: CliArgument[] }): string {
  return `- \`${usage(words, entry.arguments)}\`${entry.help ? `: ${entry.help}` : ""}`;
}

function sentence(text: string): string {
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}${/[.!?]$/.test(text) ? "" : "."}`;
}

function commandLines(command: CliCommand, locale: Locale): string[] {
  const grouped = command.actions.length > 0;
  const entries = grouped
    ? command.actions.map((action) => usageLine([command.name, action.name], action))
    : [usageLine([command.name], command)];
  return [
    "",
    `### bobine ${command.name}`,
    "",
    ...(grouped && command.help ? [sentence(command.help), ""] : []),
    `${TEXT.reference[locale]}: ${pageUrl(locale, "commands", anchor("cmd", command.name))}`,
    "",
    ...entries,
  ];
}

function cliSection(locale: Locale): string[] {
  return [
    `## ${TEXT.cli[locale]}`,
    "",
    TEXT.cliNote[locale],
    "",
    `${TEXT.reference[locale]}: ${pageUrl(locale, "commands")}`,
    "",
    `### ${TEXT.options[locale]}`,
    "",
    ...CLI.options.map(argumentLine),
    "",
    `### ${TEXT.exitCodes[locale]}`,
    "",
    ...CLI.exit_codes.map((exit) => `- \`${exit.code}\`: ${exit.meaning}`),
    ...CLI.commands.flatMap((command) => commandLines(command, locale)),
  ];
}

function apiSection(locale: Locale): string[] {
  return [
    `## ${TEXT.api[locale]}`,
    "",
    TEXT.apiNote[locale],
    "",
    `${TEXT.reference[locale]}: ${pageUrl(locale, "api")}`,
    "",
    `### ${TEXT.errorCodes[locale]}`,
    "",
    ...Object.entries(API.errors.codes).map(([status, code]) => `- \`${status}\`: \`${code}\``),
    ...API.groups.flatMap((group) => [
      "",
      `### /api/${group.name}`,
      "",
      `${TEXT.reference[locale]}: ${pageUrl(locale, "api", anchor("api", group.name))}`,
      "",
      ...group.routes.map(
        (route) =>
          `- \`${route.method} ${route.path}\`${route.summary ? `: ${route.summary}` : ""}`,
      ),
    ]),
  ];
}

function projectSection(locale: Locale): string[] {
  const isEn = locale === "en";
  return [
    `## ${TEXT.sites[locale]}`,
    "",
    ...SITES.map(
      (site) => `- [${site.label[locale]}](${site.url}), [llms.txt](${site.url}/llms.txt)`,
    ),
    "",
    `## ${TEXT.project[locale]}`,
    "",
    `- ${isEn ? "Source code" : "Code source"}: ${REPOSITORY_URL}`,
    `- ${isEn ? "Backup copy" : "Copie de secours"}: ${MIRROR_URL}`,
    `- ${isEn ? "Author" : "Auteur"}: Clément Barillot (FantasmaGlad), clement.barillot@bobine.fit`,
    `- ${isEn ? "Legal notice" : "Mentions légales"}: ${pageUrl(locale, "legal")}`,
    `- ${isEn ? "Privacy policy" : "Politique de confidentialité"}: ${pageUrl(locale, "privacy")}`,
  ];
}

export function buildLlms(locale: Locale): string {
  return `${[
    "# Bobine",
    "",
    `> ${LEAD[locale]}`,
    "",
    TEXT.about[locale],
    "",
    TEXT.components[locale],
    "",
    TEXT.otherLanguage[locale],
    "",
    ...releaseSection(locale),
    "",
    ...cliSection(locale),
    "",
    ...apiSection(locale),
    "",
    ...projectSection(locale),
  ].join("\n")}\n`;
}
