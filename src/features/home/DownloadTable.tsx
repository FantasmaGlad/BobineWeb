import type { Locale } from "../../routing/routes";
import { type PlatformLink, platformRows } from "./platforms";
import { RELEASE } from "./release";

const COLUMNS = {
  fr: { platform: "Plateforme", x64: "Intel ou AMD, 64 bits", arm: "ARM" },
  en: { platform: "Platform", x64: "Intel or AMD, 64-bit", arm: "ARM" },
};

function Cell({ link, column, locale }: { link?: PlatformLink; column: string; locale: Locale }) {
  if (!link) return <td className="download-cell download-cell--none" />;
  return (
    <td className="download-cell" data-column={column}>
      <a href={link.href}>{link.label[locale]}</a>
    </td>
  );
}

export function DownloadTable({ locale }: { locale: Locale }) {
  const columns = COLUMNS[locale];
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{columns.platform}</th>
            <th>{columns.x64}</th>
            <th>{columns.arm}</th>
          </tr>
        </thead>
        <tbody>
          {platformRows(RELEASE).map((row) => (
            <tr key={row.id}>
              <td>
                <span className="platform-cell">
                  <img
                    src={row.icon}
                    alt=""
                    width={20}
                    height={20}
                    className={row.mono ? "platform-icon--mono" : undefined}
                  />
                  <span>{row.label}</span>
                </span>
              </td>
              <Cell link={row.x64} column={columns.x64} locale={locale} />
              <Cell link={row.arm} column={columns.arm} locale={locale} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
