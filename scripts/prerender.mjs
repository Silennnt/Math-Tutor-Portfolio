// Po "vite build": zapisuje każdą podstronę jako gotowy HTML z własnym tytułem, opisem i danymi
// strukturalnymi, a do tego 404.html i sitemap.xml. Dzięki temu Google widzi treść bez JavaScriptu.
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const DIST = "dist";
const TMP = "dist-ssr";

await build({
	logLevel: "warn",
	build: { ssr: "src/entry-prerender.jsx", outDir: TMP, copyPublicDir: false },
});
const { render, SITE, PAGES, daneStrukturalne, graf, okruszki } = await import(
	pathToFileURL(join(process.cwd(), TMP, "entry-prerender.js")).href
);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

const social = ({ title, description, url, type = "website" }) => `<link rel="canonical" href="${url}">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="DC Math">
  <meta property="og:locale" content="pl_PL">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${SITE}/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">`;

const template = readFileSync(join(DIST, "index.html"), "utf8");
const SEO = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO.test(template) || !template.includes(ROOT)) throw new Error("index.html: brak znaczników seo lub #root");

const page = (head, body) =>
	template.replace(SEO, () => head).replace(ROOT, () => `<div id="root">${body}</div>`);

// style podstron ładowanych na żądanie, żeby gotowy HTML od razu dobrze wyglądał
const css = readdirSync(join(DIST, "assets")).filter((f) => f.endsWith(".css"));
const styl = (prefix) => {
	const f = css.find((c) => c.startsWith(`${prefix}-`));
	if (!f) throw new Error(`Brak stylu ${prefix}`);
	return `\n  <link rel="stylesheet" crossorigin href="/assets/${f}">`;
};
const STYLE = { "/": "", "/arkusze": styl("subpages"), "/wzory": styl("subpages") + styl("Wzory") };

const urls = [];
for (const [route, { title, description }] of Object.entries(PAGES)) {
	const url = SITE + route;
	const head = `<title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${social({ title, description, url })}
  ${jsonLd(daneStrukturalne(route))}${STYLE[route]}`;
	const body = await render(route);
	if (!body.includes("<h1")) throw new Error(`${route}: pusty HTML`);
	writeFileSync(join(DIST, route === "/" ? "index.html" : `${route.slice(1)}.html`), page(head, body));
	urls.push(url);
}

// omówienia to gotowe pliki HTML: dopisujemy im adres kanoniczny, podgląd linku i dane strukturalne
const OMOWIENIA = join(DIST, "omowienie");
for (const slug of existsSync(OMOWIENIA) ? readdirSync(OMOWIENIA) : []) {
	const plik = join(OMOWIENIA, slug, "index.html");
	if (!existsSync(plik)) continue;
	const html = readFileSync(plik, "utf8");
	const url = `${SITE}/omowienie/${slug}/`;
	const title = unesc(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
	const description = unesc(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
	if (!title || !description) throw new Error(`${plik}: brak tytułu lub opisu`);
	if (!html.includes('rel="canonical"')) {
		const dane = graf(
			{
				"@type": "LearningResource",
				name: title,
				description,
				url,
				inLanguage: "pl",
				isAccessibleForFree: true,
				author: { "@type": "Person", name: "Dawid Chrząszcz", url: `${SITE}/` },
			},
			okruszki([
				[PAGES["/arkusze"].nazwa, "/arkusze"],
				[title.split(" | ")[0], `/omowienie/${slug}/`],
			]),
		);
		writeFileSync(
			plik,
			html.replace("</head>", () => `${social({ title, description, url, type: "article" })}\n  ${jsonLd(dane)}\n</head>`),
		);
	}
	urls.push(url);
}

if (existsSync(join(DIST, "prywatnosc", "index.html"))) urls.push(`${SITE}/prywatnosc/`);

writeFileSync(
	join(DIST, "404.html"),
	`<!doctype html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>Nie ma takiej strony | DC Math</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <style>
    body{margin:0;min-height:100vh;display:grid;place-content:center;gap:1rem;padding:2rem;text-align:center;background:#090e18;color:#e8ecf3;font-family:Manrope,system-ui,sans-serif}
    h1{margin:0;font-size:1.8rem}p{margin:0}a{color:#f2d479}
  </style>
</head>
<body>
  <h1>Nie ma takiej strony</h1>
  <p><a href="/">Strona główna</a> · <a href="/arkusze">Arkusze CKE</a> · <a href="/wzory">Wzory maturalne</a></p>
</body>
</html>
`,
);

writeFileSync(
	join(DIST, "sitemap.xml"),
	`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`,
);

rmSync(TMP, { recursive: true, force: true });
console.log(`Gotowy HTML: ${urls.length} stron, sitemap.xml, 404.html`);
