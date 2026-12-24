import {
  Box3,
  CylinderGeometry,
  DoubleSide,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  Sprite,
  SpriteMaterial,
  Vector3,
  type BufferGeometry,
  type Color,
  type Vector2,
  type Texture,
  type Object3D,
} from 'three';
import type { IslandSlot } from './Layout';
import { legacyTexture, loadModel, loadTexture, type ModelManifest } from './assets';
import { islandKey, snowyStay } from '../data';
import { flatIslands } from '../config';
import { createIsland, hasIsland, releaseIsland, updateIslandMaterials, type IslandInstance } from '../islands';
import { buildAfterRest, maxBuiltIslands, shadows } from '../tier';
import { groundShape } from './shadowDecal';
import { pictureGeometry } from './picture';
import { RISE_TIME, Sandbar, riseShape } from './sandbar';

/** Where an island sits in its baked picture (public/islands/), in units of its radius. */
export interface BakedIsland {
  width: number;
  height: number;
  /** The island's center across the picture, 0..1 from the left. */
  centerX: number;
  /** The picture's bottom edge below the island's center, seen square-on (negative). */
  bottom: number;
  /** Its coastline as [x, z, x, z, …] in units of radius, for the sandbar it starts as. */
  shore?: number[] | null;
}

export type BakedManifest = Record<string, BakedIsland>;

/** `public/islands/manifest.json`, written by the `?bake` tool. Missing is fine. */
export async function loadBakedManifest(): Promise<BakedManifest> {
  try {
    const res = await fetch('./islands/manifest.json', { cache: 'no-cache' });
    return res.ok ? ((await res.json()) as BakedManifest) : {};
  } catch {
    return {};
  }
}

export interface Island {
  slot: IslandSlot;
  group: Group;
  /** Invisible cylinder used for picking, so sprites and models click the same. */
  hitProxy: Mesh;
  labelAnchor: Vector3;
  hover: number;
  hovered: boolean;
  /** Its picture (the `flat` tier only, see picture.ts), or the old 2D map's art as a sprite. */
  sprite?: Sprite | Mesh<BufferGeometry, MeshBasicMaterial>;
  built?: IslandInstance;
  /** A 3D island waiting to be built: it is built near the screen and freed far from it. */
  recipe?: string;
  /** Its baked pictures (day and night), shown while the 3D island isn't built. */
  picture?: { name: string; info: BakedIsland; loading?: boolean; day?: Texture; night?: Texture; nightLoading?: boolean };
  /** Where a 3D island waits to be built, and the splash as it rises (see sandbar.ts). */
  sandbar?: Sandbar;
  /** Seconds since its 3D island started rising out of the sea. */
  rise?: number;
}

const proxyMaterial = new MeshBasicMaterial({ visible: false });
/** How dark a baked ground shadow lies, by day. */
const SHADOW_STRENGTH = 0.42;
const shadowDecals = new Map<string, { geometry: BufferGeometry; material: MeshBasicMaterial }>();

export class Islands {
  readonly root = new Group();
  readonly list: Island[] = [];
  /** Called just before a 3D island is built, with the islands already in 3D. */
  onBuild?: (name: string, built: string[]) => void;
  private lastCenter = NaN;
  private rest = 0;
  /** Set once the Kenney models have loaded; 3D islands wait for it. */
  ready = false;

  build(slots: IslandSlot[], manifest: ModelManifest, baked: BakedManifest = {}) {
    this.dispose();
    for (const slot of slots) {
      const group = new Group();
      group.position.set(slot.x, 0, slot.z);

      const height = slot.width * 0.95;
      const hitProxy = new Mesh(new CylinderGeometry(slot.radius * 1.05, slot.radius * 1.05, height, 12), proxyMaterial);
      hitProxy.position.y = height / 2 - 0.2;
      hitProxy.userData = { kind: 'island' };
      group.add(hitProxy);

      const island: Island = {
        slot,
        group,
        hitProxy,
        labelAnchor: new Vector3(slot.x, 0, slot.z + slot.radius * 1.08),
        hover: 0,
        hovered: false,
      };
      hitProxy.userData.island = island;

      const key = islandKey(slot.city);
      const model = manifest[key];
      if (!flatIslands && hasIsland(key)) {
        island.recipe = key;
        const name = key === 'boulder' || key === 'denver' ? `${key}${snowyStay(slot.city) ? '-snow' : ''}` : key;
        if (baked[name]) island.picture = { name, info: baked[name] };
        // Only the flat tier shows pictures; the others start each island as a sandbar.
        else if (maxBuiltIslands === 0) this.placeSprite(island);
        if (maxBuiltIslands > 0) island.picture = { name, info: baked[name] ?? { width: 0, height: 0, centerX: 0, bottom: 0 } };
      } else if (model) {
        loadModel(model.file)
          .then((gltf) => this.placeModel(island, gltf.scene.clone(true), model.scale ?? 1, model.yOffset ?? 0, model.rotationY ?? 0))
          .catch(() => this.placeSprite(island));
      } else {
        this.placeSprite(island);
      }

      this.root.add(group);
      this.list.push(island);
    }
  }

  pickTargets(): Object3D[] {
    return this.list.map((i) => i.hitProxy);
  }

  /**
   * Builds the 3D islands near the view (`minZ`..`maxZ`), nearest first and
   * one per frame, and frees those that have scrolled well away. Holding all
   * of them at once runs a phone out of memory.
   */
  update(dt: number, time: number, tint: Color, night: number, view: { minZ: number; maxZ: number }) {
    updateIslandMaterials(time, night);
    // Baked shadows fade with the sun, as live ones do.
    for (const d of shadowDecals.values()) d.material.opacity = d.material.alphaMap ? SHADOW_STRENGTH * (1 - 0.7 * night) : 0;
    const span = view.maxZ - view.minZ;
    const center = (view.minZ + view.maxZ) / 2;
    const near = (isl: Island, reach: number) => isl.slot.z + isl.slot.radius > view.minZ - span * reach && isl.slot.z - isl.slot.radius < view.maxZ + span * reach;
    // The island showing its details (the one mid-screen on a phone) comes first.
    const distance = (isl: Island) => (isl.hovered ? -1 : Math.abs(isl.slot.z - center));
    this.rest = Math.abs(center - this.lastCenter) < 1e-3 ? this.rest + dt : 0;
    this.lastCenter = center;
    // The islands wanted in 3D: those near the screen, nearest first, up to the tier's limit.
    const wanted: Island[] = [];
    for (const isl of this.list) {
      const target = isl.hovered ? 1 : 0;
      isl.hover = MathUtils.damp(isl.hover, target, 12, dt);
      const s = 1 + isl.hover * 0.06;
      isl.group.scale.setScalar(s);
      if (isl.sprite) this.paintSprite(isl, tint, night);
      if (isl.rise !== undefined) this.raise(isl, dt);
      isl.built?.update(time, dt);
      if (maxBuiltIslands === 0) {
        if (isl.picture && !isl.sprite && !isl.picture.loading && near(isl, 2)) this.placePicture(isl);
      } else if (isl.picture && near(isl, 1.5)) {
        if (!isl.sandbar) {
          isl.sandbar = new Sandbar(isl.picture.name, isl.picture.info.shore ?? null);
          isl.sandbar.object.scale.setScalar(isl.slot.radius);
          isl.group.add(isl.sandbar.object);
        }
        if (!isl.sandbar.idle) isl.sandbar.update(time, dt, tint);
      }
      if (isl.recipe && near(isl, 0.75)) wanted.push(isl);
    }
    wanted.sort((a, b) => distance(a) - distance(b));
    wanted.length = Math.min(wanted.length, maxBuiltIslands);
    const keep = new Set(wanted);
    for (const isl of this.list) {
      if (!isl.built) continue;
      // Built islands linger a little past the screen so a scroll back doesn't rebuild them.
      const stale = maxBuiltIslands === Infinity ? !near(isl, 1.5) : !keep.has(isl);
      if (stale) {
        releaseIsland(isl.built);
        isl.built = undefined;
        isl.rise = undefined;
        isl.sandbar?.sink();
        if (isl.sprite) isl.sprite.visible = true;
      }
    }
    // One build per frame keeps the scroll smooth.
    const next = this.ready && this.rest >= buildAfterRest ? wanted.find((isl) => !isl.built) : undefined;
    if (next) {
      this.onBuild?.(next.slot.city.name, this.list.filter((i) => i.built).map((i) => i.slot.city.name));
      this.placeBuilt(next, next.recipe!);
    }
  }

  /** Shows the island's baked picture: the flat tier, which never builds islands in 3D. */
  private async placePicture(island: Island) {
    const pic = island.picture!;
    pic.loading = true;
    const tex = await loadTexture(`./islands/${pic.name}.webp`).catch(() => null);
    if (!tex || !this.list.includes(island)) return;
    pic.day = tex;
    const material = new MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.1, toneMapped: false, fog: true });
    const sprite = new Mesh(pictureGeometry(pic.info), material);
    sprite.scale.setScalar(island.slot.radius);
    sprite.visible = !island.built;
    island.sprite = sprite;
    island.group.add(sprite);
  }

  /** The 3D island coming up out of the sea where its sandbar was. */
  private raise(isl: Island, dt: number) {
    isl.rise = Math.min(RISE_TIME, isl.rise! + dt);
    const object = isl.built?.object;
    if (!object) return void (isl.rise = undefined);
    const [y, sy, sxz] = riseShape(isl.rise / RISE_TIME);
    const r = isl.slot.radius;
    object.position.y = y * r;
    object.scale.set(r * sxz, r * sy, r * sxz);
    if (isl.rise >= RISE_TIME) isl.rise = undefined;
  }

  /**
   * Night dims the art by tinting it, but a baked picture has a night version
   * of its own (lit windows), shown untinted once the night is mostly in.
   */
  private paintSprite(isl: Island, tint: Color, night: number) {
    const material = isl.sprite!.material;
    const pic = isl.picture;
    if (!pic?.day) return void material.color.copy(tint);
    if (night > 0.5 && !pic.night && !pic.nightLoading) {
      pic.nightLoading = true;
      loadTexture(`./islands/${pic.name}-night.webp`)
        .then((tex) => (pic.night = tex))
        .catch(() => {});
    }
    const map = night > 0.5 && pic.night ? pic.night : pic.day;
    if (material.map !== map) {
      material.map = map;
      material.needsUpdate = true;
    }
    if (map === pic.night) material.color.setRGB(1, 1, 1);
    else material.color.copy(tint);
  }

  /**
   * Without live shadows, the island's baked ground shadows lie over its top
   * (see shadowDecal.ts). One shared mesh and material per island picture.
   */
  private layShadows(object: Object3D, name: string, shore: Vector2[]) {
    let decal = shadowDecals.get(name);
    if (!decal) {
      const material = new MeshBasicMaterial({
        color: '#14213a',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        side: DoubleSide,
      });
      decal = { geometry: groundShape(shore), material };
      shadowDecals.set(name, decal);
      loadTexture(`./islands/${name}-shadow.webp`)
        .then((tex) => {
          material.alphaMap = tex;
          material.needsUpdate = true;
        })
        .catch(() => {});
    }
    const mesh = new Mesh(decal.geometry, decal.material);
    mesh.renderOrder = 1;
    object.add(mesh);
  }

  private async placeSprite(island: Island) {
    const tex = await legacyTexture(island.slot.city.islandImg);
    const material = new SpriteMaterial({
      map: tex,
      alphaTest: 0.5,
      toneMapped: false,
      fog: true,
    });
    const sprite = new Sprite(material);
    const img = tex.image as { width: number; height: number };
    const w = island.slot.width;
    sprite.scale.set(w, (w * img.height) / img.width, 1);
    // The island art's base sits at the bottom of the image; sink it a little.
    sprite.center.set(0.5, 0.1);
    island.sprite = sprite;
    island.group.add(sprite);
  }

  private placeBuilt(island: Island, key: string) {
    const seasonal = key === 'boulder' || key === 'denver';
    const built = createIsland(key, seasonal ? { snow: snowyStay(island.slot.city) } : undefined);
    if (!built) return this.placeSprite(island);
    if (!shadows && island.picture && built.shore) this.layShadows(built.object, island.picture.name, built.shore);
    // Recipes are built at unit radius.
    built.object.scale.setScalar(island.slot.radius);
    island.group.add(built.object);
    island.built = built;
    if (island.sprite) island.sprite.visible = false;
    // It rises out of the sea where its sandbar was.
    if (island.sandbar) {
      island.sandbar.rise();
      island.rise = 0;
      this.raise(island, 0);
    }
  }

  private placeModel(island: Island, model: Object3D, scaleMul: number, yOffset: number, rotationY: number) {
    model.rotation.y = rotationY;
    model.updateMatrixWorld(true);
    const box = new Box3().setFromObject(model);
    const size = box.getSize(new Vector3());
    const fit = (island.slot.width * 0.92 * scaleMul) / Math.max(size.x, size.z, 1e-3);
    model.scale.multiplyScalar(fit);
    model.updateMatrixWorld(true);
    box.setFromObject(model);
    const center = box.getCenter(new Vector3());
    model.position.x -= center.x;
    model.position.z -= center.z;
    model.position.y += -box.min.y - 0.18 + yOffset;
    model.traverse((o) => {
      const mesh = o as Mesh;
      if (mesh.isMesh) mesh.userData.kind = 'island-model';
    });
    island.group.add(model);
  }

  private dispose() {
    for (const isl of this.list) {
      if (isl.built) releaseIsland(isl.built);
      isl.hitProxy.geometry.dispose();
      isl.sprite?.material.dispose();
      if (isl.sprite instanceof Mesh) isl.sprite.geometry.dispose();
      isl.sandbar?.dispose();
      this.root.remove(isl.group);
    }
    this.list.length = 0;
  }
}
