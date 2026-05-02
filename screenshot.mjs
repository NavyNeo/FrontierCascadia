import { chromium } from 'playwright';
import { createServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const server = await createServer({ root: __dirname, server: { port: 5199 } });
await server.listen();

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto('http://localhost:5199', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

await page.screenshot({ path: 'ss-1-start.png' });
console.log('✓ 1 start — title + tiny iPad');

// mid fly-up (iPad roughly halfway up from bottom)
await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
await page.waitForTimeout(400);
await page.screenshot({ path: 'ss-2-fly.png' });
console.log('✓ 2 iPad flying up');

// just finished animation — iPad full scale, hero content
await page.evaluate(() => window.scrollTo({ top: 1400, behavior: 'instant' }));
await page.waitForTimeout(400);
await page.screenshot({ path: 'ss-3-full.png' });
console.log('✓ 3 iPad full scale, hero inside');

// inner content scrolling
await page.evaluate(() => window.scrollTo({ top: 3500, behavior: 'instant' }));
await page.waitForTimeout(400);
await page.screenshot({ path: 'ss-4-inner.png' });
console.log('✓ 4 about / stats section');

await page.evaluate(() => window.scrollTo({ top: 7000, behavior: 'instant' }));
await page.waitForTimeout(400);
await page.screenshot({ path: 'ss-5-deep.png' });
console.log('✓ 5 prizes / FAQ section');

await browser.close();
await server.close();
