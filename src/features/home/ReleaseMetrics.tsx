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
              ? "Net downloads from 6.0.0 stable (GitHub Releases and signed APT, DNF, pacman repositories), counted daily"
              : "Téléchargements nets depuis la 6.0.0 stable (releases GitHub et dépôts signés APT, DNF, pacman), comptés chaque jour"
          }
        />
      ) : null}
    </div>
  );
}
