import { renderToString } from "react-dom/server";
import { headTags } from "../routing/meta";
import { ALL_PAGES, routePath, SITE_URL } from "../routing/routes";
import { App } from "./App";

export { ALL_PAGES, headTags, routePath, SITE_URL };

export function renderPath(path: string): string {
  return renderToString(<App initialPath={path} />);
}
