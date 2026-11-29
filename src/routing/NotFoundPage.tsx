import { NavLink } from "./NavLink";
import { type Locale, routePath } from "./routes";

export function NotFoundPage({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (href: string) => void;
}) {
  const isEn = locale === "en";
  return (
    <div className="wrap page">
      <h1>404</h1>
      <p className="lead">{isEn ? "Page not found." : "Page introuvable."}</p>
      <p>
        <NavLink href={routePath(locale, "home")} onNavigate={onNavigate}>
          {isEn ? "Back to home" : "Retour à l'accueil"}
        </NavLink>
      </p>
    </div>
  );
}
