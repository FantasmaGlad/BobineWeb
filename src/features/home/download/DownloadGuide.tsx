import type { Locale } from "../../../routing/routes";
import type { PlatformRow } from "../platforms";
import { PACKAGES_PAGE, RELEASE, REPOSITORY_URL } from "../release";
import type { DetectedSystem, Detection } from "./detectPlatform";

interface DownloadGuideProps {
  rows: readonly PlatformRow[];
  detection: Detection | null;
  locale: Locale;
}

const TEXT = {
  fr: {
    ios: "Aucune version pour iPhone et iPad",
    iosHelp:
      "Bobine s'installe sur un autre appareil du réseau local et se pilote depuis ce navigateur.",
    linux: "Suggestion : Linux",
    linuxHelp: "Paquet selon la distribution, ou dépôts signés APT, DNF et pacman : ",
    any: "Windows, macOS, Android et Linux",
    files: "Tous les fichiers",
  },
  en: {
    ios: "No version for iPhone and iPad",
    iosHelp:
      "Bobine is installed on another device of the local network and driven from this browser.",
    linux: "Suggested: Linux",
    linuxHelp: "Package for each distribution, or signed APT, DNF and pacman repositories: ",
    any: "Windows, macOS, Android and Linux",
    files: "All files",
  },
};

function LinuxGuide({ rows, detection, locale }: DownloadGuideProps) {
  return (
    <>
      <p className="download__caption">{TEXT[locale].linux}</p>
      <div className="download__links">
        {rows
          .filter((row) => row.repository)
          .map((row) => {
            const link = row[detection?.arch ?? row.preferred];
            return link ? (
              <a key={row.id} className="download__main download__main--family" href={link.href}>
                <span className="download__name">{row.name[locale]}</span>
                <span className="download__hardware">{link.hardware[locale]}</span>
              </a>
            ) : null;
          })}
      </div>
      <p className="download__repository">
        {TEXT[locale].linuxHelp}
        <a href={PACKAGES_PAGE[locale]}>packages.bobine.fit</a>
      </p>
    </>
  );
}

function AppleGuide({ locale }: DownloadGuideProps) {
  return (
    <>
      <p className="download__caption">{TEXT[locale].ios}</p>
      <p className="download__repository">{TEXT[locale].iosHelp}</p>
    </>
  );
}

function AnyGuide({ locale }: DownloadGuideProps) {
  return (
    <>
      <p className="download__caption">{TEXT[locale].any}</p>
      <div className="download__links">
        <a className="download__other" href={`${REPOSITORY_URL}/releases/tag/${RELEASE.tag}`}>
          {`${TEXT[locale].files}, version ${RELEASE.version}`}
        </a>
      </div>
    </>
  );
}

function guideFor(system?: DetectedSystem) {
  if (system === "linux") return LinuxGuide;
  return system === "ios" ? AppleGuide : AnyGuide;
}

export function DownloadGuide(props: DownloadGuideProps) {
  const Guide = guideFor(props.detection?.system);
  return (
    <div className="download__panel download__guide">
      <Guide {...props} />
    </div>
  );
}
