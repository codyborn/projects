import { DirectionalLight, HemisphereLight, Mesh, OrthographicCamera, PCFSoftShadowMap, Plane, Scene, SRGBColorSpace, Vector3, WebGLRenderer } from 'three';
import { DAY, NIGHT } from './scene/theme';
import { PITCH, SUN_DIR } from './scene/World';
import { createIsland, releaseIsland, updateIslandMaterials } from './islands';
import { MAT } from './islands/kit';
import { loadKenney } from './islands/kit/kenney';

/** Dev tool, `?shoot` (driven by scripts/shoot.mjs): one island from several sides, lit as in the bake. */
export async function runShoot() {
  await loadKenney();
  document.body.classList.add('preview');
  const SIZE = 900;
  const renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setSize(SIZE, SIZE, false);
  renderer.clippingPlanes = [new Plane(new Vector3(0, 1, 0), 0.01)];
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  MAT.solid.roughness = 0.42;
  const scene = new Scene();
  const hemi = new HemisphereLight();
  const sun = new DirectionalLight();
  sun.position.copy(SUN_DIR).multiplyScalar(10);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 1, far: 30 });
  scene.add(hemi, sun, sun.target);
  const camera = new OrthographicCamera(-1.2, 1.2, 1.55, -0.85, 0.1, 50);
  const sheet = document.createElement('canvas');
  sheet.id = 'sheet';
  sheet.style.cssText = 'position:fixed;inset:0;z-index:99;display:block!important';
  document.body.append(sheet);
  // Only the sheet shows.
  for (const el of [...document.body.children]) if (el !== sheet) (el as HTMLElement).style.display = 'none';

  const shoot = async (key: string, season: string | undefined, views: string[]) => {
    const began = performance.now();
    const inst = createIsland(key, { snow: season ? season === 'snow' : undefined, detail: false });
    if (!inst) return { png: '', info: 'no such island' };
    const ms = Math.round(performance.now() - began);
    scene.add(inst.object);
    await new Promise((ok) => setTimeout(ok, 300));
    inst.update(4, 1 / 30);
    const cols = Math.min(2, views.length);
    sheet.width = cols * SIZE;
    sheet.height = Math.ceil(views.length / cols) * SIZE;
    sheet.style.width = `${sheet.width / 2}px`;
    const ctx = sheet.getContext('2d')!;
    views.forEach((name, i) => {
      // `top@12` is the top view at 12 seconds, to follow moving things.
      const [view, at] = name.split('@');
      const time = Number(at ?? 4);
      const night = view === 'night' ? 1 : 0;
      const p = night ? NIGHT : DAY;
      hemi.color.copy(p.hemiSky);
      hemi.groundColor.copy(p.hemiGround);
      hemi.intensity = p.hemiIntensity;
      sun.color.copy(p.sun);
      sun.intensity = p.sunIntensity;
      renderer.setClearColor(night ? '#1a2350' : '#a9cfe2', 1);
      updateIslandMaterials(time, night);
      inst.update(time, 0);
      const yaw = view === 'left' ? -1.1 : view === 'right' ? 1.1 : 0;
      const pitch = view === 'top' || view === 'trail' ? Math.PI / 2 - 0.001 : PITCH;
      camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(10);
      camera.lookAt(0, 0, 0);
      // `zoom` and `zoomr` look closer at the near ground.
      const zoom = view.startsWith('zoom');
      Object.assign(camera, zoom ? { left: view === 'zooml' ? -1 : view === 'zoomr' ? 0 : -0.5, right: view === 'zooml' ? 0 : view === 'zoomr' ? 1 : 0.5, top: 0.45, bottom: -0.55 } : { left: -1.2, right: 1.2, top: pitch > 1.5 ? 1.2 : 1.55, bottom: pitch > 1.5 ? -1.2 : -0.85 });
      camera.updateProjectionMatrix();
      // `trail` is the top view with every moving thing drawn along its whole route.
      const ghosts = view !== 'trail' ? [] : Array.from({ length: 34 }, (_, n) => {
        inst.update(n * 1.1, 0.8);
        return inst.object.clone();
      });
      if (ghosts.length) scene.add(...ghosts);
      renderer.render(scene, camera);
      if (ghosts.length) scene.remove(...ghosts);
      ctx.drawImage(renderer.domElement, (i % cols) * SIZE, Math.floor(i / cols) * SIZE);
    });
    let tris = 0;
    inst.object.traverse((o) => {
      const g = (o as Mesh).geometry;
      if (g) tris += (g.index?.count ?? g.attributes.position?.count ?? 0) / 3;
    });
    scene.remove(inst.object);
    releaseIsland(inst);
    return { png: sheet.toDataURL('image/png'), info: `${Math.round(tris / 1000)}k triangles, built in ${ms} ms` };
  };
  Object.assign(window, { __shoot: shoot });
}
