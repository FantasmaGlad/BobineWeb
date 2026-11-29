import { FieldRows } from "./FieldRows";
import type { ApiRoute } from "./schema";

interface RouteBlockProps {
  route: ApiRoute;
  labels: { path: string; query: string; body: string };
}

export function RouteBlock({ route, labels }: RouteBlockProps) {
  const bodyFields = route.body?.fields ?? [];
  const hasDetails =
    route.path_parameters.length > 0 || route.query.length > 0 || bodyFields.length > 0;
  return (
    <article className="ref-card">
      <h3>
        <code>{`${route.method} ${route.path}`}</code>
      </h3>
      {route.summary ? <p className="muted">{route.summary}</p> : null}
      {hasDetails ? (
        <dl className="ref-list">
          <FieldRows label={labels.path} fields={route.path_parameters} />
          <FieldRows label={labels.query} fields={route.query} />
          <FieldRows label={labels.body} fields={bodyFields} />
        </dl>
      ) : null}
    </article>
  );
}
