// Inlines the single build's JS and CSS into one HTML file that opens by double-click.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const dir = 'dist-single';
let html = readFileSync(`${dir}/index.html`, 'utf8');
const assets = readdirSync(`${dir}/assets`);
for (const f of assets.filter((f) => f.endsWith('.css'))) {
  const css = readFileSync(`${dir}/assets/${f}`, 'utf8');
  html = html.replace(new RegExp(`<link[^>]+${f}[^>]*>`), () => `<style>${css}</style>`);
}
for (const f of assets.filter((f) => f.endsWith('.js'))) {
  const js = readFileSync(`${dir}/assets/${f}`, 'utf8').replace(/<\/script/g, '<\\/script');
  html = html.replace(new RegExp(`<script[^>]+${f}[^>]*></script>`), '');
  html = html.replace('</body>', () => `<script type="module">${js}</script>\n</body>`);
}
const fav = readFileSync('public/favicon.svg', 'utf8');
html = html.replace(/<link rel="icon"[^>]*>/, `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(fav)}" />`);
// A file opened from disk cannot be installed, so drop the links to files that are not shipped with it.
html = html.replace(/\s*<link rel="(?:manifest|apple-touch-icon)"[^>]*>/g, '');
writeFileSync('PhyLingo.html', html);
console.log('PhyLingo.html', (html.length / 1024).toFixed(0), 'KB');
