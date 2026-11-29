import { MIRROR_URL, REPOSITORY_URL } from "../features/home/release";
import { NavLink } from "../routing/NavLink";
import { type Locale, otherLocale, type PageId, routePath } from "../routing/routes";
import { GitHubMark } from "./GitHubMark";
import { GitLabMark } from "./GitLabMark";
import "./header.css";

interface HeaderProps {
  locale: Locale;
  page: PageId;
  onNavigate: (href: string) => void;
}

export function Header({ locale, page, onNavigate }: HeaderProps) {
  const next = otherLocale(locale);
  return (
    <header className="site-header">
      <div className="wrap site-header__bar">
        <NavLink
          href={routePath(locale, "home")}
          onNavigate={onNavigate}
          className="site-header__brand"
        >
          <img src="/logo_bobine_b.webp" alt="" width={28} height={35} />
          <span>Bobine</span>
        </NavLink>
        <nav className="site-header__nav" aria-label="Navigation">
          <NavLink
            href={routePath(locale, "commands")}
            onNavigate={onNavigate}
            current={page === "commands"}
          >
            {locale === "fr" ? "Commandes" : "Commands"}
          </NavLink>
          <NavLink href={routePath(locale, "api")} onNavigate={onNavigate} current={page === "api"}>
            API
          </NavLink>
          <NavLink href={routePath(next, page)} onNavigate={onNavigate}>
            {next.toUpperCase()}
          </NavLink>
          <a className="site-header__icon" href={REPOSITORY_URL} aria-label="GitHub">
            <GitHubMark />
          </a>
          <a className="site-header__icon" href={MIRROR_URL} aria-label="GitLab">
            <GitLabMark />
          </a>
        </nav>
      </div>
    </header>
  );
}
