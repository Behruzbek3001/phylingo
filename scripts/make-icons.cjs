// Renders the brand mark (src/assets/piko-mark.svg: Piko on a cream tile) to the browser-tab icon
// and the PNG sizes the web manifest and iOS need. Run after changing the mark:
//   node scripts/make-icons.cjs   (needs Playwright)
const { chromium } = require('playwright');
const fs = require('fs');
const fav = fs.readFileSync('src/assets/piko-mark.svg', 'utf8');
fs.writeFileSync('public/favicon.svg', fav);
// Full-bleed variants (maskable, Apple) drop the rounded corners and shrink Piko into the safe zone.
const bleed = fav
  .replace('rx="28"', 'rx="0"')
  .replace('<g transform="translate(4 2) scale(0.94)">', '<g transform="translate(15 13) scale(0.75)">');
(async () => {
  const b = await chromium.launch();
  for (const [name, size, svg] of [['icon-192', 192, fav], ['icon-512', 512, fav], ['icon-maskable-512', 512, bleed], ['apple-touch-icon', 180, bleed]]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent(`<body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`);
    await p.screenshot({ path: `public/icons/${name}.png`, omitBackground: true });
    await p.close();
  }
  await b.close();
})();
