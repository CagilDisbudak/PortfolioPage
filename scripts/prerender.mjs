// Writes each page's HTML into the built files, so the text is there before any
// JavaScript runs: faster first paint, and readable by search engines.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { render } from '../node_modules/.prerender/prerender.js';

const font = readdirSync('dist/assets').find((f) => /^mona-sans-latin-wdth-normal-.*\.woff2$/.test(f));
if (!font) throw new Error('Mona Sans font not found in dist/assets');
const preload = `<link rel="preload" href="/PortfolioPage/assets/${font}" as="font" type="font/woff2" crossorigin />`;

const pages = { 'dist/index.html': '', ...Object.fromEntries(['finflow', 'agentops', 'nexus', 'ai-news'].map((s) => [`dist/projects/${s}/index.html`, s])) };
for (const [file, page] of Object.entries(pages)) {
  const html = readFileSync(file, 'utf8');
  const out = html
    .replace(/(<div id="root"[^>]*>)<\/div>/, (_, open) => `${open}${render(page)}</div>`)
    .replace('</head>', `  ${preload}\n  </head>`);
  if (!out.includes('<h1>')) throw new Error(`Nothing was rendered into ${file}`);
  writeFileSync(file, out);
  console.log(`prerendered ${file}`);
}
