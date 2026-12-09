import type { Locale } from "../../routing/routes";
import {
  HOMEBREW_INSTALL,
  PACKAGES_URL,
  SIGNING_KEY_FINGERPRINT,
  VERIFICATION_URL,
  WINDOWS_INSTALL,
} from "./release";

export function TerminalInstall({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  return (
    <>
      <h2>{isEn ? "Install from a terminal" : "Installer depuis un terminal"}</h2>
      <p className="muted">{isEn ? "Windows (PowerShell):" : "Windows (PowerShell) :"}</p>
      <pre>
        <code>{WINDOWS_INSTALL}</code>
      </pre>
      <p className="muted">
        {isEn
          ? "The script checks the signed checksums of the release before it installs. Verifying a download yourself: "
          : "Le script vérifie les sommes de contrôle signées de la version avant d'installer. Vérifier soi-même un téléchargement : "}
        <a href={VERIFICATION_URL[locale]}>SECURITY.md</a>.
      </p>
      <p className="muted">{isEn ? "macOS (Homebrew):" : "macOS (Homebrew) :"}</p>
      <pre>
        <code>{HOMEBREW_INSTALL}</code>
      </pre>
      <p className="muted">
        {isEn
          ? "Linux signed repositories (APT, DNF, pacman): "
          : "Dépôts Linux signés (APT, DNF, pacman) : "}
        <a href={isEn ? PACKAGES_URL : `${PACKAGES_URL}/fr/`}>packages.bobine.fit</a>
        {` (${SIGNING_KEY_FINGERPRINT}).`}
      </p>
    </>
  );
}
