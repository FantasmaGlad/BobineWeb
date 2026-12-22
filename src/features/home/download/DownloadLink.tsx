import type { Locale } from "../../../routing/routes";
import type { PlatformLink } from "../platforms";
import { RELEASE } from "../release";

interface DownloadLinkProps {
  name: string;
  link: PlatformLink;
  locale: Locale;
}

export function DownloadLink({ name, link, locale }: DownloadLinkProps) {
  return (
    <a className="download__main" href={link.href}>
      <span className="download__name">
        {locale === "fr" ? `Télécharger pour ${name}` : `Download for ${name}`}
      </span>
      <span className="download__hardware">
        {`${link.hardware[locale]}, version ${RELEASE.version}`}
      </span>
    </a>
  );
}
