import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';

const YEAR = 2027;
const OUT_DIR = path.resolve('./output');

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const fileUrl = `file://${path.resolve('./wallpaper.html')}`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 2560, height: 1664 },
  deviceScaleFactor: 1,
});

for (let month = 1; month <= 12; month++) {
  await page.goto(`${fileUrl}?year=${YEAR}&month=${month}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  const outPath = path.join(OUT_DIR, `${month}.png`);
  await page.locator('#canvas').screenshot({
    path: outPath,
    style: '.controls, .device-switch { display: none !important; }',
  });
  console.log(`Generated: ${outPath}`);
}

await browser.close();
console.log('Done! All 12 wallpapers have been saved to the ./output folder');
