import {
  Clock,
  Color,
  DirectionalLight,
  PCFSoftShadowMap,
  Fog,
  HemisphereLight,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Ocean } from './scene/Ocean';
import { DAY } from './scene/theme';
import { createIsland, updateIslandMaterials, type IslandInstance } from './islands';
import { recipes } from './islands/recipes';
import { PostFX, artStyle, type Style } from './scene/PostFX';
import { loadKenney } from './islands/kit/kenney';

/**
 * Island workbench: `?preview=<key>` shows one island to orbit around,
 * `?preview` lays out every recipe in a grid. Add `&night` for night lighting.
 */
export async function runPreview(key: string) {
  await loadKenney();
  document.body.classList.add('preview');
  const canvas = document.getElementById('scene') as HTMLCanvasElement;
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const night = new URLSearchParams(window.location.search).has('night');
  const scene = new Scene();
  scene.background = new Color(DAY.fog);
  scene.fog = new Fog(DAY.fog, 30, 70);
  scene.add(new HemisphereLight(DAY.hemiSky, DAY.hemiGround, night ? 0.5 : DAY.hemiIntensity));
  const sun = new DirectionalLight(DAY.sun, night ? 0.5 : DAY.sunIntensity);
  sun.position.set(-0.35, 0.85, 0.4).multiplyScalar(30);
  scene.add(sun);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(4096);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 80 });
  sun.shadow.camera.updateProjectionMatrix();

  const ocean = new Ocean(160);
  ocean.setColors(DAY.waterShallow, DAY.waterDeep, DAY.foam, DAY.sun);
  ocean.setSunDirection(sun.position);
  scene.add(ocean.mesh);

  const keys = key ? [key] : Object.keys(recipes);
  const cols = Math.ceil(Math.sqrt(keys.length));
  const spacing = 2.6;
  const instances: IslandInstance[] = [];
  const islands: { x: number; z: number; radius: number }[] = [];
  keys.forEach((k, i) => {
    const inst = createIsland(k);
    if (!inst) return;
    const x = ((i % cols) - (cols - 1) / 2) * spacing;
    const z = (Math.floor(i / cols) - (Math.ceil(keys.length / cols) - 1) / 2) * spacing;
    inst.object.position.set(x, 0, z);
    scene.add(inst.object);
    instances.push(inst);
    islands.push({ x, z, radius: 1 });
  });
  ocean.setIslands(islands);

  const camera = new PerspectiveCamera(38, 1, 0.1, 200);
  const extent = key ? 4.6 : cols * spacing * 1.1;
  camera.position.set(0, extent * 0.7 + 0.4, extent * 0.7);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, key ? 0.4 : 0, 0);
  controls.enableDamping = true;

  const fx = new PostFX(renderer);
  fx.setStyle(artStyle());
  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    fx.resize();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  const clock = new Clock();
  let t = 0;
  const frame = (dt: number) => {
    t += dt;
    controls.update();
    updateIslandMaterials(t, night ? 1 : 0);
    for (const inst of instances) inst.update(t, dt);
    ocean.follow(0, t);
    ocean.mesh.position.z = 0;
    fx.render(scene, camera);
  };
  renderer.setAnimationLoop(() => frame(Math.min(clock.getDelta(), 0.05)));
  /** Steps the scene by hand (background tabs pause rAF); used for scripted captures. */
  const advance = (seconds: number, step = 1 / 30) => {
    for (let s = 0; s < seconds; s += step) frame(step);
  };
  /** Frames one island of the grid; handy from the console when tuning recipes. */
  const focus = (k: string, distance = 4.2, yaw = 0) => {
    const i = keys.indexOf(k);
    if (i < 0) return;
    const p = instances[i].object.position;
    controls.target.set(p.x, 0.45, p.z);
    camera.position.set(p.x + Math.sin(yaw) * distance * 0.7, distance * 0.7 + 0.4, p.z + Math.cos(yaw) * distance * 0.7);
    controls.update();
    frame(0);
  };
  const style = (s: Style) => {
    fx.setStyle(s);
    frame(0);
  };
  Object.assign(window, { __preview: { camera, controls, scene, focus, advance, style, target: new Vector3() } });
  document.getElementById('loading')?.classList.add('done');
}
