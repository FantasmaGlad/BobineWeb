import { useEffect } from "react";
import { Footer } from "../chrome/Footer";
import { Header } from "../chrome/Header";
import { LegalStrip } from "../chrome/LegalStrip";
import { HomePage } from "../features/home/HomePage";
import { LegalDocument } from "../features/legal/LegalDocument";
import { LEGAL_COPY } from "../features/legal/legalContent";
import { PRIVACY_COPY } from "../features/legal/privacyContent";
import { ApiPage } from "../features/reference/api/ApiPage";
import { CommandsPage } from "../features/reference/cli/CommandsPage";
import { TITLES } from "../routing/meta";
import { NotFoundPage } from "../routing/NotFoundPage";
import {
  type Locale,
  localeOf,
  type MatchedRoute,
  matchRoute,
  type PageId,
} from "../routing/routes";
import { usePathname } from "../routing/usePathname";

function renderPage(
  matched: MatchedRoute | null,
  locale: Locale,
  onNavigate: (href: string) => void,
) {
  if (!matched) return <NotFoundPage locale={locale} onNavigate={onNavigate} />;
  if (matched.page === "home") return <HomePage locale={locale} />;
  if (matched.page === "commands") return <CommandsPage locale={locale} />;
  if (matched.page === "api") return <ApiPage locale={locale} />;
  if (matched.page === "legal") return <LegalDocument copy={LEGAL_COPY[locale]} />;
  return <LegalDocument copy={PRIVACY_COPY[locale]} />;
}

export function App({ initialPath }: { initialPath?: string }) {
  const { pathname, navigate } = usePathname(initialPath);
  const matched = matchRoute(pathname);
  const locale: Locale = matched?.locale ?? localeOf(pathname);
  const page: PageId = matched?.page ?? "home";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = matched ? TITLES[matched.page][locale] : "404 - Bobine";
  }, [locale, matched]);

  return (
    <>
      <div className="first-screen">
        <Header locale={locale} page={page} onNavigate={navigate} />
        <main>{renderPage(matched, locale, navigate)}</main>
        <LegalStrip locale={locale} onNavigate={navigate} />
      </div>
      <Footer locale={locale} onNavigate={navigate} />
    </>
  );
}
