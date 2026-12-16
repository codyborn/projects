import Phaser from 'phaser';
import { Audio } from '../audio/synth';
import { itemIcon } from '../art/sprites';
import type { Item, PackedItem } from '../core/types';
import { PAL, txt, rect, type Label, clamp, drawFrame, notchRect, tagRect, labelHeight, lighter, darker, PAD } from '../ui/theme';
import { Button } from '../ui/Button';
import { toast } from '../ui/Toast';
import { Sim, Data, getRun, putRun } from '../ui/simBridge';

// ---- layout ----
const CELL = 24;                                   // 8x10 grid -> 192x240
const GRID_X = 84, GRID_Y = 56;
const TRAY_Y = 360, TRAY_H = 640 - TRAY_Y;         // category tabs + cards + the swipe hint
const CAT_ROW_H = 28, CARD_Y = TRAY_Y + CAT_ROW_H + 4;
/** The tray's touch zone starts above the band so the category tabs get a 44 px tap row (348-392). */
const TAP_Y = TRAY_Y - 12;
const CARD_W = 160, CARD_H = 222, CARD_GAP = 8, CARD_X0 = 12;
/** Tiles light enough that their label reads in ink rather than white. */
const LIGHT = new Set<number>([PAL.white, PAL.sun2, PAL.sun3, PAL.sun1, PAL.gray2, PAL.sky2, PAL.sky3, PAL.grass2, PAL.grass3, PAL.earth3, PAL.sea3, PAL.neon, PAL.pink]);
const CATS = ['CLOTHES', 'HEALTH', 'ACTIVITY', 'COMFORT'];   /* the essentials are not a category any more: the laptop, washbag and watch are simply in the case */

/** The essentials come with the suitcase; they are never cards in the tray. */
export const isFixture = (it: Item) => it.tags.includes('essential');
/** Category of a bundle: clothes, health, activity, comfort. */
function groupOf(it: Item): number {
  const t = new Set<string>(it.tags);
  if (['clothing', 'rain', 'cold', 'swim'].some(x => t.has(x))) return 0;
  if (['health', 'firstaid', 'meds', 'repellent', 'sleep'].some(x => t.has(x))) return 1;
  if (['fitness', 'kite', 'climb', 'hike', 'water', 'light', 'knife', 'camera'].some(x => t.has(x))) return 2;
  return 3;
}
/** Benefits shown on the card. Data-driven when the bundle has them; derived from tags otherwise. */
function benefitsOf(it: Item): string[] {
  if (it.benefits && it.benefits.length) return it.benefits.slice(0, 4);
  const t = new Set<string>(it.tags); const b: string[] = [];
  if (it.clothesDays) b.push(`+${it.clothesDays} days of clean clothes`);
  if (t.has('work')) b.push('lets you work and earn');
  if (t.has('coffee')) b.push('+15 energy every morning');
  if (t.has('health')) b.push('lower sickness risk');
  if (t.has('firstaid')) b.push('small cuts stay small');
  if (t.has('meds')) b.push('shorter illnesses, altitude help');
  if (t.has('sleep')) b.push('shorter jet lag');
  if (t.has('rain')) b.push('no soaked-through days');
  if (t.has('cold')) b.push('cold cities stop hurting');
  if (t.has('repellent')) b.push('mosquito nights defused');
  if (t.has('fitness')) b.push('workouts anywhere');
  if (t.has('climb')) b.push('climbing gyms and ferrata');
  if (t.has('kite')) b.push('wind days become the best days');
  if (t.has('hike')) b.push('+1 life in outdoor games');
  if (t.has('water')) b.push('safe water, no filter days');
  if (t.has('switch')) b.push('Coin Collector evenings');
  if (t.has('organizer')) b.push('nothing left behind');
  if (t.has('camera')) b.push('mood from the views');
  if (t.has('luxury') && !b.length) b.push('a little mood, some weight');
  if (t.has('kettle')) b.push('tea in every room');
  if (!b.length) b.push('comfort, at a cost in pounds');
  return b.slice(0, 4);
}

interface Placed { id: string; x: number; y: number; rot: boolean; obj: Phaser.GameObjects.Container; }

/** Packing: one suitcase, tap a card to pack it (auto-placed), tap a tile to take it out. Tray: swipe up/down = category, left/right = scroll. */
export class PackScene extends Phaser.Scene {
  static KEY = 'Pack';
  private cols = 8; private rows = 10; private maxLb = 50;
  private placed: Placed[] = []; private occ: boolean[][] = [];
  private wBar!: Phaser.GameObjects.Graphics; private wLabel!: Label; private hints!: Label;
  private trayAll!: Phaser.GameObjects.Container; private pages: Phaser.GameObjects.Container[] = []; private pageW: number[] = []; private scroll: number[] = [];
  private cat = 0; private catLabel!: Label; private dots: Phaser.GameObjects.Rectangle[] = [];
  private warnedNoLaptop = false; private warnedNoClothes = false; private animating = false;
  constructor() { super(PackScene.KEY); }

  create() {
    this.placed = []; this.pages = []; this.pageW = []; this.scroll = []; this.cat = 0; this.warnedNoLaptop = false; this.animating = false;
    const gs = Sim.gridSpecs.checked; this.cols = gs.cols; this.rows = gs.rows; this.maxLb = gs.maxLb;
    this.occ = Array.from({ length: this.rows }, () => Array(this.cols).fill(false));
    rect(this, 0, 0, 360, 640, PAL.night0);
    txt(this, 12, 10, 'PACK YOUR LIFE', 10, PAL.white);
    txt(this, 12, 26, 'one suitcase.', 8, PAL.gray1);
    new Button(this, 210, 26, 'SURPRISE', () => this.surprise(), { w: 84, h: 44, fill: PAL.dusk1, size: 8 });
    new Button(this, 306, 26, 'DEPART', () => this.depart(), { w: 96, h: 44, fill: PAL.sun0, size: 12 });
    const w = this.cols * CELL, h = this.rows * CELL; this.drawSuitcase(w, h);
    // side notes: plain text in the margins beside the case, wrapped to the margin
    txt(this, 4, GRID_Y + 10, 'tap tile to take it out', 8, PAL.gray1, { wrap: GRID_X - 12 }).setOrigin(0, 0);
    txt(this, 4, GRID_Y + 66, 'drag to move', 8, PAL.gray1, { wrap: GRID_X - 12 }).setOrigin(0, 0);
    txt(this, GRID_X + w + 12, GRID_Y + 10, 'tap card below to pack it', 8, PAL.gray1, { wrap: 72 })   /* 4 px clear of the case's shadow; 8-char lines end at x 352 */.setOrigin(0, 0);
    this.wBar = this.add.graphics(); this.wLabel = txt(this, 180, GRID_Y + h + 16, '', 8, PAL.gray2, { align: 'center', wrap: 344 }).setOrigin(0.5, 0);
    this.hints = txt(this, 180, GRID_Y + h + 32, '', 8, PAL.sun1, { align: 'center', wrap: 344 }).setOrigin(0.5, 0);
    // tray: a recessed band with a lit top edge
    { const tg = this.add.graphics(); tg.fillStyle(PAL.ink, 1).fillRect(0, TRAY_Y, 360, 2); tg.fillStyle(PAL.night3, 1).fillRect(0, TRAY_Y + 2, 360, 1); tg.fillStyle(PAL.night1, 1).fillRect(0, TRAY_Y + 3, 360, TRAY_H - 3); tagRect(tg, 0, TRAY_Y, 360, TRAY_H); }
    this.buildCatRow();
    this.trayAll = this.add.container(0, 0);   // pages live inside; only the current one is visible (Containers cannot be masked here)
    this.renderTray();
    this.input.dragDistanceThreshold = 8;   /* a tap stays a tap; a tile only starts dragging after 8 px */
    const zone = this.add.zone(180, TAP_Y + (640 - TAP_Y) / 2, 360, 640 - TAP_Y).setInteractive({ draggable: true }); this.setupTrayInput(zone);
    // restore a saved pack
    const run = getRun(this); for (const p of run.items) { const it = Data.item(p.id); if (it && this.fits(p.x, p.y, it.w, it.h)) this.place(it, p.x, p.y, false, false); }
    // a fresh run starts with the essentials already in the suitcase (laptop, toiletries, watch); the player decides the rest
    if (!run.items.length && !this.placed.length) for (const it of Data.items.filter(i => i.tags.includes('essential'))) { const f = this.firstFit(it); if (f) this.place(it, f.x, f.y, f.rot, false); }
    this.renderTray(); this.refreshWeights();
  }

  // ---- category row ----
  private buildCatRow() {
    const y = TRAY_Y + 6, tw = 84, x0 = (360 - CATS.length * tw - (CATS.length - 1) * 4) / 2;
    this.tabG = this.add.graphics();
    this.tabs = CATS.map((c, i) => txt(this, x0 + i * (tw + 4) + tw / 2, y + 6, c, 8, PAL.gray1, { align: 'center' }).setOrigin(0.5, 0));
    this.tabX = CATS.map((_, i) => x0 + i * (tw + 4)); this.drawTabs();
    this.catLabel = this.tabs[0]; this.dots = [];
    txt(this, 180, 640 - 6, 'up / down: category · left / right: browse', 8, PAL.gray1, { align: 'center', wrap: 344 }).setOrigin(0.5, 1).setDepth(5);
  }
  private tabG!: Phaser.GameObjects.Graphics; private tabs: Label[] = []; private tabX: number[] = [];
  /** Category tabs: the current one is a raised gold-edged tab joined to the tray, the rest sit recessed. */
  private drawTabs() {
    const g = this.tabG; g.clear(); const y = TRAY_Y + 6, tw = 84, th = 24;
    this.tabX.forEach((x, i) => { const on = i === this.cat;
      notchRect(g, x, y, tw, th, PAL.ink, 1, 2); notchRect(g, x + 1, y + 1, tw - 2, th - 2, on ? PAL.sun1 : PAL.night3, 1, 1);
      g.fillStyle(on ? PAL.night3 : PAL.night1, 1).fillRect(x + 2, y + 2, tw - 4, th - 4); if (on) g.fillStyle(PAL.night2, 1).fillRect(x + 2, y + th - 6, tw - 4, 4);
      this.tabs[i]?.setTint?.(on ? PAL.sun2 : PAL.gray1); });
    tagRect(g, this.tabX[0], y, this.tabX[this.tabX.length - 1] + tw - this.tabX[0], th);
  }
  /** Category change: the old page slides a little and fades inside the tray band, the new one slides in from the other side. No clipping needed. */
  private setCat(i: number, animate = true) {
    i = clamp(i, 0, CATS.length - 1); const from = this.cat; const out = this.pages[from];
    if (i === from) { if (out) this.tweens.add({ targets: out, y: 0, alpha: 1, duration: 110, ease: 'Cubic.Out' }); return; }
    const dir = i > from ? 1 : -1; this.cat = i; this.drawTabs();
    const inn = this.pages[i]; if (!inn) return;
    if (!animate) { if (out) { out.setVisible(false); out.y = 0; out.alpha = 1; } inn.setVisible(true); inn.y = 0; inn.alpha = 1; return; }
    if (out) this.tweens.add({ targets: out, y: -dir * 40, alpha: 0, duration: 100, ease: 'Cubic.In', onComplete: () => { out.setVisible(false); out.y = 0; out.alpha = 1; } });
    inn.setVisible(true); inn.y = dir * 40; inn.alpha = 0; this.tweens.add({ targets: inn, y: 0, alpha: 1, duration: 150, ease: 'Cubic.Out' });
  }

  // ---- tray ----
  /** Unpacked bundles for a category, one card per stack (items sharing a name, e.g. the weeks of clothes). */
  private trayItems(cat: number): Item[] {
    const packed = new Set(this.placed.map(p => p.id)); const seen = new Set<string>();
    return Data.items.filter(it => !isFixture(it) && groupOf(it) === cat && !packed.has(it.id)).filter(it => { if (seen.has(it.name)) return false; seen.add(it.name); return true; });
  }
  private stackLeft(it: Item) { const packed = new Set(this.placed.map(p => p.id)); return Data.items.filter(x => x.name === it.name && !packed.has(x.id)).length; }
  private renderTray() {
    this.trayAll.removeAll(true); this.pages = []; this.pageW = [];
    CATS.forEach((_, ci) => {
      const page = this.add.container(0, 0).setVisible(ci === this.cat); const items = this.trayItems(ci); let x = CARD_X0;
      const winH = Math.min(66, ...items.map(it => this.cardWin(it)));   /* one window height per category, so names and bullets line up */
      if (!items.length) page.add(txt(this, 180, CARD_Y + 100, 'all packed', 10, PAL.gray1, { align: 'center' }).setOrigin(0.5) as any);
      for (const it of items) { page.add(this.card(it, x, CARD_Y, winH)); x += CARD_W + CARD_GAP; }
      this.pages.push(page); this.pageW.push(x); this.scroll[ci] = clamp(this.scroll[ci] ?? 0, 0, Math.max(0, x - 348)); page.x = -this.scroll[ci];
      this.trayAll.add(page);
    });
  }
  /** The display-window height (66 down to 40) that leaves room for this card's wrapped name, weight and benefits. */
  private cardWin(it: Item) { const ls = this.cardText(it, CARD_W - 6); const h = this.textH(ls); ls.all.forEach(l => l.destroy()); return clamp(CARD_H - 6 - PAD - 9 - h, 40, 66); }
  /** The card's labels (name, weight, benefits), unplaced: measured with the real wrap, then positioned by card(). */
  private cardText(it: Item, iw: number) { const tw = iw - 2 * PAD, bw = iw - 2 * PAD - 10;
    const name = txt(this, CARD_W / 2, 0, it.name, 8, PAL.white, { align: 'center', wrap: tw }).setOrigin(0.5, 0);
    const wt = txt(this, CARD_W / 2, 0, `${it.weightLb.toFixed(1)} lb · ${it.w}x${it.h}`, 8, PAL.sun2, { align: 'center', wrap: tw }).setOrigin(0.5, 0);
    const bl = benefitsOf(it).map(l => txt(this, 0, 0, l, 8, PAL.gray2, { wrap: bw }).setOrigin(0, 0)); return { name, wt, bl, all: [name, wt, ...bl] }; }
  private textH(ls: { name: Label; wt: Label; bl: Label[] }) { return Math.ceil(labelHeight(ls.name)) + 3 + Math.ceil(labelHeight(ls.wt)) + 4 + ls.bl.reduce((s, b) => s + Math.ceil(labelHeight(b)) + 3, 0) - 3; }
  private card(it: Item, x: number, y: number, win = 66) {
    const c = this.add.container(x, y); const bg = this.add.graphics(); c.add(bg);
    const inner = drawFrame(bg, 0, 0, CARD_W, CARD_H, { fill: PAL.night2, border: PAL.night3, rivets: false }); tagRect(c, 0, 0, CARD_W, CARD_H);
    // the item sits in a recessed display window with a dithered floor
    /* measure the text first: the display window gives up height (66 down to 40 px) so the longest benefits always fit */
    const bottom = inner.y + inner.h - PAD, { name, wt, bl } = this.cardText(it, inner.w), textH = this.textH({ name, wt, bl });
    const winH = clamp(Math.min(win, bottom - (inner.y + 9) - textH), 40, 66);
    bg.fillStyle(PAL.ink, 1).fillRect(inner.x + 4, inner.y + 4, inner.w - 8, winH); bg.fillStyle(PAL.night1, 1).fillRect(inner.x + 5, inner.y + 5, inner.w - 10, winH - 2);
    bg.fillStyle(PAL.night0, 1); for (let yy = inner.y + winH - 12; yy < inner.y + winH + 3; yy += 2) for (let xx = inner.x + 5 + (yy & 2 ? 1 : 0); xx < inner.x + inner.w - 5; xx += 4) bg.fillRect(xx, yy, 2, 1);
    bg.fillStyle(PAL.night3, 1).fillRect(inner.x + 5, inner.y + winH + 3, inner.w - 10, 1);
    const left = this.stackLeft(it);
    const cell = Math.max(6, Math.min(24, Math.floor(Math.min(110 / it.w, (winH - 12) / it.h))));
    const mini = this.itemBox(it, it.w, it.h, cell, false); mini.setPosition(Math.round((CARD_W - it.w * cell) / 2), Math.round(inner.y + 4 + (winH - it.h * cell) / 2)); c.add(mini);
    if (left > 1) { const bx = inner.x + inner.w - 30, by = inner.y + 7; notchRect(bg, bx, by, 24, 14, PAL.ink, 1, 1); notchRect(bg, bx + 1, by + 1, 22, 12, PAL.sun0, 1, 1); c.add(txt(this, bx + 12, by + 2, `x${left}`, 8, PAL.white, { align: 'center' }).setOrigin(0.5, 0).setDepth(1) as any); }
    let by = inner.y + winH + 9;
    name.setPosition(CARD_W / 2, by); c.add(name as any); by += Math.ceil(labelHeight(name)) + 3;
    wt.setPosition(CARD_W / 2, by); c.add(wt as any); by += Math.ceil(labelHeight(wt)) + 4;
    bg.fillStyle(PAL.night3, 1).fillRect(inner.x + 6, by - 3, inner.w - 12, 1);
    for (const t of bl) { bg.fillStyle(PAL.sea1, 1).fillRect(inner.x + PAD, by + 4, 4, 4); bg.fillStyle(PAL.neon, 1).fillRect(inner.x + PAD, by + 4, 3, 3);
      t.setPosition(inner.x + PAD + 9, by); c.add(t as any); by += Math.ceil(labelHeight(t)) + 3; }
    (c as any).textBottom = by - 3; (c as any).textLimit = bottom;   /* e2e: the card's text must end above its inner padding */
    (c as any).item = it; return c;
  }
  private setupTrayInput(zone: Phaser.GameObjects.Zone) {
    let start: { x: number; y: number; scroll: number; mode: 'none' | 'h' | 'v'; t: number } | null = null;
    zone.on('pointerdown', (p: Phaser.Input.Pointer) => { start = { x: p.x, y: p.y, scroll: this.scroll[this.cat] ?? 0, mode: 'none', t: this.time.now }; });
    zone.on('drag', (p: Phaser.Input.Pointer) => {
      if (!start) return; const dx = p.x - start.x, dy = p.y - start.y;
      if (start.mode === 'none') { if (Math.abs(dx) > 6 || Math.abs(dy) > 6) start.mode = Math.abs(dy) > Math.abs(dx) ? 'v' : 'h'; else return; }
      if (start.mode === 'h') { const page = this.pages[this.cat]; const max = Math.max(0, (this.pageW[this.cat] ?? 0) - 348); this.scroll[this.cat] = clamp(start.scroll - dx, -40, max + 40); page.x = -this.scroll[this.cat]; }
      else { const pg = this.pages[this.cat]; if (pg) { pg.y = clamp(dy, -90, 90) * 0.9; pg.alpha = 1 - Math.min(0.5, Math.abs(dy) / 160); } }
    });
    const release = (p: Phaser.Input.Pointer) => {
      if (!start) return; const dx = p.x - start.x, dy = p.y - start.y; const st = start; start = null;
      if (st.mode === 'v') { const pg = this.pages[this.cat]; const fast = Math.abs(dy) / Math.max(1, this.time.now - st.t) > 0.35; if ((dy < -22 || (fast && dy < 0)) && this.cat < CATS.length - 1) this.setCat(this.cat + 1); else if ((dy > 22 || (fast && dy > 0)) && this.cat > 0) this.setCat(this.cat - 1); else if (pg) this.tweens.add({ targets: pg, y: 0, alpha: 1, duration: 160, ease: 'Cubic.Out' }); return; }
      if (st.mode === 'h') { const max = Math.max(0, (this.pageW[this.cat] ?? 0) - 348); this.scroll[this.cat] = clamp(this.scroll[this.cat], 0, max); this.tweens.add({ targets: this.pages[this.cat], x: -this.scroll[this.cat], duration: 180, ease: 'Cubic.Out' }); return; }
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && this.time.now - st.t < 600) this.tapTray(p);
    };
    zone.on('dragend', release); zone.on('pointerup', release);
  }
  private tapTray(p: Phaser.Input.Pointer) {
    if (this.animating) return;
    if (p.y < CARD_Y) { const i = this.tabX.findIndex(x => p.x >= x && p.x < x + 88); if (i >= 0) { Audio.playSfx('tap'); this.setCat(i); } return; }   /* the tabs are a shortcut for the swipe */
    const page = this.pages[this.cat]; if (!page) return;
    for (const c of page.list as Phaser.GameObjects.Container[]) {
      const it = (c as any).item as Item | undefined; if (!it) continue;
      const sx = c.x + page.x, sy = c.y + page.y;
      if (p.x >= sx && p.x <= sx + CARD_W && p.y >= sy && p.y <= sy + CARD_H) { this.packFromCard(it, sx + CARD_W / 2, sy + 50); return; }
    }
  }
  /** Tap-to-pack: first-fit (unrotated, then rotated), tile flies from the card into its slot. */
  private packFromCard(it: Item, fromX: number, fromY: number) {
    const slot = this.firstFit(it);
    if (!slot) { Audio.playSfx('cancel'); this.cameras.main.shake(90, 0.005); toast(this, 'No room. Take something out.', PAL.red, 1100); return; }
    Audio.playSfx('lock');
    const p = this.place(it, slot.x, slot.y, slot.rot, false); const tx = p.obj.x, ty = p.obj.y;
    p.obj.setPosition(fromX - (p.obj.width || CELL) / 2, fromY); p.obj.setScale(0.5); p.obj.setDepth(150); this.animating = true;
    this.tweens.add({ targets: p.obj, x: tx, y: ty, scaleX: 1, scaleY: 1, duration: 260, ease: 'Cubic.Out', onComplete: () => { p.obj.setDepth(0); this.animating = false; this.cameras.main.shake(40, 0.003); } });
    this.renderTray(); this.refreshWeights();
  }
  private firstFit(it: Item): { x: number; y: number; rot: boolean } | null {
    // the engine validates footprints as authored (no rotation), so only unrotated placements are legal
    const [w, h] = this.dimsArr(it, false); for (let y = 0; y <= this.rows - h; y++) for (let x = 0; x <= this.cols - w; x++) if (this.fits(x, y, w, h)) return { x, y, rot: false };
    return null;
  }

  // ---- grid ----
  private dimsArr(it: Item, rot: boolean): [number, number] { return rot ? [it.h, it.w] : [it.w, it.h]; }
  private fits(x: number, y: number, w: number, h: number) {
    if (x < 0 || y < 0 || x + w > this.cols || y + h > this.rows) return false;
    for (let r = y; r < y + h; r++) for (let c = x; c < x + w; c++) if (this.occ[r][c]) return false; return true;
  }
  private mark(p: Placed, v: boolean) { const it = Data.item(p.id)!; const [w, h] = this.dimsArr(it, p.rot); for (let r = p.y; r < p.y + h; r++) for (let c = p.x; c < p.x + w; c++) this.occ[r][c] = v; }
  /** A packed tile: ink outline, lit top-left bevel, shaded base, a stitched inset; the icon centred, the label (big tiles) below it. */
  private itemBox(it: Item, w: number, h: number, cell: number, label = true) {
    const c = this.add.container(0, 0); const g = this.add.graphics(); const W = w * cell, H = h * cell, col = it.color;
    notchRect(g, 0, 0, W, H, PAL.ink, 1, 1); g.fillStyle(col, 1).fillRect(1, 1, W - 2, H - 2);
    g.fillStyle(lighter(col), 1).fillRect(1, 1, W - 2, 2).fillRect(1, 1, 2, H - 2);
    g.fillStyle(darker(col), 1).fillRect(1, H - 3, W - 2, 2).fillRect(W - 3, 3, 2, H - 4);
    if (W >= 20 && H >= 20) { g.fillStyle(darker(col), 1); for (let xx = 5; xx < W - 5; xx += 3) { g.fillRect(xx, 4, 1, 1); g.fillRect(xx, H - 6, 1, 1); } }   /* stitching */
    if (W >= 12 && H >= 12) g.fillStyle(PAL.white, 1).fillRect(2, 2, 2, 1);   /* glint */
    c.add(g);
    const big = label && W >= 66 && H >= 62;
    try { const key = itemIcon(this, it); const ic = this.add.image(Math.round(W / 2), Math.round(big ? H / 2 - 10 : H / 2), key).setOrigin(0.5); if (!big && (W < 20 || H < 20)) ic.setScale(0.5); else if (Math.min(W, H) >= 46 && !big) ic.setScale(2); c.add(ic); } catch { /* icon optional */ }
    if (big) { const t = txt(this, Math.round(W / 2), Math.round(H / 2) + 2, it.label, 8, LIGHT.has(col) ? PAL.ink : PAL.white, { align: 'center', wrap: W - 2 * PAD - 4 }).setOrigin(0.5, 0); tagRect(c, 2, 2, W - 4, H - 4);
      if (labelHeight(t) > H / 2 - 6) t.setVisible(false); c.add(t as any); }
    c.setSize(W, H); return c;
  }
  /** The case: a dusk shell with a lit rim, metal corner guards, a handle, and a quilted lining under the grid. */
  private drawSuitcase(w: number, h: number) {
    const g = this.add.graphics(); const x = GRID_X - 5, y = GRID_Y - 5, W = w + 10, H = h + 10;
    // handle
    const hx = GRID_X + w / 2; notchRect(g, hx - 24, GRID_Y - 14, 48, 11, PAL.ink, 1, 2); g.fillStyle(PAL.gray1, 1).fillRect(hx - 23, GRID_Y - 13, 46, 3).fillRect(hx - 23, GRID_Y - 13, 4, 9).fillRect(hx + 19, GRID_Y - 13, 4, 9);
    g.fillStyle(PAL.gray2, 1).fillRect(hx - 22, GRID_Y - 13, 44, 1); g.fillStyle(PAL.ink, 1).fillRect(hx - 19, GRID_Y - 10, 38, 5);
    // shell
    g.fillStyle(PAL.ink, 1).fillRect(x + 3, y + 4, W, H);
    notchRect(g, x, y, W, H, PAL.ink, 1, 2); g.fillStyle(PAL.dusk2, 1).fillRect(x + 1, y + 1, W - 2, H - 2);
    g.fillStyle(PAL.dusk3, 1).fillRect(x + 1, y + 1, W - 2, 1).fillRect(x + 1, y + 1, 1, H - 2); g.fillStyle(PAL.dusk1, 1).fillRect(x + 1, y + H - 2, W - 2, 1).fillRect(x + W - 2, y + 2, 1, H - 3);
    // lining
    g.fillStyle(PAL.ink, 1).fillRect(GRID_X - 1, GRID_Y - 1, w + 2, h + 2); g.fillStyle(PAL.night1, 1).fillRect(GRID_X, GRID_Y, w, h);
    g.fillStyle(PAL.night2, 1); for (let r = 0; r < this.rows; r++) for (let cc = 0; cc < this.cols; cc++) { const cx = GRID_X + cc * CELL, cy = GRID_Y + r * CELL; g.fillRect(cx + 11, cy + 11, 2, 2); }
    g.fillStyle(PAL.night2, 1); for (let cc = 1; cc < this.cols; cc++) g.fillRect(GRID_X + cc * CELL, GRID_Y, 1, h); for (let r = 1; r < this.rows; r++) g.fillRect(GRID_X, GRID_Y + r * CELL, w, 1);
    // corner guards
    for (const [cx, cy] of [[x - 1, y - 1], [x + W - 8, y - 1], [x - 1, y + H - 8], [x + W - 8, y + H - 8]]) { notchRect(g, cx, cy, 9, 9, PAL.ink, 1, 1); g.fillStyle(PAL.gray1, 1).fillRect(cx + 1, cy + 1, 7, 7); g.fillStyle(PAL.gray2, 1).fillRect(cx + 1, cy + 1, 7, 1).fillRect(cx + 1, cy + 1, 1, 7); g.fillStyle(PAL.ink, 1).fillRect(cx + 4, cy + 4, 1, 1); }
  }
  private place(it: Item, x: number, y: number, rot: boolean, animate = true): Placed {
    const [w, h] = this.dimsArr(it, rot); const obj = this.itemBox(it, w, h, CELL); obj.setPosition(GRID_X + x * CELL, GRID_Y + y * CELL);
    const p: Placed = { id: it.id, x, y, rot, obj }; this.placed.push(p); this.mark(p, true);
    // Container hit areas are offset by displayOrigin (w/2, h/2); this tile is drawn from its top-left, so the rect starts at (w/2, h/2).
    obj.setInteractive(new Phaser.Geom.Rectangle(w * CELL / 2, h * CELL / 2, w * CELL, h * CELL), Phaser.Geom.Rectangle.Contains);
    obj.on('pointerup', (ptr: Phaser.Input.Pointer) => {
      if (Math.abs(ptr.downX - ptr.upX) > 10 || Math.abs(ptr.downY - ptr.upY) > 10) return;
      if (!this.placed.includes(p) || (p as any).dragging) return; this.unpack(p);   /* a plain tap takes it out; a drag repositions it */
    });
    /* drag to reposition: the tile's cells are freed while it is in the air, then it snaps to the nearest free footprint or back home */
    this.input.setDraggable(obj); let home = { x: obj.x, y: obj.y };
    obj.on('dragstart', () => { if (!this.placed.includes(p)) return; (p as any).dragging = true; home = { x: obj.x, y: obj.y }; this.mark(p, false); obj.setDepth(50).setAlpha(0.85); });
    obj.on('drag', (_ptr: Phaser.Input.Pointer, dx: number, dy: number) => { if ((p as any).dragging) obj.setPosition(dx, dy); });
    obj.on('dragend', () => {
      if (!(p as any).dragging) return; (p as any).dragging = false; obj.setDepth(0).setAlpha(1);
      const gx = Math.round((obj.x - GRID_X) / CELL), gy = Math.round((obj.y - GRID_Y) / CELL);
      if (this.fits(gx, gy, w, h)) { p.x = gx; p.y = gy; this.mark(p, true); obj.setPosition(GRID_X + gx * CELL, GRID_Y + gy * CELL); }
      else { this.mark(p, true); this.tweens.add({ targets: obj, x: home.x, y: home.y, duration: 160, ease: 'Quad.Out' }); this.cameras.main.shake(40, 0.003); }
      this.refreshWeights();
    });
    if (animate) { obj.setScale(1.15); this.tweens.add({ targets: obj, scaleX: 1, scaleY: 1, duration: 140, ease: 'Back.Out' }); }
    return p;
  }
  private unpack(p: Placed) {
    const it = Data.item(p.id)!;
    /* the essentials are not in the tray, so letting them out of the case would be a one-way trip */
    if (isFixture(it)) { Audio.playSfx('cancel'); toast(this, `${it.name} always comes`, PAL.sun1, 900); return; } this.mark(p, false); this.placed = this.placed.filter(x => x !== p); Audio.playSfx('pop');
    this.tweens.add({ targets: p.obj, y: TRAY_Y + 40, alpha: 0, scaleX: 0.6, scaleY: 0.6, duration: 220, ease: 'Quad.In', onComplete: () => p.obj.destroy() });
    this.setCat(groupOf(it)); this.renderTray(); this.refreshWeights(); toast(this, `${it.name} back on the floor`, PAL.gray2, 700);
  }
  private clearGrid() { for (const p of this.placed) p.obj.destroy(); this.placed = []; this.occ = Array.from({ length: this.rows }, () => Array(this.cols).fill(false)); }

  // ---- surprise me ----
  private surprise() {
    if (this.animating) return;
    const run = getRun(this); const pick = Sim.randomPack((run.seed ?? 1) + (Date.now() % 1000));
    this.clearGrid(); let i = 0; this.animating = true;
    for (const pi of pick) { const it = Data.item(pi.id); if (!it) continue; if (!this.fits(pi.x, pi.y, it.w, it.h)) continue;
      const p = this.place(it, pi.x, pi.y, false, false); const tx = p.obj.x, ty = p.obj.y; p.obj.setPosition(tx, -60).setAlpha(0);
      this.tweens.add({ targets: p.obj, y: ty, alpha: 1, duration: 260, delay: i * 45, ease: 'Bounce.Out' }); i++; }
    this.time.delayedCall(i * 45 + 300, () => { this.animating = false; this.cameras.main.shake(60, 0.004); });
    this.renderTray(); this.refreshWeights(); toast(this, 'Packed by someone who does not care.', PAL.sun2, 1200);
  }

  // ---- weights & hints ----
  private refreshWeights() {
    let lb = 0; const tags = new Set<string>(); let clothes = 0;
    for (const p of this.placed) { const it = Data.item(p.id); if (!it) continue; lb += it.weightLb; it.tags.forEach(t => tags.add(t)); clothes += it.clothesDays ?? 0; }
    const pct = lb / this.maxLb; const gw = this.cols * CELL + 10, bx = GRID_X - 5, by = GRID_Y + this.rows * CELL + 8; const fill = pct > 1 ? PAL.red : pct >= 0.9 ? PAL.sun1 : PAL.sea2;
    /* the luggage scale: an ink tray with tick marks, a banded fill and a lit top */
    const b = this.wBar; b.clear(); notchRect(b, bx, by, gw, 7, PAL.ink, 1, 1); b.fillStyle(PAL.night1, 1).fillRect(bx + 1, by + 1, gw - 2, 5);
    const fw = Math.round(Math.min(1, pct) * (gw - 2)); if (fw > 0) { b.fillStyle(fill, 1).fillRect(bx + 1, by + 1, fw, 5); b.fillStyle(lighter(fill), 1).fillRect(bx + 1, by + 1, fw, 1); b.fillStyle(darker(fill), 1).fillRect(bx + 1, by + 5, fw, 1); }
    b.fillStyle(PAL.ink, 1); for (let k = 1; k < 10; k++) b.fillRect(bx + Math.round(k * gw / 10), by + 1, 1, 2);
    this.wLabel.setText(`${lb.toFixed(1)} / ${this.maxLb} lb${pct > 1 ? ' · OVER THE LIMIT' : pct >= 0.9 ? ' · heavy' : ''}`); this.wLabel.setTint?.(pct > 1 ? PAL.red : pct >= 0.9 ? PAL.sun1 : PAL.gray2);
    const h: string[] = [];
    // one line each, max 40 chars (8 px per char at size 8 on a 340 px screen)
    if (pct >= 0.9) h.push('! heavy bag: back risk, slow travel'); if (!tags.has('work')) h.push('! no laptop: no work, no pay'); if (clothes < 7) h.push(`! ${clothes} days of clothes: laundry often`);
    if (!tags.has('firstaid') && !tags.has('meds')) h.push('! nothing for cuts or fevers'); if (!tags.has('health') && !tags.has('fitness')) h.push('! no health kit: sickness risk');
    if (tags.has('coffee')) h.push('+ coffee mornings'); if (tags.has('switch')) h.push('+ handheld evenings');
    this.hints.setText(h.slice(0, 2).join('\n'));
  }
  private depart() {
    const run = getRun(this); const packed: PackedItem[] = this.placed.map(p => ({ id: p.id, bag: 'checked', x: p.x, y: p.y, rot: p.rot }));
    if (!packed.length) { toast(this, 'You need at least a toothbrush.', PAL.red); return; }
    const hasWork = this.placed.some(p => (Data.item(p.id)?.tags ?? []).some(t => t === 'work' || t === 'essential'));
    if (!hasWork && !this.warnedNoLaptop) { this.warnedNoLaptop = true; toast(this, 'No laptop. No income. Tap DEPART again to go anyway.', PAL.sun1, 2200); return; }
    const hasClothes = this.placed.some(p => (Data.item(p.id)?.clothesDays ?? 0) > 0);
    if (!hasClothes && !this.warnedNoClothes) { this.warnedNoClothes = true; toast(this, 'No clothes. One outfit, dirty every day, mood sinks. Tap DEPART again to go anyway.', PAL.sun1, 2400); return; }
    const res = Sim.setPack(run, packed);
    if (!res.ok) { res.errors.forEach(e => toast(this, e, PAL.red)); this.cameras.main.shake(120, 0.006); return; }
    putRun(this, run); this.cameras.main.fadeOut(250, 0, 0, 0); this.time.delayedCall(260, () => this.scene.start('Route'));
  }
}
export default PackScene;
