import { RELEASE } from "../features/home/release";
import { NavLink } from "../routing/NavLink";
import type { Locale } from "../routing/routes";
import { footerColumns } from "./footerColumns";
import { GitHubMark } from "./GitHubMark";
import "./footer.css";

export function Footer({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (href: string) => void;
}) {
  const isEn = locale === "en";
  const columns = footerColumns(locale);
  return (
    <footer className="site-footer">
      <nav className="wrap site-footer__grid" aria-label={isEn ? "Site map" : "Plan du site"}>
        <div>
          <div className="site-footer__brand">
            <img src="/logo_bobine_b.webp" alt="" width={24} height={30} />
            <span>Bobine</span>
          </div>
          <p className="muted">
            {isEn
              ? "Offline-first video playout and club radio under AGPL-3.0."
              : "Régie vidéo hors ligne et radio pour salles de sport, sous AGPL-3.0."}
          </p>
          <p className="muted">{`Bobine ${RELEASE.version}`}</p>
        </div>
        {columns.map((column) => (
          <div key={column.heading}>
            <h2>{column.heading}</h2>
            <ul>
              {column.items.map((item) => (
                <li key={item.href}>
                  {item.internal ? (
                    <NavLink href={item.href} onNavigate={onNavigate}>
                      {item.label}
                    </NavLink>
                  ) : (
                    <a href={item.href} className={item.github ? "site-footer__icon" : undefined}>
                      {item.github ? <GitHubMark size={16} /> : null}
                      <span>{item.github ? `\u00A0${item.label}` : item.label}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  );
}
