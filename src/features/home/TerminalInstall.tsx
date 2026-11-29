import type { Locale } from "../../routing/routes";
import { PACKAGES_URL, SIGNING_KEY_FINGERPRINT } from "./release";

export function TerminalInstall({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  return (
    <>
      <h2>{isEn ? "Install from a terminal" : "Installer depuis un terminal"}</h2>
      <p className="muted">{isEn ? "Windows (PowerShell):" : "Windows (PowerShell) :"}</p>
      <pre>
        <code>irm https://bobine.fit/install.ps1 | iex</code>
      </pre>
      <p className="muted">{isEn ? "macOS (Homebrew):" : "macOS (Homebrew) :"}</p>
      <pre>
        <code>brew install --cask fantasmaglad/bobine/bobine</code>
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
