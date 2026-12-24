import {
  Clock,
  DirectionalLight,
  Fog,
  HemisphereLight,
  MathUtils,
  PCFShadowMap,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Object3D,
  type Intersection,
} from 'three';
import { Ocean } from './Ocean';
import { PostFX } from './PostFX';
import { Theme } from './theme';
import { isMobileWidth, isTouch } from '../config';
import { shadows, tier } from '../tier';

export type Updatable = (dt: number, time: number) => void;

export const PITCH = MathUtils.degToRad(45);
export const SUN_DIR = new Vector3(-0.35, 0.85, 0.4).normalize();
const FOV = 38;

export class World {
  readonly renderer: WebGLRenderer;
  readonly fx: PostFX;
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(FOV, 1, 0.5, 200);
  readonly ocean: Ocean;
  readonly theme: Theme;
  readonly hemi: HemisphereLight;
  readonly sun: DirectionalLight;
  readonly sunDir = SUN_DIR.clone();

  /** World point at the center of the screen, on the water. */
  readonly focus = new Vector3();
  private distance = 20;
  private scrollStartZ = 0;
  private scrollEndZ = 0;
  private pxPerUnit = 40;

  private readonly clock = new Clock();
  private readonly updatables: Updatable[] = [];
  private readonly raycaster = new Raycaster();
  private readonly ndc = new Vector2();
  private elapsed = 0;
  /** Skips simulation and rendering, e.g. while a blog post covers the scene. */
  paused = false;

  constructor(
    canvas: HTMLCanvasElement,
    private readonly spacer: HTMLElement,
    night: boolean,
  ) {
    this.renderer = new WebGLRenderer({
      canvas,
      // The post-processing pass draws into its own multisampled target, so a
      // multisampled canvas on top is wasted GPU memory a phone can't spare.
      antialias: tier === 'full' && !isTouch,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch ? 1.5 : 2));
    this.fx = new PostFX(this.renderer);

    this.theme = new Theme(night);
    const p = this.theme.current;
    this.scene.background = p.fog;
    this.scene.fog = new Fog(p.fog, 30, 70);

    this.hemi = new HemisphereLight(p.hemiSky, p.hemiGround, p.hemiIntensity);
    this.sun = new DirectionalLight(p.sun, p.sunIntensity);
    this.sun.position.copy(this.sunDir).multiplyScalar(30);
    this.scene.add(this.hemi, this.sun, this.sun.target);

    // Islands are a handful of merged meshes, so a shadow pass is cheap even on phones.
    this.renderer.shadowMap.enabled = shadows;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.sun.castShadow = shadows;
    this.sun.shadow.mapSize.setScalar(isTouch ? 1024 : 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.02;

    this.ocean = new Ocean(isTouch ? 96 : 160);
    // The palette's Colors are mutated in place, so the ocean tracks them live.
    this.ocean.setColors(p.waterShallow, p.waterDeep, p.foam, p.sun);
    this.ocean.setSunDirection(this.sunDir);
    this.scene.add(this.ocean.mesh);
  }

  /** Lights and fog copy their colors on construction, so push the palette into them. */
  private applyTheme() {
    const p = this.theme.current;
    (this.scene.fog as Fog).color.copy(p.fog);
    this.hemi.color.copy(p.hemiSky);
    this.hemi.groundColor.copy(p.hemiGround);
    this.hemi.intensity = p.hemiIntensity;
    this.sun.color.copy(p.sun);
    this.sun.intensity = p.sunIntensity;
  }

  get time(): number {
    return this.elapsed;
  }

  onUpdate(fn: Updatable) {
    this.updatables.push(fn);
  }

  add(...objects: Object3D[]) {
    this.scene.add(...objects);
  }

  /**
   * Frames the timeline: the camera backs off until `halfWidth` fits across
   * the screen, and the page gets enough scroll height to travel from the
   * title to the last row.
   */
  configureView(halfWidth: number, titleZ: number, endZ: number, minDistance = 8) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.fx.resize();
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    const halfFovX = Math.atan(Math.tan(MathUtils.degToRad(FOV / 2)) * this.camera.aspect);
    this.distance = MathUtils.clamp((halfWidth * 1.04) / Math.tan(halfFovX), minDistance, 46);

    this.scrollStartZ = this.solveFocusFor(titleZ, isMobileWidth() ? 0.62 : 0.74);
    this.scrollEndZ = Math.max(this.scrollStartZ, this.solveFocusFor(endZ, -0.15));

    // Scroll 1:1 with the water under the middle of the screen.
    this.placeCamera(this.scrollStartZ);
    const a = this.tmp.set(0, 0, this.scrollStartZ).project(this.camera).y;
    const b = this.tmp.set(0, 0, this.scrollStartZ + 1).project(this.camera).y;
    this.pxPerUnit = Math.abs(a - b) * 0.5 * h;

    const travel = (this.scrollEndZ - this.scrollStartZ) * this.pxPerUnit;
    this.spacer.style.height = `${Math.ceil(travel + h)}px`;

    // The shadow frustum covers what's on screen, centered on the visible
    // water rather than the focus (the far side of the view is deeper).
    const view = this.visibleBounds();
    const cam = this.sun.shadow.camera;
    const halfZ = (view.maxZ - view.minZ) / 2;
    this.shadowCenterZ = (view.minZ + view.maxZ) / 2 - this.focus.z;
    cam.left = -(view.halfX + 1.5);
    cam.right = view.halfX + 1.5;
    cam.top = halfZ + 1.5;
    cam.bottom = -(halfZ + 1.5);
    cam.near = 1;
    cam.far = 80;
    cam.updateProjectionMatrix();
    this.syncScroll();
  }

  private shadowCenterZ = 0;

  /** Scroll offset (px) that centers world z under the screen's middle. */
  scrollYFor(z: number): number {
    return (MathUtils.clamp(z, this.scrollStartZ, this.scrollEndZ) - this.scrollStartZ) * this.pxPerUnit;
  }

  syncScroll() {
    const z = this.scrollStartZ + window.scrollY / this.pxPerUnit;
    this.placeCamera(MathUtils.clamp(z, this.scrollStartZ, this.scrollEndZ));
  }

  /** Approximate visible half-extent of the water around the focus, for spawning. */
  visibleBounds(): { halfX: number; minZ: number; maxZ: number } {
    const halfFovX = Math.atan(Math.tan(MathUtils.degToRad(FOV / 2)) * this.camera.aspect);
    const halfX = Math.tan(halfFovX) * this.distance;
    const depth = this.distance * Math.tan(MathUtils.degToRad(FOV / 2)) / Math.sin(PITCH);
    return { halfX, minZ: this.focus.z - depth * 1.3, maxZ: this.focus.z + depth * 0.9 };
  }

  private readonly edgeA = new Vector3();
  private readonly edgeB = new Vector3();

  /**
   * Half-width of the visible water at depth `z`. The view widens toward the
   * top of the screen (perspective), so a fixed half-width would put things
   * meant to start off screen in plain view near the horizon. The screen's
   * right edge meets the water plane in a straight line; this walks along it.
   */
  waterHalfXAt(z: number): number {
    this.camera.updateMatrixWorld();
    const bottom = this.ndcOnWater(1, -1, this.edgeA);
    const top = this.ndcOnWater(1, 0.98, this.edgeB);
    if (!bottom || !top || Math.abs(top.z - bottom.z) < 1e-6) return this.visibleBounds().halfX;
    const t = (z - bottom.z) / (top.z - bottom.z);
    return Math.max(bottom.x + (top.x - bottom.x) * t, 0);
  }

  private ndcOnWater(x: number, y: number, out: Vector3): Vector3 | null {
    this.ndc.set(x, y);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const ray = this.raycaster.ray;
    if (ray.direction.y >= 0) return null;
    const t = -ray.origin.y / ray.direction.y;
    return out.copy(ray.origin).addScaledVector(ray.direction, t);
  }

  raycast(clientX: number, clientY: number, objects: Object3D[]): Intersection | null {
    this.ndc.set((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hits = this.raycaster.intersectObjects(objects, true);
    return hits[0] ?? null;
  }

  /** Where a screen point meets the mean water plane. */
  pickWater(clientX: number, clientY: number, out: Vector3): Vector3 | null {
    this.ndc.set((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const ray = this.raycaster.ray;
    if (ray.direction.y >= 0) return null;
    const t = -ray.origin.y / ray.direction.y;
    return out.copy(ray.origin).addScaledVector(ray.direction, t);
  }

  start() {
    this.renderer.setAnimationLoop(() => this.frame());
  }

  private frame() {
    const dt = Math.min(this.clock.getDelta(), 1 / 20);
    if (this.paused) return;
    this.elapsed += dt;

    if (this.theme.update(dt)) this.applyTheme();

    this.syncScroll();
    this.ocean.follow(this.focus.z, this.elapsed);
    for (const fn of this.updatables) fn(dt, this.elapsed);
    this.fx.render(this.scene, this.camera);
  }

  private placeCamera(focusZ: number) {
    this.focus.set(0, 0, focusZ);
    this.camera.position.set(0, Math.sin(PITCH) * this.distance, focusZ + Math.cos(PITCH) * this.distance);
    this.camera.lookAt(this.focus);
    this.camera.updateMatrixWorld();
    this.sun.target.position.copy(this.focus);
    this.sun.target.position.z += this.shadowCenterZ;
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 30);
  }

  private readonly tmp = new Vector3();

  /**
   * Focus z that puts water at world z at the given NDC height. Solved from
   * the camera geometry: the ray at that screen height dips `PITCH + below`
   * under the horizon from a camera `sin(PITCH)·distance` above the water.
   */
  private solveFocusFor(worldZ: number, ndcY: number): number {
    const below = Math.atan(-ndcY * Math.tan(MathUtils.degToRad(FOV / 2)));
    const height = Math.sin(PITCH) * this.distance;
    const ahead = Math.cos(PITCH) * this.distance - height / Math.tan(PITCH + below);
    return worldZ - ahead;
  }
}
