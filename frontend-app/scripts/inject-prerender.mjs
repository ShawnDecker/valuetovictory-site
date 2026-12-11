// Put the homepage snapshot (prerender/home.html) inside <div id="root"> of dist/index.html,
// so crawlers that don't run JavaScript (GPTBot, ClaudeBot, PerplexityBot) can read the page.
// React's createRoot() replaces it on load. Regenerate the snapshot with scripts/snapshot_home.py
// after any homepage change. If the snapshot is missing, the build still succeeds (empty root).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const snap = 'prerender/home.html';
const out = 'dist/index.html';
if (!existsSync(snap)) {
  console.warn('[prerender] no snapshot, skipping');
  process.exit(0);
}
const html = readFileSync(out, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) {
  console.warn('[prerender] empty root not found in dist/index.html, skipping');
  process.exit(0);
}
writeFileSync(out, html.replace(marker, `<div id="root">${readFileSync(snap, 'utf8')}</div>`));
console.log('[prerender] homepage snapshot injected');
