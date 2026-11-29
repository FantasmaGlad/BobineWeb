import type { Locale } from "../../routing/routes";
import { formatWholeNumber } from "./formatCount";
import { MetricBadge } from "./MetricBadge";
import { RELEASE, REPOSITORY_URL } from "./release";
import { useDownloadCounts } from "./useDownloadCounts";

export function ReleaseMetrics({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const downloads = useDownloadCounts(RELEASE.downloads);
  return (
    <div className="release-metrics">
      <MetricBadge
        label="Version"
        value={`${RELEASE.version} (${RELEASE.published})`}
        href={`${REPOSITORY_URL}/releases/latest`}
        title={
          isEn
            ? "Latest stable release of Bobine and its publication date"
            : "Dernière version stable de Bobine et sa date de publication"
        }
      />
      {downloads !== null ? (
        <MetricBadge
          label={isEn ? "Downloads" : "Téléchargements"}
          value={formatWholeNumber(downloads, locale)}
          href="/api/downloads.json"
          title={
            isEn
              ? "Bobine installers, packages and APKs downloaded from GitHub Releases (removed releases included) and the signed APT, DNF and pacman repositories, counted daily; checksums and signatures excluded"
              : "Installeurs, paquets et APK de Bobine téléchargés depuis les releases GitHub (releases retirées comprises) et les dépôts signés APT, DNF et pacman, comptés chaque jour ; empreintes et signatures exclues"
          }
        />
      ) : null}
    </div>
  );
}
