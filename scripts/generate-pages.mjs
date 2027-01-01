// GitHub Pages needs real entry points for direct links, not only the SPA fallback.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
export const routes = {
  '/': ['CQELS — Continuous Query Evaluation over Linked Streams', 'Explore CQELS4J for Java, CQELS-RS for Rust, and SSR neural-symbolic stream reasoning research. Guides, examples, APIs and reproducible artifacts.'],
  '/docs': ['Documentation — CQELS', 'Choose Java, Rust, the P2P plugin or the SSR-AAAI21 research demo. Find setup guides, query specifications, APIs and examples.'],
  '/docs/getting-started': ['Java getting started — CQELS4J', 'Install CQELS4J with anonymous Maven access, run a continuous query and explore Java modules and release limitations.'],
  '/docs/rust': ['Rust getting started — CQELS-RS', 'Install CQELS Rust crates, run windowing and reasoning examples, explore API documentation and verify MCP binaries.'],
  '/docs/p2p': ['Connect nodes with CQELS P2P — CQELS4J', 'Connect CQELS Java nodes directly to each other: live views of remote streams, peer SPARQL queries and a relay hub for nodes behind NAT.'],
  '/docs/ssr-aaai21': ['SSR-AAAI21 research demo — CQELS', 'Explore neural-symbolic stream fusion research, run the fixed-input Docker demo, and verify its output and provenance.'],
  '/docs/cqels-ql': ['Java query language reference — CQELS4J', 'CQELS4J query syntax, stream windows, event patterns, CypherQL and alpha limitations.'],
  '/docs/examples': ['Java examples — CQELS4J', 'Browse runnable Java examples for stream queries, complex events, reasoning, validation and geospatial processing.'],
  '/docs/architecture': ['Java architecture — CQELS4J', 'Explore CQELS4J engine modules, storage backends and reasoning extensions.'],
  '/ecosystem': ['Project ecosystem — CQELS', 'Explore CQELS4J, CQELS-RS, CQELS P2P, SSR-AAAI21 and related stream-processing research repositories.'],
  '/research': ['Research & community — CQELS', 'Explore CQELS publications, neural-symbolic stream fusion, standards and research projects.']
};
export function generatePages() {
  const shell = readFileSync('index.html', 'utf8');
  for (const [route, [title, description]] of Object.entries(routes)) {
    if (route === '/') continue;
    const url = 'https://cqels.github.io' + route;
    const html = shell.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/(<meta\s+(?:name="(?:description|twitter:description)"|property="og:description")\s+content=")[^"]*("\s*\/>)/g, `$1${description}$2`)
      .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"/g, `$1${title}"`)
      .replaceAll('https://cqels.github.io/"', url + '"');
    mkdirSync('.' + route, {recursive: true});
    writeFileSync('.' + route + '/index.html', html);
  }
  writeFileSync('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + Object.keys(routes).map(route => `  <url><loc>https://cqels.github.io${route}</loc></url>`).join('\n') + '\n</urlset>\n');
}
if (process.argv[1]?.endsWith('/generate-pages.mjs')) generatePages();
