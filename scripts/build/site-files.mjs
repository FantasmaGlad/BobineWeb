import { writeFile } from "node:fs/promises";
import { join } from "node:path";

function buildSitemap(siteUrl, paths) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = paths.map(
    (path) =>
      `  <url>\n    <loc>${siteUrl}${path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

function buildManifest() {
  return `${JSON.stringify(
    {
      name: "Bobine",
      short_name: "Bobine",
      description: "Offline-first video playout and club radio for gyms and studios.",
      start_url: "/",
      display: "standalone",
      background_color: "#0f141e",
      theme_color: "#0f141e",
      icons: [
        { src: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
        { src: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2,
  )}\n`;
}

export async function writeSiteFiles(distDir, siteUrl, paths) {
  await writeFile(join(distDir, "sitemap.xml"), buildSitemap(siteUrl, paths));
  await writeFile(
    join(distDir, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  );
  await writeFile(join(distDir, "manifest.webmanifest"), buildManifest());
  await writeFile(join(distDir, ".nojekyll"), "");
}
