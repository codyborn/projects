import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-500.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/lora/latin-500-italic.css';
import './style.css';
import { MathUtils, Vector3, type Object3D, type Sprite } from 'three';
import WebGL from 'three/examples/jsm/capabilities/WebGL.js';
import { World } from './scene/World';
import { canZoom, computeLayout, type Layout } from './scene/Layout';
import { Islands, loadBakedManifest, type Island } from './scene/Islands';
import { Route } from './scene/Route';
import { Clouds } from './scene/Clouds';
import { Labels } from './scene/Labels';
import { loadModelManifest } from './scene/assets';
import { loadKenney } from './islands/kit/kenney';
import type { Game } from './game/Game';
import type { Ship } from './game/NavalBattle';
import { BlogReader } from './ui/BlogReader';
import { showQuote } from './ui/quote';
import { showReward } from './ui/reward';
import { artStyle } from './scene/PostFX';
import { crashedLast, deferCrash, loadModels, shadowMode, noteState, tier, watchForCrash } from './tier';
import { currentCityIndex, quotes } from './data';
import { GAME, debugMode, isMobileWidth, isTouch } from './config';

const $ = (id: string) => document.getElementById(id)!;

function escapeHtml(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
}

/** "Dec 5th - Dec 29th" with a proper range dash. */
const dateRange = (s: string) => escapeHtml(s.replace(' - ', ' \u2013 '));

function islandTooltip(island: Island): HTMLElement {
  const c = island.slot.city;
  const el = document.createElement('div');
  el.className = 'island-label';
  const stops = c.stops
    ?.map(
      (s) => `
      <div class="city-stop">
        <div class="city-stop-name">${escapeHtml(s.name)}${s.subtitle ? ` <span class="city-stop-sub">${escapeHtml(s.subtitle)}</span>` : ''}</div>
        <div class="city-dates">${dateRange(s.dates)}<span class="right">${escapeHtml(s.duration)}</span></div>
      </div>`,
    )
    .join('');
  if (stops) {
    el.innerHTML = `<div class="island-tooltip">${stops}${c.blog ? `<a>${escapeHtml(c.blogTitle ?? '')}</a>` : ''}</div>`;
    return el;
  }
  el.innerHTML = `
    <div class="island-tooltip">
      ${c.subtitle ? `<div class="city-subtitle">${escapeHtml(c.subtitle)}</div>` : ''}
      <div class="city-dates">${dateRange(c.dates)}${c.subtitle ? `<span class="right">${escapeHtml(c.duration)}</span>` : ''}</div>
      ${!c.subtitle ? `<div class="city-duration">${escapeHtml(c.duration)}</div>` : ''}
      ${c.blog ? `<a>${escapeHtml(c.blogTitle ?? '')}</a>` : ''}
    </div>`;
  return el;
}

/** Walks up from a picked mesh to the object that carries its game role. */
function roleOf(obj: Object3D): { kind: string; target: Object3D } | null {
  let o: Object3D | null = obj;
  while (o) {
    if (o.userData.kind) return { kind: o.userData.kind as string, target: o };
    o = o.parent;
  }
  return null;
}

/** The page can't draw: says why, what the last visit was doing, and offers a retry. */
function showStalled(last: string | null, justNow = false) {
  const box = $('loading');
  box.classList.remove('done');
  box.classList.add('stalled');
  const detail = last ? `<p class="stalled-detail">${justNow ? 'At the time' : 'Last visit'}: ${escapeHtml(last)}</p>` : '';
  const why = justNow ? 'The 3D graphics crashed.' : 'The browser has blocked 3D graphics for this site after a crash.';
  box.innerHTML = `<div><p>${why} Fully closing and reopening the browser usually clears it; the next visit will draw less.</p>${detail}<button type="button">Try again</button></div>`;
  box.querySelector('button')!.addEventListener('click', () => window.location.reload());
}

/** After a crash, says what was on screen and that this visit draws less. */
function showCrashNote(last: string) {
  const note = document.createElement('div');
  note.className = 'crash-note';
  note.innerHTML = `<p>The last visit crashed (${escapeHtml(last)}). Now showing: ${tier}.</p><button type="button" aria-label="Dismiss">✕</button>`;
  note.querySelector('button')!.addEventListener('click', () => note.remove());
  document.body.append(note);
  window.setTimeout(() => note.remove(), 20_000);
}

async function main() {
  // First, so a deep-linked post opens without waiting for the 3D world.
  const reader = new URLSearchParams(window.location.search).get('preview') === null ? new BlogReader() : null;
  reader?.adopt();

  if (!WebGL.isWebGL2Available()) {
    // Chrome turns WebGL off for the site after the GPU crashes.
    deferCrash();
    showStalled(crashedLast);
    return;
  }

  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('shoot')) {
    const { runShoot } = await import('./shoot');
    await runShoot();
    return;
  }

  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('bake')) {
    const { runBake } = await import('./bake');
    await runBake();
    return;
  }

  const preview = new URLSearchParams(window.location.search).get('preview');
  if (preview !== null || !reader) {
    const { runPreview } = await import('./preview');
    await runPreview(preview ?? '');
    return;
  }

  const night = localStorage.getItem('night-mode') === 'true';
  document.body.classList.toggle('night-mode', night);
  document.documentElement.classList.remove('night-preload');

  watchForCrash($('scene') as HTMLCanvasElement, (last) => showStalled(last, true));
  const world = new World($('scene') as HTMLCanvasElement, $('scroll-spacer'), night);
  world.fx.setStyle(artStyle());
  // The models load in the background: the ocean, title, route and labels show
  // at once, and the islands arrive when the models do.
  // The flat tier draws no 3D islands, so it skips the models entirely.
  const kenneyLoaded = loadModels ? loadKenney() : Promise.resolve();
  const [manifest, baked] = await Promise.all([loadModelManifest(), loadBakedManifest()]);

  const labels = new Labels($('labels'), night);
  const islands = new Islands();
  const route = new Route();
  const clouds = new Clouds(world);
  const counter = $('sunk-ships-counter');
  world.add(islands.root, route.mesh, clouds.root, labels.group);
  let game: Game | null = null;

  let layout: Layout;
  let zoom = false;
  const islandLabels = new Map<Island, HTMLElement>();
  const cityNames = new Map<Island, Sprite>();

  /**
   * On touch screens a swipe stops at the next island (or row of islands):
   * a fling can't skip past several, and the scroll comes to rest on each one
   * so its 3D version is built while nothing moves. The browser does the
   * snapping, so it stays smooth.
   */
  const spacer = $('scroll-spacer');
  function placeSnapPoints() {
    if (!isTouch) return;
    document.documentElement.classList.add('snap');
    const stops = new Set<number>([0, spacer.offsetHeight - window.innerHeight]);
    // A little past each island, so its name and dates below it have room too.
    for (const slot of layout.islands) stops.add(Math.round(world.scrollYFor(slot.z + layout.below)));
    // Stops closer than this merge (the title and the first island sit together).
    const merged: number[] = [];
    for (const y of [...stops].sort((a, b) => a - b)) if (!merged.length || y - merged[merged.length - 1] > 150) merged.push(y);
    spacer.replaceChildren(
      ...merged.map((y) => {
        const el = document.createElement('div');
        el.className = 'snap-stop';
        el.style.top = `${y}px`;
        return el;
      }),
    );
  }

  function rebuild() {
    layout = computeLayout(window.innerWidth, zoom);
    islands.build(layout.islands, manifest, baked);
    route.build(layout.islands, layout.years);
    world.ocean.setIslands(layout.islands);
    game?.setIslands(layout.islands);

    labels.clear();
    labels.scale = layout.zoomed ? 0.36 : 1;
    islandLabels.clear();
    cityNames.clear();
    labels.addTitle('Citizen Earth', layout.titleZ);
    for (const y of layout.years) labels.addYear(String(y.year), y.z);
    for (const isl of islands.list) {
      const caption = labels.addCity(isl.slot.city.name, isl.labelAnchor);
      cityNames.set(isl, caption);
      const tooltip = labels.addTooltip(islandTooltip(isl), caption.position, layout.columns === 1 && !layout.zoomed ? 30 : 22);
      islandLabels.set(isl, tooltip);
      tooltip.querySelector('a')?.addEventListener('click', (e) => {
        e.stopPropagation();
        void reader!.open(isl.slot.city);
      });
    }

    world.configureView(layout.halfWidth, layout.titleZ, layout.endZ, layout.minDistance);
    placeSnapPoints();
    game?.setViewportHeight(window.innerHeight);
    clouds.setScale(layout.columns === 1 ? 0.45 : layout.columns === 2 ? 0.7 : 1);
    // Up close, a cloud would hide the very details people zoomed in for.
    clouds.root.visible = !layout.zoomed;
    world.fx.softness = layout.zoomed ? 0.12 : 1;
    document.body.classList.toggle('zoomed', layout.zoomed);
  }

  rebuild();

  let lastWidth = window.innerWidth;
  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const keepZ = world.focus.z;
      if (window.innerWidth !== lastWidth && computeLayout(window.innerWidth, zoom).columns !== layout.columns) {
        rebuild();
      } else {
        world.configureView(layout.halfWidth, layout.titleZ, layout.endZ, layout.minDistance);
        placeSnapPoints();
        game?.setViewportHeight(window.innerHeight);
      }
      lastWidth = window.innerWidth;
      window.scrollTo({ top: world.scrollYFor(keepZ), behavior: 'instant' });
    }, 120);
  });

  // Picking: ships and wreckage win over islands, since the island hover
  // proxies reach past the shore and would swallow boats sailing close in.
  function pick(x: number, y: number) {
    const hit = world.raycast(x, y, game?.pickTargets() ?? []) ?? world.raycast(x, y, islands.pickTargets());
    return hit ? roleOf(hit.object) : null;
  }

  let hovered: Island | null = null;
  function setHovered(island: Island | null) {
    if (hovered === island) return;
    if (hovered) hovered.hovered = false;
    hovered = island;
    if (hovered) hovered.hovered = true;
  }

  if (!isTouch) {
    let pending: PointerEvent | null = null;
    window.addEventListener('pointermove', (e) => {
      pending = e;
    });
    world.onUpdate(() => {
      if (!pending || reader.isOpen) return;
      if (layout.zoomed) {
        // The island mid-screen shows its details, not the one under the pointer.
        const role = pick(pending.clientX, pending.clientY);
        const post = role?.kind !== 'island' || !!(role.target.userData.island as Island).slot.city.blog;
        document.body.style.cursor = role && post ? 'pointer' : 'default';
        return;
      }
      // Crossing from the island to its open card keeps the card up.
      const card = hovered && islandLabels.get(hovered)?.querySelector('.island-tooltip')?.getBoundingClientRect();
      const { clientX: x, clientY: y } = pending;
      if (card && x >= card.left - 8 && x <= card.right + 8 && y >= card.top - 70 && y <= card.bottom + 8) {
        document.body.style.cursor = 'default';
        return;
      }
      const role = pick(x, y);
      setHovered(role?.kind === 'island' ? (role.target.userData.island as Island) : null);
      const clickable = role && (role.kind !== 'island' || !!hovered?.slot.city.blog);
      document.body.style.cursor = clickable ? 'pointer' : 'default';
    });
  }

  $('scene').addEventListener('click', (e) => {
    const role = pick(e.clientX, e.clientY);
    if (!role) return;
    switch (role.kind) {
      case 'ship':
        game?.battle.fireAt(role.target.userData.ship as Ship);
        break;
      case 'flotsam':
        game?.battle.flotsamClicked();
        break;
      case 'bottle': {
        const q = game?.bottles.quoteFor(role.target) ?? null;
        if (q !== null) showQuote(quotes[q], GAME.quoteDisplaySeconds);
        break;
      }
      case 'island': {
        const city = (role.target.userData.island as Island).slot.city;
        if (city.blog) reader.open(city);
        break;
      }
    }
  });

  // On touch screens and up close, the island nearest the middle of the screen shows its
  // details; at either end of the scroll, the first or last one does.
  const probe = new Vector3();
  function updateTouchTooltips() {
    const list = islands.list;
    if (!list.length) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY <= 50) return setHovered(list[0]);
    if (window.scrollY >= maxScroll - 50) return setHovered(list[list.length - 1]);
    let best: Island | null = null;
    let bestD = layout.zoomed ? 1 : 0.5;
    for (const isl of list) {
      probe.set(isl.slot.x, isl.slot.width * 0.4, isl.slot.z).project(world.camera);
      const d = Math.abs(probe.y - (layout.zoomed ? 0.25 : 0.1));
      if (d < bestD) {
        best = isl;
        bestD = d;
      }
    }
    setHovered(best);
  }

  // Kept current for the crash note: what was in 3D, and what was being built.
  const gl = world.renderer.getContext();
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).slice(0, 60);
  const heapMB = () => {
    const heap = (performance as { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize;
    return `${heap ? `, ${Math.round(heap / 1e6)} MB` : ''}, ${gpu}`;
  };
  let models = loadModels ? 'models loading' : 'no models';
  void kenneyLoaded.then(() => {
    if (loadModels) models = 'models loaded';
    noted = -Infinity;
  });
  islands.onBuild = (name, built) => {
    noteState(`building ${name}, in 3D: ${built.join(', ') || 'none'}${heapMB()}`);
  };
  noteState(`starting${heapMB()}`);
  let noted = 0;
  world.onUpdate((dt, time) => {
    if (isTouch || layout.zoomed) updateTouchTooltips();
    if (time - noted > 2) {
      noted = time;
      const built = islands.list.filter((i) => i.built).map((i) => i.slot.city.name);
      noteState(`near ${hovered?.slot.city.name ?? 'the open sea'}, in 3D: ${built.join(', ') || 'none'}, ${models}, shadows ${shadowMode}${heapMB()}`);
    }
    const p = world.theme.current;
    game?.update(dt, time);
    islands.update(dt, time, p.spriteTint, world.theme.blend, world.visibleBounds());
    clouds.update(dt, p.spriteTint);
    route.update(time, p.routeOpacity, world.theme.blend);
    labels.update(world.camera, time);
    for (const [isl, el] of islandLabels) el.classList.toggle('show', isl.hovered);
    // In a single column (phones) only the island in focus shows its name, so
    // the name of the island above never reads as this one's.
    const single = layout.columns === 1;
    for (const [isl, sprite] of cityNames) {
      const m = sprite.material;
      m.opacity = single ? MathUtils.damp(m.opacity, isl.hovered ? 1 : 0, 10, dt) : 1;
      sprite.visible = m.opacity > 0.02;
    }
  });

  function toggleNight() {
    world.theme.night = !world.theme.night;
    document.body.classList.toggle('night-mode', world.theme.night);
    localStorage.setItem('night-mode', String(world.theme.night));
    labels.setNight(world.theme.night);
  }
  /** The island nearest the middle of the screen, reading across as well as down. */
  function centralIsland(): Island | undefined {
    if (window.scrollY <= 50) return islands.list[0];
    let best: Island | undefined;
    let bestD = Infinity;
    for (const isl of islands.list) {
      probe.set(isl.slot.x, isl.slot.width * 0.2, isl.slot.z).project(world.camera);
      const d = Math.hypot(probe.x, probe.y);
      if (d < bestD) [best, bestD] = [isl, d];
    }
    return best;
  }

  const zoomButton = $('zoom-toggle');
  let zooming = false;
  /** Between the whole map and one island at a time, staying with the same island. */
  function setZoom(on: boolean) {
    if (zooming || on === zoom || !canZoom(window.innerWidth)) return;
    zooming = true;
    const index = centralIsland()?.slot.index;
    document.body.classList.add('zooming');
    window.setTimeout(() => {
      zoom = on;
      setHovered(null);
      rebuild();
      const slot = layout.islands.find((s) => s.index === index);
      if (slot) window.scrollTo({ top: world.scrollYFor(slot.z + layout.below), behavior: 'instant' });
      zoomButton.setAttribute('aria-pressed', String(on));
      zoomButton.title = on ? 'Back to the whole map' : 'Look closer';
      zoomButton.setAttribute('aria-label', zoomButton.title);
      document.body.classList.remove('zooming');
      zooming = false;
    }, 220);
  }
  zoomButton.addEventListener('click', () => setZoom(!zoom));
  document.addEventListener('keydown', (e) => {
    if (!layout.zoomed || reader.isOpen || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'Escape') return setZoom(false);
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const stops = layout.islands.map((s) => world.scrollYFor(s.z + layout.below));
    const next = step > 0 ? stops.find((y) => y > window.scrollY + 20) : stops.filter((y) => y < window.scrollY - 20).pop();
    window.scrollTo({ top: next ?? (step > 0 ? stops[stops.length - 1] : 0), behavior: 'smooth' });
  });

  $('night-toggle').addEventListener('click', toggleNight);
  $('latest-blog').addEventListener('click', () => reader.openLatest());
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.altKey && !e.metaKey && !reader.isOpen) toggleNight();
  });

  reader.onOpenChange = (open) => {
    world.paused = open;
  };

  world.start();
  world.paused = reader.isOpen;
  $('loading').classList.add('done');
  if (crashedLast) showCrashNote(crashedLast);
  void kenneyLoaded.then(() => {
    islands.ready = true;
  });

  if (!reader.isOpen) reader.syncWithUrl();
  if (isMobileWidth()) {
    const idx = currentCityIndex();
    const slot = layout!.islands.find((s) => s.index === idx);
    if (slot) window.scrollTo({ top: world.scrollYFor(slot.z), behavior: 'smooth' });
  }

  const { Game } = await import('./game/Game');
  game = await Game.create(world, quotes.length, {
    onSunkChange(total) {
      counter.style.display = total > 0 ? 'block' : 'none';
      counter.textContent = `Ships Sunk: ${total}`;
    },
    onFlotsamClicked() {
      void showReward();
    },
  });
  game.setIslands(layout!.islands);
  game.setViewportHeight(window.innerHeight);

  if (debugMode) Object.assign(window, { __ce: { world, islands, game, tier } });
}

main();
