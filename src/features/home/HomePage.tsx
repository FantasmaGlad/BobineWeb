import type { Locale } from "../../routing/routes";
import { DownloadSection } from "./download/DownloadSection";
import { HEADLINE, PITCH } from "./lead";
import { ReleaseMetrics } from "./ReleaseMetrics";
import { REPOSITORY_URL, VERIFICATION_URL } from "./release";
import "./home.css";

export function HomePage({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  return (
    <div className="wrap home">
      <div className="home__intro">
        <h1>{HEADLINE[locale]}</h1>
        <p className="lead">{PITCH[locale]}</p>
      </div>
      <DownloadSection locale={locale} />
      <div className="home__release">
        <ReleaseMetrics locale={locale} />
        <p className="home__links">
          <a href={VERIFICATION_URL[locale]}>
            {isEn ? "Verify a download" : "Vérifier un téléchargement"}
          </a>
          <span className="home__channels">
            {isEn ? "Other channels:" : "Autres canaux :"}
            <a href={`${REPOSITORY_URL}/releases/tag/beta`}>{isEn ? "Beta" : "Bêta"}</a>
            <a href={`${REPOSITORY_URL}/releases/tag/canary`}>Canary</a>
          </span>
        </p>
      </div>
    </div>
  );
}
