import { renderToString } from "react-dom/server";
import { buildLlms } from "../features/llms/llms";
import { headTags } from "../routing/meta";
import { ALL_PAGES, routePath, SITE_URL } from "../routing/routes";
import { App } from "./App";

export { ALL_PAGES, buildLlms, headTags, routePath, SITE_URL };

export function renderPath(path: string): string {
  return renderToString(<App initialPath={path} />);
}
