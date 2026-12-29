import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { pages, site } from "./src/data/pages";

// Emit real entry files so static hosts and social crawlers can request any route.
function portfolioPages(): Plugin {
  return {
    name: "portfolio-pages",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const entry = bundle["index.html"];
        if (entry?.type !== "asset" || typeof entry.source !== "string")
          this.error("Missing Vite HTML entry");
        const template = entry.source;
        const escape = (text: string) =>
          text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
        const entries = Object.values(pages);
        for (const page of entries) {
          const title = escape(page.title);
          const description = escape(page.description);
          const html = template
            .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
            .replace(/(property="og:title" content=")[^"]*/, `$1${title}`)
            .replace(
              /((?:name="description"|property="og:description") content=")[^"]*/g,
              `$1${description}`,
            )
            .replaceAll(site + '/"', site + page.path + '"');
          if (page.path === "/") entry.source = html;
          else
            this.emitFile({
              type: "asset",
              fileName: page.path.slice(1) + "index.html",
              source: html,
            });
        }
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map((p) => `  <url><loc>${site}${p.path}</loc></url>`).join("\n")}\n</urlset>\n`,
        });
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioPages()],
});
