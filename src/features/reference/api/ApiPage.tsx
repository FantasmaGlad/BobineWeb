import type { Locale } from "../../../routing/routes";
import { anchor } from "../anchor";
import { RouteBlock } from "./RouteBlock";
import { API } from "./schema";
import "../reference.css";

export function ApiPage({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const labels = isEn
    ? { path: "Path", query: "Query", body: "Body" }
    : { path: "Chemin", query: "Requête", body: "Corps" };
  return (
    <div className="wrap page">
      <h1>{isEn ? "HTTP API" : "API HTTP"}</h1>
      <p className="lead">
        {isEn
          ? 'Local HTTP API routes (default port 1903, local network only). Errors return { "detail": { "code", "message" } }.'
          : 'Routes de l’API HTTP locale (port 1903 par défaut, réseau local seul). Toute erreur renvoie { "detail": { "code", "message" } }.'}
      </p>
      <h2>{isEn ? "Error codes" : "Codes d'erreur"}</h2>
      <dl className="ref-list">
        {Object.entries(API.errors.codes).map(([status, code]) => (
          <div key={status}>
            <dt>
              <code>{status}</code>
            </dt>
            <dd>
              <code>{code}</code>
            </dd>
          </div>
        ))}
      </dl>
      <h2>{isEn ? "Domains" : "Domaines"}</h2>
      <nav className="ref-index" aria-label={isEn ? "API domains" : "Domaines de l'API"}>
        {API.groups.map((group) => (
          <a key={group.name} href={`#${anchor("api", group.name)}`}>
            {group.name}
          </a>
        ))}
      </nav>
      {API.groups.map((group) => (
        <section key={group.name} id={anchor("api", group.name)}>
          <h2>
            <code>{`/api/${group.name}`}</code>
          </h2>
          {group.routes.map((route) => (
            <RouteBlock key={`${route.method}-${route.path}`} route={route} labels={labels} />
          ))}
        </section>
      ))}
    </div>
  );
}
