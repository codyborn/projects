#!/usr/bin/env node
/**
 * Turns the 2D site's island PNGs into GLB models with Meshy's image-to-3D API
 * and records them in public/models/manifest.json, which the app reads at
 * startup. Islands without a model keep rendering as sprites, so this can be
 * run incrementally.
 *
 *   MESHY_API_KEY=... npm run models                 # every island missing a model
 *   MESHY_API_KEY=... npm run models -- miami denver # only these image names
 *   MESHY_API_KEY=... npm run models -- --force      # regenerate everything
 *
 * Manual tweaks to a manifest entry (scale, yOffset, rotationY) survive re-runs.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, basename, extname } from 'node:path';
import vm from 'node:vm';

const ROOT = resolve(import.meta.dirname, '..');
const LEGACY_DIR = resolve(ROOT, '../map');
const OUT_DIR = resolve(ROOT, 'public/models');
const MANIFEST = resolve(OUT_DIR, 'manifest.json');
const API = 'https://api.meshy.ai/openapi/v1/image-to-3d';
const CONCURRENCY = 3;
const POLL_MS = 8000;
const TIMEOUT_MS = 15 * 60 * 1000;
/** Dozens of islands share the screen on phones, so each one stays light. */
const TARGET_POLYCOUNT = 6000;

const key = process.env.MESHY_API_KEY;
if (!key) {
  console.error('Set MESHY_API_KEY (https://www.meshy.ai/settings/api).');
  process.exit(1);
}

const args = process.argv.slice(2);
const force = args.includes('--force');
const only = new Set(args.filter((a) => !a.startsWith('--')));

const source = readFileSync(resolve(LEGACY_DIR, 'js/data.js'), 'utf8');
const sandbox = { window: {}, document: {} };
vm.runInNewContext(`${source}\n;__out = cities;`, sandbox);

/** One model per image: several stops (New York, Miami) reuse the same island. */
const images = new Map();
for (const city of sandbox.__out) {
  const stem = basename(city.islandImg, extname(city.islandImg));
  images.set(stem, resolve(LEGACY_DIR, city.islandImg));
}

mkdirSync(OUT_DIR, { recursive: true });
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};

const todo = [...images].filter(([stem]) => {
  if (only.size && !only.has(stem)) return false;
  return force || !manifest[stem] || !existsSync(resolve(OUT_DIR, manifest[stem].file));
});

const unknown = [...only].filter((s) => !images.has(s));
if (unknown.length) {
  console.error(`No island image named: ${unknown.join(', ')}. Known: ${[...images.keys()].join(', ')}`);
  process.exit(1);
}
if (!todo.length) {
  console.log('Every island already has a model. Use --force to regenerate.');
  process.exit(0);
}
console.log(`Generating ${todo.length} model(s): ${todo.map(([s]) => s).join(', ')}`);

async function api(path, init = {}) {
  const res = await fetch(API + path, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...init.headers },
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.json();
}

async function generate(stem, imagePath) {
  const image = readFileSync(imagePath).toString('base64');
  const mime = extname(imagePath).toLowerCase() === '.png' ? 'image/png' : 'image/jpeg';
  const { result: taskId } = await api('', {
    method: 'POST',
    body: JSON.stringify({
      image_url: `data:${mime};base64,${image}`,
      ai_model: 'latest',
      topology: 'triangle',
      target_polycount: TARGET_POLYCOUNT,
      should_remesh: true,
      should_texture: true,
      enable_pbr: false,
    }),
  });
  console.log(`  ${stem}: task ${taskId}`);

  const started = Date.now();
  for (;;) {
    await new Promise((r) => setTimeout(r, POLL_MS));
    const task = await api(`/${taskId}`);
    if (task.status === 'SUCCEEDED') {
      const glb = await fetch(task.model_urls.glb);
      if (!glb.ok) throw new Error(`download failed: ${glb.status}`);
      const file = `${stem}.glb`;
      writeFileSync(resolve(OUT_DIR, file), Buffer.from(await glb.arrayBuffer()));
      return file;
    }
    if (task.status === 'FAILED' || task.status === 'CANCELED') {
      throw new Error(task.task_error?.message || task.status);
    }
    if (Date.now() - started > TIMEOUT_MS) throw new Error('timed out');
    process.stdout.write(`  ${stem}: ${task.progress ?? 0}%\n`);
  }
}

const queue = [...todo];
const failures = [];
await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const [stem, imagePath] = job;
      try {
        const file = await generate(stem, imagePath);
        manifest[stem] = { ...manifest[stem], file };
        // Written after each model so an interrupted run keeps its progress.
        writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
        console.log(`  ${stem}: saved ${file}`);
      } catch (err) {
        failures.push(stem);
        console.error(`  ${stem}: ${err.message}`);
      }
    }
  }),
);

if (failures.length) {
  console.error(`Failed: ${failures.join(', ')}`);
  process.exit(1);
}
console.log('Done.');
