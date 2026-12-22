import type { Locale } from "../../../routing/routes";
import type { Arch, PlatformRow } from "../platforms";
import { PACKAGES_PAGE } from "../release";
import { CommandLine } from "./CommandLine";
import { DownloadLink } from "./DownloadLink";
import type { DetectedArch } from "./detectPlatform";
import "./platform.css";

interface PlatformChoiceProps {
  row: PlatformRow;
  suggested: boolean;
  arch?: DetectedArch;
  locale: Locale;
}

const TEXT = {
  fr: {
    own: "Votre système",
    suggestion: "Suggestion : ",
    repository: (tool: string) => `Dépôt signé ${tool} : `,
  },
  en: {
    own: "Your system",
    suggestion: "Suggested: ",
    repository: (tool: string) => `Signed ${tool} repository: `,
  },
};

function orderedLinks(row: PlatformRow, arch?: DetectedArch) {
  const first: Arch = arch && row[arch] ? arch : row.preferred;
  const main = row[first];
  const other = row[first === "arm" ? "x64" : "arm"];
  return { main, other: other?.href === main?.href ? undefined : other };
}

function Terminal({ row, locale }: { row: PlatformRow; locale: Locale }) {
  if (row.terminal) return <CommandLine {...row.terminal} locale={locale} />;
  if (!row.repository) return null;
  return (
    <p className="download__repository">
      {TEXT[locale].repository(row.repository)}
      <a href={PACKAGES_PAGE[locale]}>packages.bobine.fit</a>
    </p>
  );
}

export function PlatformChoice({ row, suggested, arch, locale }: PlatformChoiceProps) {
  const id = `platform-${row.id}`;
  const { main, other } = orderedLinks(row, arch);
  return (
    <div className="platform">
      <input
        type="radio"
        name="platform"
        id={id}
        value={row.id}
        className="platform__input visually-hidden"
      />
      <label htmlFor={id} className="platform__tile">
        <img
          src={row.icon}
          alt=""
          width={24}
          height={24}
          className={row.mono ? "platform__icon--mono" : undefined}
        />
        <span>{row.name[locale]}</span>
        {suggested ? <span className="platform__own">{TEXT[locale].own}</span> : null}
      </label>
      <div className={`download__panel platform__panel${other ? " platform__panel--tall" : ""}`}>
        <p className="download__caption">
          {suggested ? TEXT[locale].suggestion : null}
          {row.label}
        </p>
        <div className="download__links">
          {main ? <DownloadLink name={row.name[locale]} link={main} locale={locale} /> : null}
          {other ? (
            <a className="download__other" href={other.href}>
              {locale === "fr" ? `Version ${other.hardware.fr}` : `${other.hardware.en} version`}
            </a>
          ) : null}
        </div>
        <Terminal row={row} locale={locale} />
      </div>
    </div>
  );
}
