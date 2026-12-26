// Usage: node tools/smoke-test.mjs
// Clicks through Place Value, Add & Subtract and (if present) the Zoom view,
// and fails if any script error appears. Run after every change.
import { openApp } from './lib.mjs';
const { browser, page, realErrors } = await openApp(390, 844);
const click = async (sel, wait = 150) => { if (await page.$(sel)) { await page.click(sel); await page.waitForTimeout(wait); return true; } console.log('  (missing: ' + sel + ')'); return false; };
const log = async (label) => console.log(label, JSON.stringify(await page.evaluate(() => window.MathGridZoom && window.MathGridZoom.attached
  ? { zoom: MathGridZoom.active, e: MathGridZoom.state.e, caption: document.querySelector('.zg-caption')?.textContent }
  : { zoom: 'not in this version' })));
await log('start');
await click('#shape-toggle-btn'); await click('#shape-toggle-btn');
if (await page.evaluate(() => !!(window.MathGridZoom && window.MathGridZoom.attached))) {
  await click('.zg-switch button:nth-child(2)'); await log('zoom on');
  await click('button[aria-label="Multiply by ten"]', 1700); await log('after x10 (expect e=1)');
  await click('button[aria-label="Play build-up to the next level"]', 9000); await log('after play up (expect e=3)');
  await click('button[aria-label="Jump to milli"]', 6000); await log('after jump to m (expect e=-3)');
  await click('button[aria-label="Divide by ten"]', 2200); await log('after /10 (expect e=-4)');
  await click('.zg-sq[data-r="next"]'); await click('.zg-all'); await click('.zg-all');
  await click('.zg-title'); await click('.zg-wheel-list button:nth-child(5)');
  await click('#shape-toggle-btn');
  await click('button[aria-label="Hide zoom scale"]');
  await click('button[aria-label="Reset to 10 to the power 0"]'); await log('after reset (expect e=0)');
}
await click('#mode-tab-addsub', 300); await log('add & subtract');
await click('#mode-tab-placevalue', 300); await log('back to place value');
const errs = realErrors();
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'OK: no script errors');
await browser.close();
process.exit(errs.length ? 1 : 0);
