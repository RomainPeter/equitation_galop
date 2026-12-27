// Produit les icônes PNG à partir de icons/app.svg (nécessite playwright).
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const root = path.resolve(__dirname, '..');
  const svg = fs.readFileSync(path.join(root, 'icons/app.svg'), 'utf8').replace(/width="512" height="512"/, 'width="100%" height="100%"');
  const browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage();
  for (const [name, size, maskable] of [['icon-180', 180, true], ['icon-192', 192], ['icon-512', 512], ['maskable-512', 512, true]]) {
    await page.setViewportSize({ width: size, height: size });
    const pad = maskable ? '8%' : '0';
    await page.setContent(`<body style="margin:0;width:${size}px;height:${size}px;background:${maskable ? 'linear-gradient(135deg,#cce9d6,#e1d9f2)' : 'transparent'}"><div style="box-sizing:border-box;width:100%;height:100%;padding:${pad}">${svg}</div></body>`);
    await page.screenshot({ path: path.join(root, `icons/${name}.png`), omitBackground: !maskable });
  }
  await browser.close();
})();
