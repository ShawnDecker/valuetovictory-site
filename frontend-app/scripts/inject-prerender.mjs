// Put each page's snapshot (prerender/<page>.html) inside <div id="root"> of its built HTML,
// so crawlers that don't run JavaScript (GPTBot, ClaudeBot, PerplexityBot) can read the pages.
// React's createRoot() replaces it on load. Regenerate the snapshots with scripts/snapshot_home.py
// after any page change. A missing snapshot is skipped (that page keeps an empty root).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const PAGES = { home: 'dist/index.html', books: 'dist/books/index.html',
  coaching: 'dist/coaching/index.html', business: 'dist/business/index.html', memberships: 'dist/memberships/index.html',
  shop: 'dist/shop/index.html' };
const marker = '<div id="root"></div>';

for (const [page, out] of Object.entries(PAGES)) {
  const snap = `prerender/${page}.html`;
  if (!existsSync(snap) || !existsSync(out)) { console.warn(`[prerender] ${page}: no snapshot or page, skipping`); continue; }
  const html = readFileSync(out, 'utf8');
  if (!html.includes(marker)) { console.warn(`[prerender] ${page}: empty root not found, skipping`); continue; }
  writeFileSync(out, html.replace(marker, `<div id="root">${readFileSync(snap, 'utf8')}</div>`));
  console.log(`[prerender] ${page} snapshot injected`);
}
