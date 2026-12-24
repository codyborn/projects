import {
  Box3,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  Mesh,
  OrthographicCamera,
  PCFSoftShadowMap,
  Plane,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { DAY, NIGHT } from './scene/theme';
import { PITCH, SUN_DIR } from './scene/World';
import { createIsland, releaseIsland, updateIslandMaterials } from './islands';
import { recipes } from './islands/recipes';
import { MAT } from './islands/kit';
import { loadKenney } from './islands/kit/kenney';
import type { BakedIsland } from './scene/Islands';
import { SHADOW_EXTENT, SHADOW_PIXELS, groundShape } from './scene/shadowDecal';

/** Picture pixels per unit of island radius. */
const PPU = 224;
const SEASONAL = new Set(['boulder', 'denver']);

/**
 * Dev tool, `?bake&tier=full` (run by `npm run bake`, and before every
 * `npm run deploy`): renders every island the way the map's camera sees it
 * (from the front, pitched down 45°), cut off at the waterline on a clear
 * background, by day and by night, and saves them to
 * public/islands/<key>.webp and <key>-night.webp with a manifest of where the
 * island sits in its pictures. The map shows these for islands it isn't
 * holding in 3D, so they're built the way a phone builds its 3D islands
 * (without the desktop's scattered flowers and pebbles).
 */
export async function runBake() {
  await loadKenney();
  const canvas = document.getElementById('scene') as HTMLCanvasElement;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x000000, 0);
  // Below the waterline the map's sea covers the island anyway.
  renderer.clippingPlanes = [new Plane(new Vector3(0, 1, 0), 0.01)];
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  MAT.solid.roughness = 0.42;

  const scene = new Scene();
  scene.add(new HemisphereLight(DAY.hemiSky, DAY.hemiGround, DAY.hemiIntensity));
  const hemi = scene.children[0] as HemisphereLight;
  const sun = new DirectionalLight(DAY.sun, DAY.sunIntensity);
  sun.position.copy(SUN_DIR).multiplyScalar(10);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 1, far: 30 });
  sun.shadow.camera.updateProjectionMatrix();
  // A shadow camera left on the default layer borrows the viewing camera's; the
  // top-down shadow pass views only the catcher, so give the sun its own.
  sun.shadow.camera.layers.enable(31);
  // Lights only reach cameras that share a layer with them.
  sun.layers.enable(1);
  scene.add(sun, sun.target);

  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
  camera.position.set(0, Math.sin(PITCH), Math.cos(PITCH)).multiplyScalar(10);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();

  const jobs: { name: string; key: string; snow?: boolean }[] = [];
  for (const key of Object.keys(recipes)) {
    if (SEASONAL.has(key)) {
      jobs.push({ name: key, key, snow: false }, { name: `${key}-snow`, key, snow: true });
    } else jobs.push({ name: key, key });
  }

  // Straight down on the island for its ground shadows: only the catcher (layer 1) is drawn,
  // while everything on layer 0 still casts into the shadow map.
  const above = new OrthographicCamera(-SHADOW_EXTENT, SHADOW_EXTENT, SHADOW_EXTENT, -SHADOW_EXTENT, 0.1, 50);
  above.position.set(0, 20, 0);
  above.up.set(0, 0, -1);
  above.lookAt(0, 0, 0);
  above.layers.set(1);
  above.updateMatrixWorld();
  // White where the shadow falls, black in the sun.
  const catcherMaterial = new ShadowMaterial({ color: '#ffffff', opacity: 1, side: DoubleSide });

  const manifest: Record<string, BakedIsland> = {};
  const box = new Box3();
  const corner = new Vector3();
  const status = document.getElementById('loading');
  for (const job of jobs) {
    if (status) status.textContent = `Baking ${job.name}…`;
    const inst = createIsland(job.key, { snow: job.snow, detail: false });
    if (!inst) continue;
    scene.add(inst.object);
    // Textures drawn from images (the NY flag) load a moment after the island is made.
    await new Promise((ok) => setTimeout(ok, 400));
    inst.update(4, 1 / 30);
    updateIslandMaterials(4, 0);
    inst.object.updateMatrixWorld(true);

    // The island's extent as the camera sees it.
    box.setFromObject(inst.object, true);
    box.min.y = Math.max(box.min.y, -0.01);
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < 8; i++) {
      corner.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z);
      corner.applyMatrix4(camera.matrixWorldInverse);
      minX = Math.min(minX, corner.x);
      maxX = Math.max(maxX, corner.x);
      minY = Math.min(minY, corner.y);
      maxY = Math.max(maxY, corner.y);
    }
    const pad = 0.03;
    minX -= pad;
    maxX += pad;
    minY -= pad;
    maxY += pad;
    Object.assign(camera, { left: minX, right: maxX, bottom: minY, top: maxY });
    camera.updateProjectionMatrix();
    const w = Math.ceil((maxX - minX) * PPU);
    const h = Math.ceil((maxY - minY) * PPU);
    renderer.setSize(w, h, false);

    // Day, then night (lit windows), framed alike so either lines up with the manifest.
    const shots: HTMLCanvasElement[] = [];
    for (const night of [0, 1]) {
      const p = night ? NIGHT : DAY;
      hemi.color.copy(p.hemiSky);
      hemi.groundColor.copy(p.hemiGround);
      hemi.intensity = p.hemiIntensity;
      sun.color.copy(p.sun);
      sun.intensity = p.sunIntensity;
      updateIslandMaterials(4, night);
      // Parts that only show after dark (the Luxor's beam) read the night level in update.
      inst.update(4, 0);
      renderer.render(scene, camera);
      const shot = document.createElement('canvas');
      shot.width = w;
      shot.height = h;
      shot.getContext('2d')!.drawImage(canvas, 0, 0);
      shots.push(shot);
    }

    // Bounding boxes run loose (sails, smoke); trim to the pixels actually drawn.
    const crop = union(trim(shots[0], w, h), trim(shots[1], w, h));
    for (const [i, shot] of shots.entries()) {
      const out = document.createElement('canvas');
      out.width = crop.w;
      out.height = crop.h;
      out.getContext('2d')!.drawImage(shot, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h);
      const blob = await new Promise<Blob | null>((ok) => out.toBlob(ok, 'image/webp', 0.88));
      const file = i ? `${job.name}-night.webp` : `${job.name}.webp`;
      if (blob) await fetch(`/__bake?file=${file}`, { method: 'POST', body: blob });
    }
    const left = minX + crop.x / PPU;
    const bottom = minY + (h - crop.y - crop.h) / PPU;
    manifest[job.name] = {
      width: round(crop.w / PPU),
      height: round(crop.h / PPU),
      centerX: round(-left / (crop.w / PPU)),
      bottom: round(bottom),
      // The coastline, for the sandbar that stands in until the island rises (see Islands.ts).
      shore: inst.shore ? coast(inst.shore) : null,
    };
    // The ground shadows, from straight above, for devices without live shadows.
    if (inst.shore) {
      const catcher = new Mesh(groundShape(inst.shore), catcherMaterial);
      catcher.receiveShadow = true;
      catcher.layers.set(1);
      scene.add(catcher);
      renderer.setSize(SHADOW_PIXELS, SHADOW_PIXELS, false);
      renderer.setClearColor(0x000000, 1);
      renderer.render(scene, above);
      renderer.setClearColor(0x000000, 0);
      scene.remove(catcher);
      catcher.geometry.dispose();
      const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/webp', 0.8));
      if (blob) await fetch(`/__bake?file=${job.name}-shadow.webp`, { method: 'POST', body: blob });
    }
    releaseIsland(inst);
  }
  await fetch('/__bake?file=manifest.json', { method: 'POST', body: JSON.stringify(manifest, null, 1) });
  if (status) status.textContent = `Baked ${Object.keys(manifest).length} islands.`;
  Object.assign(window, { __baked: manifest });
}

function union(a: Crop, b: Crop): Crop {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
}

interface Crop {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The smallest box around the canvas's visible pixels, with a 2px margin. */
function trim(canvas: HTMLCanvasElement, w: number, h: number): Crop {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  ctx.canvas.width = w;
  ctx.canvas.height = h;
  ctx.drawImage(canvas, 0, 0);
  const data = ctx.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] < 8) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) return { x: 0, y: 0, w, h };
  x0 = Math.max(0, x0 - 2);
  y0 = Math.max(0, y0 - 2);
  x1 = Math.min(w - 1, x1 + 2);
  y1 = Math.min(h - 1, y1 + 2);
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/** The coastline thinned to about 40 points, as flat [x, z, x, z, …], rounded. */
function coast(shore: { x: number; y: number }[]): number[] {
  const step = Math.max(1, Math.round(shore.length / 40));
  return shore.filter((_, i) => i % step === 0).flatMap((p) => [Math.round(p.x * 1000) / 1000, Math.round(p.y * 1000) / 1000]);
}

function round(n: number) {
  return Math.round(n * 1e4) / 1e4;
}
