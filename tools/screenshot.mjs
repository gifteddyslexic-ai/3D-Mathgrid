// Usage: node tools/screenshot.mjs [zoom]
// Saves phone.png and desktop.png (layout only: the 3D view is blank here).
import { openApp } from './lib.mjs';
const zoom = process.argv[2] === 'zoom';
for (const [w, h, name] of [[390, 844, 'phone'], [1280, 800, 'desktop']]) {
  const { browser, page } = await openApp(w, h);
  if (zoom) { await page.click('#mg-gear'); await page.click('#mode-tab-powers'); await page.click('#mg-gear'); }
  await page.waitForTimeout(300);
  await page.screenshot({ path: name + '.png', fullPage: name === 'phone' });
  console.log('saved ' + name + '.png');
  await browser.close();
}
