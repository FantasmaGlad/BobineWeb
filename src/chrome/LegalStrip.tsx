import type { Locale } from "../routing/routes";
import { FooterLinks } from "./FooterLinks";
import { legalItems } from "./footerColumns";
import "./legal-strip.css";

const TEXT = {
  fr: {
    label: "Licence et mentions",
    rights:
      "Logiciel libre, fourni sans garantie. Code source sous licence MIT ; nom et logos non concédés.",
  },
  en: {
    label: "License and legal pages",
    rights:
      "Free software, provided without warranty. Source code under the MIT license; name and logos not licensed.",
  },
};

interface LegalStripProps {
  locale: Locale;
  onNavigate: (href: string) => void;
}

export function LegalStrip({ locale, onNavigate }: LegalStripProps) {
  const text = TEXT[locale];
  return (
    <section className="legal-strip" aria-label={text.label}>
      <div className="wrap legal-strip__row">
        <p>
          <strong>Bobine</strong> {text.rights}
        </p>
        <FooterLinks items={legalItems(locale)} onNavigate={onNavigate} />
      </div>
    </section>
  );
}
