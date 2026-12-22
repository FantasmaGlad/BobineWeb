import { MIRROR_URL, REPOSITORY_URL } from "../features/home/release";
import { NavLink } from "../routing/NavLink";
import { type Locale, otherLocale, type PageId, routePath } from "../routing/routes";
import { GiteaMark } from "./GiteaMark";
import { GitHubMark } from "./GitHubMark";
import "./header.css";

interface HeaderProps {
  locale: Locale;
  page: PageId;
  onNavigate: (href: string) => void;
}

const LANGUAGE_NAMES: Record<Locale, string> = { fr: "Français", en: "English" };

export function Header({ locale, page, onNavigate }: HeaderProps) {
  const next = otherLocale(locale);
  const isEn = locale === "en";
  return (
    <header className="site-header">
      <div className="wrap site-header__bar">
        <NavLink
          href={routePath(locale, "home")}
          onNavigate={onNavigate}
          className="site-header__brand"
        >
          <img src="/logo_bobine_b.webp" alt="" width={36} height={45} />
          <span>Bobine</span>
        </NavLink>
        <nav className="site-header__pages" aria-label={isEn ? "Pages" : "Rubriques"}>
          <NavLink
            href={routePath(locale, "commands")}
            onNavigate={onNavigate}
            current={page === "commands"}
          >
            {isEn ? "Commands" : "Commandes"}
          </NavLink>
          <NavLink href={routePath(locale, "api")} onNavigate={onNavigate} current={page === "api"}>
            API
          </NavLink>
        </nav>
        <nav
          className="site-header__tools"
          aria-label={isEn ? "Source code and language" : "Code source et langue"}
        >
          <a href={REPOSITORY_URL}>
            <GitHubMark />
            <span className="site-header__forge">GitHub</span>
          </a>
          <a href={MIRROR_URL}>
            <GiteaMark />
            <span className="site-header__forge">Gitea</span>
          </a>
          <NavLink
            href={routePath(next, page)}
            onNavigate={onNavigate}
            className="site-header__language"
            language={next}
          >
            {next.toUpperCase()}
            <span className="visually-hidden">{LANGUAGE_NAMES[next]}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
