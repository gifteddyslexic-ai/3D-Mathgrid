// Shared helpers: open index.html headless with the Three.js stand-in.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.resolve(here, '..');
let pw;
try { pw = await import('playwright'); }
catch { pw = await import('/opt/npm-tools/node_modules/playwright/index.mjs'); }
const stub = fs.readFileSync(path.join(here, 'three-stub.js'), 'utf8');
export async function openApp(width, height) {
  const opts = fs.existsSync('/usr/bin/google-chrome') ? { executablePath: '/usr/bin/google-chrome' } : {};
  const browser = await pw.chromium.launch(opts);
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.route('**/*', r => {
    const u = r.request().url();
    if (u.includes('three.min.js')) return r.fulfill({ body: stub, contentType: 'text/javascript' });
    if (u.includes('OrbitControls')) return r.fulfill({ body: '', contentType: 'text/javascript' });
    if (u.startsWith('file:')) return r.continue();
    return r.abort(); // CDN fonts/icons: not needed for the test
  });
  await page.goto('file://' + path.join(root, 'index.html'));
  await page.waitForTimeout(400);
  // Errors from blocked CDN files are expected here; ignore them.
  const realErrors = () => [...new Set(errors)].filter(e => !e.includes('ERR_FAILED'));
  return { browser, page, realErrors };
}
