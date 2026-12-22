import type { ReactNode } from "react";
import type { Locale } from "./routes";

interface NavLinkProps {
  href: string;
  onNavigate: (href: string) => void;
  className?: string;
  current?: boolean;
  language?: Locale;
  children: ReactNode;
}

export function NavLink({
  href,
  onNavigate,
  className,
  current,
  language,
  children,
}: NavLinkProps) {
  return (
    <a
      href={href}
      className={className}
      aria-current={current ? "page" : undefined}
      lang={language}
      hrefLang={language}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onNavigate(href);
      }}
    >
      {children}
    </a>
  );
}
