import { NavLink } from "../routing/NavLink";
import type { Locale } from "../routing/routes";
import { type FooterItem, footerColumns, legalItems } from "./footerColumns";
import { GiteaMark } from "./GiteaMark";
import { GitHubMark } from "./GitHubMark";
import "./footer.css";

interface FooterProps {
  locale: Locale;
  onNavigate: (href: string) => void;
}

const FORGE_MARKS = { github: GitHubMark, gitea: GiteaMark };

const TEXT = {
  fr: {
    label: "Plan du site",
    rights:
      "Bobine est un logiciel libre, fourni sans garantie. Son code source est sous licence MIT. Le nom et les logos ne sont pas concédés.",
  },
  en: {
    label: "Site map",
    rights:
      "Bobine is free software, provided without warranty. Its source code is under the MIT license. The name and logos are not licensed.",
  },
};

function FooterLinks({
  items,
  onNavigate,
}: {
  items: readonly FooterItem[];
  onNavigate: FooterProps["onNavigate"];
}) {
  return (
    <ul>
      {items.map((item) => {
        const Mark = item.forge && FORGE_MARKS[item.forge];
        return (
          <li key={item.href}>
            {item.internal ? (
              <NavLink href={item.href} onNavigate={onNavigate}>
                {item.label}
              </NavLink>
            ) : (
              <a href={item.href}>
                {Mark ? <Mark size={16} /> : null}
                {item.label}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Footer({ locale, onNavigate }: FooterProps) {
  const text = TEXT[locale];
  return (
    <footer className="site-footer">
      <nav className="wrap site-footer__grid" aria-label={text.label}>
        <div className="site-footer__about">
          <p className="site-footer__brand">Bobine</p>
          <p className="muted">{text.rights}</p>
          <FooterLinks items={legalItems(locale)} onNavigate={onNavigate} />
        </div>
        {footerColumns(locale).map((column) => (
          <div key={column.heading}>
            <h2>{column.heading}</h2>
            <FooterLinks items={column.items} onNavigate={onNavigate} />
          </div>
        ))}
      </nav>
    </footer>
  );
}
