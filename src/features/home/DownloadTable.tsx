import type { Locale } from "../../routing/routes";
import { platformRows } from "./platforms";
import { RELEASE } from "./release";

export function DownloadTable({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const rows = platformRows(RELEASE);
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{isEn ? "Platform" : "Plateforme"}</th>
            <th>{isEn ? "Download" : "Téléchargement"}</th>
            <th>{isEn ? "Requirements" : "Prérequis"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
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
              <td>
                <span className="links-inline">
                  {row.links.map((item) => (
                    <a key={item.href} href={item.href}>
                      {item.label}
                    </a>
                  ))}
                </span>
              </td>
              <td className="muted">{row.requirements[locale]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
