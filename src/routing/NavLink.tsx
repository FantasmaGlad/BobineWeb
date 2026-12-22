import type { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  onNavigate: (href: string) => void;
  className?: string;
  current?: boolean;
  children: ReactNode;
}

export function NavLink({ href, onNavigate, className, current, children }: NavLinkProps) {
  return (
    <a
      href={href}
      className={className}
      aria-current={current ? "page" : undefined}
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
