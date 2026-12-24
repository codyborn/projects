// Builds the site into the repo root, which GitHub Pages serves at cit.earth.
// `npm run deploy` runs `npm run bake` first (the predeploy step), so the
// islands' pictures always match their models.
//
// The build uses the published city data (map/js/data.js as committed), not
// any local edits to it: those stay local until they're committed. Commit and
// push the files it lists afterwards to put it live.
//
// The root holds other projects too (map/, cards/, trail/…), so only the
// top-level entries this build owns are replaced: they're recorded in
// .site-3d.json, and a build that would overwrite anything else stops.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const REPO = resolve(ROOT, '..');
const DATA = join(REPO, 'map/js/data.js');
const DIST = join(ROOT, 'dist');
const OWNED = join(REPO, '.site-3d.json');
/** What the build owned before the record existed (index.html was the old redirect to /map/). */
const FIRST_OWNED = ['index.html', 'assets', 'islands', 'models', 'credits.html'];

const local = readFileSync(DATA, 'utf8');
const published = execSync('git show HEAD:map/js/data.js', { cwd: REPO, encoding: 'utf8', maxBuffer: 64 << 20 });
if (published !== local) {
  console.log('deploy: building with the committed data.js (local edits restored afterwards)');
  writeFileSync(DATA, published);
  // Put the local edits back even if the build is interrupted.
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => (writeFileSync(DATA, local), process.exit(1)));
}
// The Austria post's header picture goes by its own name.
cpSync(join(ROOT, 'public/islands/austria.webp'), join(ROOT, 'public/islands/innsbruck.webp'));
try {
  execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });
} finally {
  if (published !== local) writeFileSync(DATA, local);
}

const owned = existsSync(OWNED) ? JSON.parse(readFileSync(OWNED, 'utf8')) : FIRST_OWNED;
const entries = readdirSync(DIST);
const clash = entries.filter((name) => existsSync(join(REPO, name)) && !owned.includes(name));
if (clash.length) {
  console.error(`deploy: the build would overwrite ${clash.join(', ')} in the repo root, which it doesn't own. Rename it in the build, or add it to .site-3d.json if it really is the build's.`);
  process.exit(1);
}
for (const name of owned) rmSync(join(REPO, name), { recursive: true, force: true });
for (const name of entries) cpSync(join(DIST, name), join(REPO, name), { recursive: true });
writeFileSync(OWNED, JSON.stringify(entries.sort(), null, 1) + '\n');

// The map used to live at /3d: send old links (with their ?tier= and such) to the root.
rmSync(join(REPO, '3d'), { recursive: true, force: true });
mkdirSync(join(REPO, '3d'));
writeFileSync(
  join(REPO, '3d/index.html'),
  `<!doctype html>
<meta charset="utf-8">
<title>Citizen Earth</title>
<link rel="canonical" href="https://cit.earth/">
<meta http-equiv="refresh" content="0; url=/">
<script>location.replace('/' + location.search + location.hash);</script>
<p>The map has moved to <a href="/">cit.earth</a>.</p>
`,
);

const paths = [...new Set([...owned, ...entries, '.site-3d.json', '3d'])].join(' ');
console.log(`deploy: site root updated; commit and push to go live:\n  git add -A ${paths}`);
console.log(execSync(`git status --short -- ${paths}`, { cwd: REPO, encoding: 'utf8' }) || '  (no changes)');
