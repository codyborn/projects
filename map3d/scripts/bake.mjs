// Re-renders the islands' baked pictures (public/islands/*.webp, day and
// night, plus manifest.json) whenever anything that draws an island has
// changed since the last bake: the recipes and kit, the Kenney models, the
// lighting, the camera angle, or the bake itself.
//
//   npm run bake            bake if anything changed
//   npm run bake -- --force bake regardless
//
// It starts its own Vite server and drives a headless Chrome through the
// `?bake` page. CHROME_PATH overrides where Chrome is found.
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { createServer } from 'vite';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'public/islands');
const STAMP = join(ROOT, '.bake-hash');
const force = process.argv.includes('--force');

/** Everything a picture depends on. */
const INPUTS = ['src/islands', 'src/bake.ts', 'src/scene/shadowDecal.ts', 'src/scene/theme.ts', 'src/config.ts', 'public/models/kenney'];

function files(path) {
  const full = join(ROOT, path);
  if (!existsSync(full)) return [];
  if (!statSync(full).isDirectory()) return [full];
  return readdirSync(full, { recursive: true })
    .map((f) => join(full, f))
    .filter((f) => statSync(f).isFile())
    .sort();
}

function inputHash() {
  const hash = createHash('sha256');
  for (const f of INPUTS.flatMap(files)) hash.update(relative(ROOT, f)).update(readFileSync(f));
  // World.ts is mostly scrolling; only its camera pitch and sun direction show in a picture.
  const world = readFileSync(join(ROOT, 'src/scene/World.ts'), 'utf8');
  hash.update(world.split('\n').filter((l) => /\b(PITCH|SUN_DIR)\b.*=/.test(l)).join('\n'));
  return hash.digest('hex');
}

/** Every island in the manifest has both pictures and its coastline. */
function complete() {
  const manifest = join(OUT, 'manifest.json');
  if (!existsSync(manifest)) return false;
  const baked = JSON.parse(readFileSync(manifest, 'utf8'));
  const names = Object.keys(baked);
  return names.length > 0 && names.every((n) => baked[n].shore !== undefined) && names.every((n) => existsSync(join(OUT, `${n}.webp`)) && existsSync(join(OUT, `${n}-night.webp`)));
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ];
  const found = candidates.find((c) => c && existsSync(c));
  if (!found) throw new Error('Chrome not found; set CHROME_PATH');
  return found;
}

const hash = inputHash();
if (!force && complete() && existsSync(STAMP) && readFileSync(STAMP, 'utf8').trim() === hash) {
  console.log('bake: island pictures are up to date');
  process.exit(0);
}

console.log('bake: islands changed, re-rendering their pictures…');
const server = await createServer({ root: ROOT, logLevel: 'error', server: { port: 5290, strictPort: false } });
await server.listen();
const url = `${server.resolvedUrls.local[0]}?bake&tier=full`;
const profile = mkdtempSync(join(tmpdir(), 'bake-chrome-'));
const started = Date.now();
const chrome = spawn(
  findChrome(),
  ['--headless=new', `--user-data-dir=${profile}`, '--no-first-run', '--window-size=1200,900', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', url],
  { stdio: 'ignore' },
);

let ok = false;
try {
  // The page posts the manifest last, once every island is written.
  const manifest = join(OUT, 'manifest.json');
  const deadline = started + 10 * 60_000;
  while (Date.now() < deadline) {
    if (chrome.exitCode !== null) throw new Error('Chrome exited before the bake finished');
    if (existsSync(manifest) && statSync(manifest).mtimeMs > started) {
      ok = complete();
      break;
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  if (!ok) throw new Error('the bake did not finish (no fresh manifest with day and night pictures)');
  const count = Object.keys(JSON.parse(readFileSync(manifest, 'utf8'))).length;
  writeFileSync(STAMP, hash + '\n');
  console.log(`bake: ${count} islands re-rendered (day + night) in ${Math.round((Date.now() - started) / 1000)}s`);
} finally {
  chrome.kill();
  await server.close();
  rmSync(profile, { recursive: true, force: true });
}
