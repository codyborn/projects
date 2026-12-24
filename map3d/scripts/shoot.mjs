// Quick look at islands while working on them, without the full bake:
//   node scripts/shoot.mjs tokyo iceland:snow --out /tmp/shots [--views front,top,left,right,night]
// Writes <key>.png with the views side by side.
import { createServer } from 'vite';
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? fallback : args.splice(i, 2)[1];
};
const out = resolve(opt('out', 'shots'));
const views = opt('views', 'front,night,top,left').split(',');
const puppeteer = createRequire(resolve(import.meta.dirname, '../../nomad-trail/') + '/')('puppeteer-core');
mkdirSync(out, { recursive: true });

const server = await createServer({ root: resolve(import.meta.dirname, '..'), logLevel: 'error', server: { port: 5291, hmr: false } });
await server.listen();
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 900, height: 900 });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  page.on('console', (m) => m.type() === 'error' && console.error('console:', m.text()));
  await page.goto(`${server.resolvedUrls.local[0]}?shoot&tier=full`);
  await page.waitForFunction('window.__shoot', { timeout: 60_000 });
  for (const job of args) {
    const [key, season] = job.split(':');
    const { png, info } = await page.evaluate((k, s, v) => window.__shoot(k, s, v), key, season, views);
    writeFileSync(`${out}/${job.replace(':', '-')}.png`, Buffer.from(png.split(',')[1], 'base64'));
    console.log(job, info);
  }
} finally {
  await browser.close();
  await server.close();
}
