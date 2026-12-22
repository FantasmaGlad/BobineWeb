import type { Locale } from "../routing/routes";
import { FooterLinks } from "./FooterLinks";
import { footerColumns } from "./footerColumns";
import "./footer.css";

interface FooterProps {
  locale: Locale;
  onNavigate: (href: string) => void;
}

export function Footer({ locale, onNavigate }: FooterProps) {
  return (
    <footer className="site-footer" id="site-map">
      <nav
        className="wrap site-footer__grid"
        aria-label={locale === "fr" ? "Plan du site" : "Site map"}
      >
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
