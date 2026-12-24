import { defineConfig, type Plugin } from 'vite';
import { readFileSync, readdirSync, createReadStream, existsSync, statSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import vm from 'node:vm';

const LEGACY_DIR = resolve(import.meta.dirname, '../map');
const LEGACY_DATA = resolve(LEGACY_DIR, 'js/data.js');

/**
 * `cities` and `quotes` stay owned by the 2D site's `js/data.js` while both
 * versions are live. That file is a classic script that declares globals, so it
 * is evaluated in a sandbox at build time and re-exported as a module.
 */
function legacyData(): Plugin {
  const id = 'virtual:legacy-data';
  const resolvedId = '\0' + id;
  return {
    name: 'legacy-data',
    resolveId: (source) => (source === id ? resolvedId : undefined),
    load(loadId) {
      if (loadId !== resolvedId) return;
      this.addWatchFile(LEGACY_DATA);
      const source = readFileSync(LEGACY_DATA, 'utf8');
      const sandbox: Record<string, unknown> = { window: {}, document: {} };
      vm.runInNewContext(`${source}\n;__out = { cities, quotes };`, sandbox);
      return `export default ${JSON.stringify(sandbox.__out)};`;
    },
  };
}

/**
 * `virtual:kenney-files` lists every Kenney model the island code names (any
 * `'kit/model.glb'` string under src/islands), so the loader fetches exactly
 * those and nothing else from the ~1,200 vendored files.
 */
function kenneyFiles(): Plugin {
  const id = 'virtual:kenney-files';
  const resolvedId = '\0' + id;
  const SRC = resolve(import.meta.dirname, 'src/islands');
  const MODELS = resolve(import.meta.dirname, 'public/models/kenney');
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(resolve(dir, e.name)) : e.name.endsWith('.ts') ? [resolve(dir, e.name)] : []));
  const used = () => {
    const sources = walk(SRC);
    const found = new Set<string>();
    for (const file of sources) {
      for (const m of readFileSync(file, 'utf8').matchAll(/['"`]([a-z-]+\/[A-Za-z0-9_-]+\.glb)['"`]/g)) found.add(m[1]);
    }
    return { sources, files: [...found].sort() };
  };
  let outDir = '';
  return {
    name: 'kenney-files',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    resolveId: (source) => (source === id ? resolvedId : undefined),
    load(loadId) {
      if (loadId !== resolvedId) return;
      const { sources, files } = used();
      for (const file of sources) this.addWatchFile(file);
      const missing = files.filter((f) => !existsSync(resolve(MODELS, f)));
      if (missing.length) this.warn(`Kenney models named in code but not vendored: ${missing.join(', ')}`);
      return `export default ${JSON.stringify(files)};`;
    },
    /**
     * Production packs every model the code names into one file, so the page
     * makes one request instead of ~130. Layout: u32 header length, a JSON
     * header of [file, offset, length], then the GLBs back to back. Textures
     * stay as files next to where each GLB would have been.
     */
    generateBundle() {
      const files = used().files.filter((f) => existsSync(resolve(MODELS, f)));
      const blobs = files.map((f) => readFileSync(resolve(MODELS, f)));
      let offset = 0;
      const entries = files.map((f, i) => {
        const e = [f, offset, blobs[i].length] as const;
        offset += blobs[i].length;
        return e;
      });
      const header = Buffer.from(JSON.stringify(entries));
      const len = Buffer.alloc(4);
      len.writeUInt32LE(header.length);
      this.emitFile({ type: 'asset', fileName: 'models/kenney.pack', source: Buffer.concat([len, header, ...blobs]) });
    },
    /** The loose GLBs that public/ copied in are all in the pack now. */
    closeBundle() {
      const dir = resolve(outDir, 'models/kenney');
      if (!existsSync(dir)) return;
      const glbs = (d: string): string[] =>
        readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? glbs(resolve(d, e.name)) : e.name.endsWith('.glb') ? [resolve(d, e.name)] : []));
      for (const f of glbs(dir)) rmSync(f);
    },
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(SRC)) return;
      const mod = server.moduleGraph.getModuleById(resolvedId);
      if (mod) server.moduleGraph.invalidateModule(mod);
    },
  };
}

const MIME: Record<string, string> = {
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.md': 'text/markdown; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
};

/**
 * In production the 3D build sits next to the 2D site (`/map3d/` beside
 * `/map/`) and reaches its images and posts at `../map/`. This mirrors that in
 * dev so asset paths are identical in both.
 */
function serveLegacySite(): Plugin {
  return {
    name: 'serve-legacy-site',
    configureServer(server) {
      server.middlewares.use('/map', (req, res, next) => {
        const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0]);
        const file = resolve(LEGACY_DIR, '.' + urlPath);
        if (!file.startsWith(LEGACY_DIR + sep) || !existsSync(file) || !statSync(file).isFile()) {
          return next();
        }
        res.setHeader('Content-Type', MIME[extname(file).toLowerCase()] ?? 'application/octet-stream');
        createReadStream(file).pipe(res);
      });
    },
  };
}

/**
 * Dev only: `?bake` renders every island to a picture and posts each one here,
 * to be written to public/islands/ (the stand-ins for islands not built in 3D).
 */
function bakeIslands(): Plugin {
  const OUT = resolve(import.meta.dirname, 'public/islands');
  return {
    name: 'bake-islands',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__bake', (req, res) => {
        const name = new URL(req.url ?? '/', 'http://x').searchParams.get('file') ?? '';
        if (req.method !== 'POST' || !/^[A-Za-z0-9_-]+\.(webp|png|json)$/.test(name)) {
          res.statusCode = 400;
          return res.end();
        }
        const chunks: Buffer[] = [];
        req.on('data', (c: Buffer) => chunks.push(c));
        req.on('end', () => {
          mkdirSync(OUT, { recursive: true });
          writeFileSync(resolve(OUT, name), Buffer.concat(chunks));
          res.end('ok');
        });
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [legacyData(), kenneyFiles(), serveLegacySite(), bakeIslands()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 2500,
  },
});
