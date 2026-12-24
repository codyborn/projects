import { SRGBColorSpace, TextureLoader, type Texture } from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MODELS_BASE, legacyUrl } from '../config';

const textureLoader = new TextureLoader();
const gltfLoader = new GLTFLoader();
const textures = new Map<string, Promise<Texture>>();

/** Loads an image from the 2D site's `images/` folder (or any legacy path). */
export function legacyTexture(path: string): Promise<Texture> {
  return loadTexture(legacyUrl(path));
}

/** Cached by URL. */
export function loadTexture(url: string): Promise<Texture> {
  let p = textures.get(url);
  if (!p) {
    p = textureLoader.loadAsync(url).then((tex) => {
      tex.colorSpace = SRGBColorSpace;
      tex.anisotropy = 4;
      return tex;
    });
    textures.set(url, p);
  }
  return p;
}

export interface ModelEntry {
  file: string;
  /** Extra multiplier on the auto-fit scale. */
  scale?: number;
  /** World units to raise or sink the model after it is fitted to the waterline. */
  yOffset?: number;
  rotationY?: number;
}

export type ModelManifest = Record<string, ModelEntry>;

/** `public/models/manifest.json`, written by `npm run models`. Missing is fine. */
export async function loadModelManifest(): Promise<ModelManifest> {
  try {
    const res = await fetch(`${MODELS_BASE}manifest.json`, { cache: 'no-cache' });
    if (!res.ok) return {};
    return (await res.json()) as ModelManifest;
  } catch {
    return {};
  }
}

const models = new Map<string, Promise<GLTF>>();

/** Cached; callers should clone `scene` since layouts are rebuilt on resize. */
export function loadModel(file: string): Promise<GLTF> {
  let p = models.get(file);
  if (!p) {
    p = gltfLoader.loadAsync(MODELS_BASE + file);
    models.set(file, p);
  }
  return p;
}
