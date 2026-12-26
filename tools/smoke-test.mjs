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
const menu = async (sel, wait) => { await click('#mg-gear'); await click(sel, wait); await click('#mg-gear'); };
await menu('.mg-seg button[data-v="cube"]'); await menu('.mg-seg button[data-v="sphere"]');
for (const v of ['shape', 'rainbow', 'place']) await menu(`.mg-seg button[data-v="${v}"]`, 400);
if (await page.evaluate(() => !!(window.MathGridZoom && window.MathGridZoom.attached))) {
  await menu('#mode-tab-powers', 400); await log('powers of ten on');
  await click('button[aria-label="Multiply by ten"]', 1700); await log('after x10 (expect e=1)');
  await click('button[aria-label="Play build-up to the next level"]', 9000); await log('after play up (expect e=3)');
  await click('button[aria-label="Jump to milli"]', 6000); await log('after jump to m (expect e=-3)');
  await click('button[aria-label="Divide by ten"]', 2200); await log('after /10 (expect e=-4)');
  await click('.zg-sq[data-r="next"]'); await click('.zg-all'); await click('.zg-all');
  await click('.zg-title'); await click('.zg-wheel-list button:nth-child(5)');
  await menu('.mg-seg button[data-v="cube"]');
  await click('button[aria-label="Hide zoom scale"]');
  await click('button[aria-label="Reset to 10 to the power 0"]'); await log('after reset (expect e=0)');
}
await menu('#mode-tab-addsub', 300); await log('add & subtract');
await menu('.mg-seg button[data-v="rainbow"]', 400);
for (const [id, v] of [['a-h','4'],['a-t','7'],['a-u','8'],['b-h','1'],['b-t','5'],['b-u','6']]) await page.fill('#numeral-' + id, v);
await click('#numeral-go-btn', 500);
for (let i = 0; i < 40 && await page.inputValue('#numeral-result-h') !== '6'; i++) {
  if (await page.isEnabled('#op-next-btn')) await page.click('#op-next-btn');
  await page.waitForTimeout(900);
}
console.log('  sum:', await page.evaluate(() => ['h','t','u'].map(x => document.getElementById('numeral-result-' + x).value).join('')), '(expect 634)');
await menu('.mg-seg button[data-v="shape"]', 400);
await menu('#mode-tab-placevalue', 300); await log('back to place value');
await menu('#pv-decimal-toggle-btn', 400); await menu('#pv-decimal-toggle-btn', 400);
await menu('#pv-nine-toggle-btn', 400); await menu('#pv-nine-toggle-btn', 400);
const errs = realErrors();
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'OK: no script errors');
await browser.close();
process.exit(errs.length ? 1 : 0);
