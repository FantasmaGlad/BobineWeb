import type { Locale } from "../../routing/routes";
import { DownloadTable } from "./DownloadTable";
import { ReleaseMetrics } from "./ReleaseMetrics";
import { REPOSITORY_URL } from "./release";
import { TerminalInstall } from "./TerminalInstall";
import "./home.css";

export function HomePage({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  return (
    <div className="wrap page">
      <h1>Bobine</h1>
      <p className="lead">
        {isEn
          ? "Offline-first video playout, member kiosk, coach console and club radio for gyms and studios. Free software under AGPL-3.0, no account, no telemetry."
          : "Régie vidéo hors ligne, borne adhérents, pupitre coach et radio pour salles de sport et studios. Logiciel libre sous AGPL-3.0, sans compte ni télémétrie."}
      </p>
      <ReleaseMetrics locale={locale} />
      <h2>{isEn ? "Download" : "Téléchargement"}</h2>
      <p className="muted">
        {isEn
          ? "Stable release below. All channels: "
          : "Version Stable ci-dessous. Tous les canaux : "}
        <a href={`${REPOSITORY_URL}/releases/latest`}>Stable</a>,{" "}
        <a href={`${REPOSITORY_URL}/releases/tag/beta`}>{isEn ? "Beta" : "Bêta"}</a>,{" "}
        <a href={`${REPOSITORY_URL}/releases/tag/canary`}>Canary</a>.
      </p>
      <DownloadTable locale={locale} />
      <TerminalInstall locale={locale} />
    </div>
  );
}
