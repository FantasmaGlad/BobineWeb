import { NavLink } from "../routing/NavLink";
import type { FooterItem } from "./footerColumns";
import { GiteaMark } from "./GiteaMark";
import { GitHubMark } from "./GitHubMark";

const FORGE_MARKS = { github: GitHubMark, gitea: GiteaMark };

interface FooterLinksProps {
  items: readonly FooterItem[];
  onNavigate: (href: string) => void;
}

export function FooterLinks({ items, onNavigate }: FooterLinksProps) {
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
