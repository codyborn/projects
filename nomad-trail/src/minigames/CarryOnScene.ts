// The handheld console shell (scene key stays 'CarryOn' for the engine). Draws the bezel, screen, D-pad, A/B, START/SELECT,
// boots a cartridge from src/minigames/console/games (carryon | tetris; Drone Run became the standalone Drone side game), and owns the frame, hearts, pause and result.
import Phaser from 'phaser';
import { PAL } from '../core/palette';
import { MINIGAME_KEYS, type ArcadeLevel, type Hazard, type MinigameLaunch } from '../core/types';
import { MinigameFrame, W, H, normalizeLaunch, txt } from './_shared';
import { drawFrame, labelHeight, labelWidth, type Label } from '../ui/theme';
import { Audio } from '../audio/synth';
import { Pad, type PadLayout, type PadKey } from './console/input';
import { CONSOLE_GAMES, isConsoleGameId, type ConsoleGame, type ConsoleGameId, type ConsoleCtx } from './console/games';
import { DEFAULT_LEVEL, validateLevel, trimStamps, generateLevel, generateCourse, hashSeed, paletteFor, levelRng, type LevelFamily } from './carryonLevel';
export { DEFAULT_LEVEL, validateLevel, generateLevel } from './carryonLevel';

const SCREEN = new Phaser.Geom.Rectangle(-4, 150, 368, 320);   // 23 x 20 tiles of 16 px; the 4 px overhang is the wall tiles
const LAYOUT: PadLayout = {
  dpad: { x: 78, y: 556, r: 62 }, a: { x: 298, y: 536, r: 27 }, b: { x: 242, y: 584, r: 27 },
  select: new Phaser.Geom.Rectangle(118, 598, 40, 14), start: new Phaser.Geom.Rectangle(172, 598, 40, 14), screen: SCREEN,
};

const lighterOf = (c: number) => (c === PAL.red ? PAL.sun0 : c === PAL.sun0 ? PAL.sun1 : c);

export interface ConsolePayload { game?: ConsoleGameId; level?: ArcadeLevel; city?: string; cityName?: string; hazard?: Hazard; seed?: number; climate?: string; }

export class CarryOnScene extends Phaser.Scene {
  private frame!: MinigameFrame; private launch!: MinigameLaunch; private pad!: Pad; private cart?: ConsoleGame; private gameId: ConsoleGameId = 'carryon';
  private level!: ArcadeLevel; private cityName = ''; private hazard: Hazard = 'pigeon'; private palette: [number, number, number] = [PAL.night2, PAL.night3, PAL.gray1]; private rng: () => number = Math.random; private family?: LevelFamily; private climate?: string;
  private padG!: Phaser.GameObjects.Graphics; private heartsG!: Phaser.GameObjects.Graphics; private statusT!: Phaser.GameObjects.Text; private pauseT?: Phaser.GameObjects.Text; private ledT = 0; private led!: Phaser.GameObjects.Arc;
  private paused = false; private started = false; private lastPad = ''; private titleCard?: Phaser.GameObjects.Container;

  constructor() { super(MINIGAME_KEYS.carryon); }

  init(data: any) {
    this.launch = normalizeLaunch(data); const raw = (this.launch.payload || {}) as ConsolePayload & Partial<ArcadeLevel>;
    // payload may be a raw ArcadeLevel (harness) or { game, level, city, cityName, hazard, seed, climate } (engine)
    const rawLevel: ArcadeLevel | undefined = Array.isArray((raw as any).tiles) ? (raw as unknown as ArcadeLevel) : (raw.level && Array.isArray(raw.level.tiles) ? raw.level : undefined);
    this.gameId = isConsoleGameId(raw.game) ? raw.game : 'carryon';
    const cityId = raw.city || rawLevel?.city || 'somewhere'; this.cityName = raw.cityName || (rawLevel && rawLevel.city !== 'generic' ? rawLevel.city : '') || cityId;
    this.hazard = raw.hazard || rawLevel?.hazard || 'pigeon'; this.climate = raw.climate;
    const seed = typeof raw.seed === 'number' ? raw.seed : hashSeed(`${cityId}|${this.gameId}`);
    this.rng = levelRng(seed);
    // level: a valid hand-built level is a template for its city; otherwise (or when a seed asks for variety) generate one
    // a hand-built level is used only if it is a full course (has a flag 'F') and validates; otherwise generate a 6 to 8 screen course
    const useTemplate = rawLevel && rawLevel.city !== 'generic' && typeof raw.seed !== 'number' && rawLevel.tiles.some(r => r.includes('F')) && validateLevel(rawLevel).length === 0;
    if (useTemplate) { this.level = trimStamps(rawLevel!, 999); this.family = undefined; }
    else if (this.gameId === 'carryon') { const c = generateCourse(seed, { city: this.cityName, hazard: this.hazard, climate: raw.climate, palette: rawLevel?.palette }); this.level = c; this.family = c.family; }
    else { const g = generateLevel(seed, { city: this.cityName, hazard: this.hazard, climate: raw.climate, palette: rawLevel?.palette }); this.level = g; this.family = g.family; }
    this.palette = (this.level.palette as [number, number, number]) || paletteFor(raw.climate);
    this.paused = false; this.started = false; this.lastPad = ''; this.cart = undefined;
  }

  create() {
    const names: Record<ConsoleGameId, string> = { carryon: 'Coin Collector', tetris: 'Pack-Tris' };
    this.frame = new MinigameFrame(this, this.launch, names[this.gameId]); this.frame.musicLoop = this.gameId === 'tetris' ? 'tetris' : 'action';
    this.drawBezel();
    this.pad = new Pad(this, LAYOUT, (k) => this.onPadPress(k));
    this.padG = this.add.graphics().setDepth(24); this.drawPad();
    // cartridge in
    this.cart = CONSOLE_GAMES[this.gameId]();
    // the screen is its own camera: viewport = the screen, scroll = (screen.x, screen.y) so screen coordinates are identity for non-scrolling
    // cartridges; the platformer moves scrollX. The main camera ignores game objects (depth 2..19) and the screen camera ignores the bezel.
    this.gameCam = this.cameras.add(SCREEN.x, SCREEN.y, SCREEN.width, SCREEN.height); this.gameCam.setScroll(SCREEN.x, SCREEN.y); this.gameCam.setBackgroundColor(PAL.ink);
    // render order: the screen camera first, then the main camera (transparent) on top, so title / pause / result cards cover the screen
    const cams = this.cameras.cameras; cams.splice(cams.indexOf(this.cameras.main), 1); cams.push(this.cameras.main); this.cameras.main.transparent = true;
    const ctx: ConsoleCtx = {
      scene: this, screen: SCREEN, level: this.level, cityName: this.cityName, hazard: this.hazard, palette: this.palette, climate: this.climate, rng: this.rng,
      difficulty: this.launch.difficulty, hard: this.frame.hard, speed: this.frame.speed, depth: 2, camera: this.gameCam,
      setHearts: (n, max) => this.drawHearts(n, max), setStatus: (t) => this.statusT.setText(t), flash: (c, ms = 80) => this.gameCam.flash(ms, (c >> 16) & 255, (c >> 8) & 255, c & 255), shake: (ms = 120, k = 0.004) => this.gameCam.shake(ms, k), sfx: (n) => { try { Audio.playSfx(n as any, 30); } catch { /* audio not unlocked yet */ } },
    };
    this.cart.init(ctx, (r) => { if (!this.frame.active) return; if (r.detail) { const pv = this.launch.preview, d = r.detail; this.launch.preview = res => [d, ...(pv?.(res) ?? [])]; } this.frame.finish(r.score, !!r.failed); });   /* the cartridge's detail line rides on the result card, measured with the rest */
    this.frame.capSec = this.cart.capSec > 0 ? this.cart.capSec : 24 * 3600; this.frame.scoreNow = () => this.cart?.scoreNow() ?? 0;
    this.splitCameras();
    // boot: chime, then the cartridge's title card (name, city, instructions, controls). It waits for START, A, or a tap on the
    // screen; nothing auto-starts and the play cap is not running until then.
    try { Audio.playSfx('chime'); } catch { /* not unlocked */ }
    const card = this.add.container(0, 0).setDepth(940); this.titleCard = card; this.buildTitleCard(card);
    const tap = (p: Phaser.Input.Pointer) => { if (Phaser.Geom.Rectangle.Contains(SCREEN, p.x, p.y)) this.beginPlay(); }; this.input.on('pointerdown', tap); (this as any)._tapToStart = tap;
    /* no frame HUD strip here: the console *is* the frame, and a second title bar above the bezel read as a seam */
    this.frame.setProgress(''); this.frame.setTimer('');
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.cart?.destroy(); this.cart = undefined; try { this.cameras.remove(this.gameCam); } catch { /* */ } });
  }

  private gameCam!: Phaser.Cameras.Scene2D.Camera;
  /** game objects (depth 2..19) render only in the screen camera; everything else only in the main camera */
  private splitCameras() { const mainId = this.cameras.main.id, gameId = this.gameCam.id; for (const o of this.children.list) { const a = o as any; if (typeof a.depth !== 'number' || a.cameraFilter === undefined) continue; const isGame = a.depth >= 2 && a.depth < 20; const want = isGame ? mainId : gameId; if (!(a.cameraFilter & want)) a.cameraFilter |= want; } }
  /** The cartridge's title card, inside the screen: a dialog box with the name, the city, the wrapped instructions, a key / action table
   *  for the controls (the key column fixed, the action wrapping), and the blinking start line. Everything measured, then centred. */
  private buildTitleCard(card: Phaser.GameObjects.Container) {
    const cart = this.cart!; const X = 14, Wd = W - 28, IW = Wd - 28; const objs: { o: Label; h: number; gap: number }[] = [];
    card.add(this.add.rectangle(SCREEN.centerX, SCREEN.centerY, SCREEN.width, SCREEN.height, PAL.ink).setAlpha(0.94));
    const g = this.add.graphics(); card.add(g);
    const put = (o: Label, gap: number) => { (o as any).setOrigin(0.5, 0); objs.push({ o, h: Math.ceil(labelHeight(o)), gap }); card.add(o as any); return o; };
    const name = put(txt(this, W / 2, 0, cart.name, 16, PAL.sun2) as unknown as Label, 0); (name as any).setWordWrapWidth(IW);
    put(txt(this, W / 2, 0, `— ${this.cityName.toUpperCase()} —`, 9, PAL.gray2) as unknown as Label, 4); objs[1].o && (objs[1].o as any).setWordWrapWidth(IW); objs[1].h = Math.ceil(labelHeight(objs[1].o));
    const instr = put(txt(this, W / 2, 0, cart.instructions, 9, PAL.white) as unknown as Label, 10); (instr as any).setWordWrapWidth(IW).setAlign('center'); objs[2].h = Math.ceil(labelHeight(instr));
    /* controls: 'KEY   action' -> a key column and a wrapping action column */
    const rows = cart.controls.map(line => { const m = /^(.+?)\s{2,}(.*)$/.exec(line.trim()); return m ? [m[1], m[2]] : ['', line.trim()]; });
    const keyW = Math.max(...rows.map(r => r[0].length)) * 8 + 10; const ctl: { k: Label; v: Label; h: number }[] = [];
    for (const [k, v] of rows) { const kl = txt(this, 0, 0, k, 9, PAL.sun1, 'left') as unknown as Label, vl = txt(this, 0, 0, v, 9, PAL.gray2, 'left') as unknown as Label; (kl as any).setOrigin(0, 0); (vl as any).setOrigin(0, 0); (vl as any).setWordWrapWidth(IW - keyW); card.add(kl as any); card.add(vl as any); ctl.push({ k: kl, v: vl, h: Math.ceil(Math.max(labelHeight(kl), labelHeight(vl))) }); }
    const go = txt(this, W / 2, 0, 'PRESS START · A · OR TAP THE SCREEN', 9, PAL.neon) as unknown as Label; (go as any).setOrigin(0.5, 0); (go as any).setWordWrapWidth(IW); card.add(go as any);
    const strip = objs[0].h + 12, body = objs.slice(1).reduce((a, b) => a + b.h + b.gap, 0), ctlH = ctl.reduce((a, c) => a + c.h + 4, 0) + 12, goH = Math.ceil(labelHeight(go)) + 14;
    const ph = 3 + strip + 2 + 8 + body + 12 + ctlH + goH + 6, top = Math.round(Math.max(SCREEN.y + 6, SCREEN.centerY - ph / 2));
    drawFrame(g, X, top, Wd, ph, { fill: PAL.night1, border: PAL.gray1, title: strip }); (g as any).__rect = { x: X, y: top, w: Wd, h: ph };
    let y = top + 3 + 6; (name as any).setPosition(W / 2, y); y = top + 3 + strip + 2 + 8;
    for (const b of objs.slice(1)) { y += b.gap; (b.o as any).setPosition(W / 2, y); y += b.h; }
    y += 12; g.fillStyle(PAL.night3).fillRect(X + 14, y - 6, Wd - 28, 1);
    const cx0 = X + 14 + Math.max(0, Math.floor((IW - keyW - Math.max(...ctl.map(c => labelWidth(c.v)))) / 2));
    for (const c of ctl) { (c.k as any).setPosition(cx0, y); (c.v as any).setPosition(cx0 + keyW, y); y += c.h + 4; }
    y += 12; (go as any).setPosition(W / 2, y); this.tweens.add({ targets: go, alpha: 0.35, yoyo: true, repeat: -1, duration: 600, ease: 'Stepped', easeParams: [2] });
  }
  /** The handheld: light gray plastic lit from the top-left, an engraved dark label window carrying the brand, hearts, power LED, the
   *  city and the status, the screen frame, and the speaker slots on the lower body. */
  private drawBezel() {
    const g = this.add.graphics().setDepth(20);
    const body = (y0: number, y1: number) => { g.fillStyle(PAL.gray1).fillRect(0, y0, W, y1 - y0); g.fillStyle(PAL.gray2).fillRect(0, y0, 3, y1 - y0); g.fillStyle(PAL.gray0).fillRect(W - 3, y0, 3, y1 - y0); };
    body(0, SCREEN.y); body(SCREEN.bottom, H); g.fillStyle(PAL.gray2).fillRect(0, 0, W, 2); g.fillStyle(PAL.ink).fillRect(0, H - 3, W, 3); g.fillStyle(PAL.gray0).fillRect(0, H - 6, W, 3);
    for (let y = 8; y < SCREEN.y - 14; y += 4) g.fillStyle(PAL.gray0, 0.25).fillRect(4, y, W - 8, 1);   // fine moulding lines
    // screen frame: dark glass bands with a lit lower lip
    g.fillStyle(PAL.ink).fillRect(0, SCREEN.y - 12, W, 12).fillRect(0, SCREEN.bottom, W, 12); g.fillStyle(PAL.night0).fillRect(0, SCREEN.y - 10, W, 8).fillRect(0, SCREEN.bottom + 2, W, 8);
    g.fillStyle(PAL.gray2).fillRect(0, SCREEN.bottom + 12, W, 1); g.fillStyle(PAL.night2).fillRect(0, SCREEN.y - 10, W, 1);
    // the engraved label window
    const LX = 8, LY = 8, LW = W - 16, LH = 86; g.fillStyle(PAL.gray0).fillRect(LX - 1, LY - 1, LW + 2, LH + 2); g.fillStyle(PAL.gray2).fillRect(LX, LY + LH, LW, 1).fillRect(LX + LW, LY, 1, LH + 1);
    g.fillStyle(PAL.ink).fillRect(LX, LY, LW, LH); g.fillStyle(PAL.night1).fillRect(LX + 2, LY + 2, LW - 4, LH - 4); g.fillStyle(PAL.night2).fillRect(LX + 2, LY + 2, LW - 4, 2);
    (g as any).__rect = { x: LX + 2, y: LY + 2, w: LW - 4, h: LH - 4 };
    const brand = txt(this, 20, 28, 'NOMAD BOY', 12, PAL.sun2, 'left').setDepth(21); const bw = Math.ceil(labelWidth(brand as unknown as Label));
    g.fillStyle(PAL.red).fillRect(20, 40, bw, 2); g.fillStyle(PAL.sky1).fillRect(20, 43, Math.round(bw * 0.66), 2); g.fillStyle(PAL.neon).fillRect(20, 46, Math.round(bw * 0.33), 2);   // the colour stripes under the logo
    this.led = this.add.arc(W - 24, 28, 5, 0, 360, false, PAL.red).setDepth(21); g.fillStyle(PAL.ink).fillCircle(W - 24, 28, 7); txt(this, W - 36, 28, 'PWR', 8, PAL.gray1, 'right').setDepth(21);
    this.heartsG = this.add.graphics().setDepth(21);
    /* the city wraps (never cut) to the room left of the status; the status sits right */
    this.statusT = txt(this, W - 20, 66, '', 10, PAL.sun2, 'right').setDepth(21);
    const city = txt(this, 20, 0, this.cityName.toUpperCase(), 9, PAL.gray2, 'left').setDepth(21) as unknown as Label; (city as any).setOrigin(0, 0); (city as any).setWordWrapWidth(W - 20 - 20 - 96); (city as any).setPosition(20, 58);
    const tag = txt(this, W / 2, SCREEN.bottom + 26, 'HANDHELD · TAKE IT ANYWHERE', 8, PAL.night3).setDepth(21); void tag;
    // speaker slots, lower right, on a slant
    for (let i = 0; i < 6; i++) { const x = W - 74 + i * 9, y = 610 - i * 4; g.fillStyle(PAL.ink).fillRect(x, y, 3, 14); g.fillStyle(PAL.gray2).fillRect(x + 3, y + 1, 1, 13); }
    // START / SELECT pills: dark rubber in an engraved slot, labels under them
    for (const [r, label] of [[LAYOUT.select, 'SELECT'], [LAYOUT.start, 'START']] as [Phaser.Geom.Rectangle, string][]) {
      g.fillStyle(PAL.gray0).fillRoundedRect(r.x - 3, r.y - 3, r.width + 6, r.height + 6, 9); g.fillStyle(PAL.ink).fillRoundedRect(r.x, r.y, r.width, r.height, 7); g.fillStyle(PAL.night3).fillRoundedRect(r.x + 1, r.y + 1, r.width - 2, r.height - 4, 6); g.fillStyle(PAL.gray0).fillRect(r.x + 6, r.y + 2, r.width - 12, 1);
      txt(this, r.centerX + (label === 'START' ? 3 : -3), r.bottom + 13, label, 8, PAL.night2).setDepth(21);   // nudged apart so they never read as one word
    }
  }

  /** D-pad cross + A/B discs, pressed zones lit. Redrawn only when the pad state changes. */
  private drawPad() {
    const g = this.padG; g.clear(); const p = this.pad?.pressed; const L = LAYOUT; const arm = 24, len = 66, cx = L.dpad.x, cy = L.dpad.y;
    const on = (k: PadKey) => !!(p && p[k]);
    // the cross: a recessed well, an ink outline, a dark face lit top-left, each arm sinking 2 px when held
    g.fillStyle(PAL.gray0).fillCircle(cx, cy, 44); g.fillStyle(PAL.gray2, 0.6).fillCircle(cx + 2, cy + 2, 42); g.fillStyle(PAL.gray1).fillCircle(cx, cy, 41);
    g.fillStyle(PAL.ink).fillRect(cx - len / 2 - 2, cy - arm / 2 - 2, len + 4, arm + 8).fillRect(cx - arm / 2 - 2, cy - len / 2 - 2, arm + 4, len + 8);
    g.fillStyle(PAL.night0).fillRect(cx - len / 2, cy - arm / 2 + 4, len, arm).fillRect(cx - arm / 2, cy - len / 2 + 4, arm, len);   // the side of the cross
    const arm1 = (k: PadKey, x: number, y: number, w: number, h: number) => { const d = on(k) ? 3 : 0; g.fillStyle(on(k) ? PAL.night3 : PAL.night1).fillRect(x, y + d, w, h); g.fillStyle(on(k) ? PAL.night2 : PAL.night3).fillRect(x, y + d, w, 2); };
    arm1('left', cx - len / 2, cy - arm / 2, len / 2 - arm / 2, arm); arm1('right', cx + arm / 2, cy - arm / 2, len / 2 - arm / 2, arm);
    arm1('up', cx - arm / 2, cy - len / 2, arm, len / 2 - arm / 2); arm1('down', cx - arm / 2, cy + arm / 2, arm, len / 2 - arm / 2);
    g.fillStyle(PAL.night1).fillRect(cx - arm / 2, cy - arm / 2, arm, arm); g.fillStyle(PAL.night0).fillCircle(cx, cy + 1, 6); g.fillStyle(PAL.night2).fillCircle(cx, cy, 5);
    g.fillStyle(PAL.night3).fillRect(cx - len / 2, cy - arm / 2, 2, arm).fillRect(cx - arm / 2, cy - len / 2, 2, len / 2 - arm / 2);   // lit left edges
    // arrows embossed on each arm
    const ar = (k: PadKey) => (on(k) ? PAL.gray2 : PAL.gray0); const o = (k: PadKey) => (on(k) ? 3 : 0);
    g.fillStyle(ar('left')).fillTriangle(cx - 26, cy + o('left'), cx - 18, cy - 5 + o('left'), cx - 18, cy + 5 + o('left')); g.fillStyle(ar('right')).fillTriangle(cx + 26, cy + o('right'), cx + 18, cy - 5 + o('right'), cx + 18, cy + 5 + o('right'));
    g.fillStyle(ar('up')).fillTriangle(cx, cy - 26 + o('up'), cx - 5, cy - 18 + o('up'), cx + 5, cy - 18 + o('up')); g.fillStyle(ar('down')).fillTriangle(cx, cy + 26 + o('down'), cx - 5, cy + 18 + o('down'), cx + 5, cy + 18 + o('down'));
    // A / B: a recessed ring, a thick dark base, a lit face and a glint; a pressed button sinks onto its base
    for (const [k, c, col] of [['a', L.a, PAL.red], ['b', L.b, PAL.sun0]] as [PadKey, { x: number; y: number; r: number }, number][]) {
      const d = on(k) ? 3 : 0; g.fillStyle(PAL.gray0).fillCircle(c.x, c.y + 2, c.r + 5); g.fillStyle(PAL.gray2, 0.7).fillCircle(c.x + 2, c.y + 4, c.r + 3); g.fillStyle(PAL.gray0).fillCircle(c.x, c.y + 2, c.r + 3);
      g.fillStyle(PAL.ink).fillCircle(c.x, c.y + 4, c.r); g.fillStyle(PAL.dusk1).fillCircle(c.x, c.y + 4, c.r - 2);
      g.fillStyle(PAL.ink).fillCircle(c.x, c.y + d, c.r); g.fillStyle(on(k) ? PAL.pink : col).fillCircle(c.x, c.y + d, c.r - 2); g.fillStyle(on(k) ? PAL.sun3 : lighterOf(col)).fillCircle(c.x - 5, c.y - 6 + d, 7); g.fillStyle(PAL.white).fillRect(c.x - 9, c.y - 11 + d, 4, 3);
    }
    if (!this.children.getByName('lblA')) { txt(this, L.a.x, L.a.y + L.a.r + 16, 'A', 10, PAL.night2).setDepth(25).setName('lblA'); txt(this, L.b.x, L.b.y + L.b.r + 16, 'B', 10, PAL.night2).setDepth(25).setName('lblB'); }
  }
  private drawHearts(n: number, max: number) { const g = this.heartsG; g.clear(); for (let i = 0; i < max; i++) { const x = W / 2 + 14 + i * 16, y = 30; g.fillStyle(PAL.ink).fillRect(x - 7, y - 4, 14, 12); g.fillStyle(i < n ? PAL.red : PAL.night3).fillRect(x - 5, y - 3, 4, 3).fillRect(x + 1, y - 3, 4, 3).fillRect(x - 6, y, 12, 3).fillRect(x - 4, y + 3, 8, 2).fillRect(x - 2, y + 5, 4, 2); } }
  private onPadPress(k: PadKey) {
    if ((k === 'start' || k === 'a') && (this.frame as any).continueHandler) { (this.frame as any).continueHandler(); return; }   // result card: START / A = CONTINUE
    if ((k === 'start' || k === 'a') && !this.started && this.titleCard) { this.beginPlay(); return; }
    if (k === 'start' && this.started && this.frame.active) { this.paused = !this.paused; if (this.paused) { this.frame.pauseCap(); this.pauseT = txt(this, SCREEN.centerX, SCREEN.centerY, 'PAUSED', 24, PAL.white).setDepth(930); (this as any)._pauseBg = this.add.rectangle(SCREEN.centerX, SCREEN.centerY, SCREEN.width, SCREEN.height, PAL.ink, 0.6).setDepth(929); } else { this.frame.resumeCap(); this.pauseT?.destroy(); (this as any)._pauseBg?.destroy(); } }
    if (k === 'a' || k === 'b') { try { Audio.playSfx('blip'); } catch { /* */ } }
  }

  /** Title card dismissed by the player: start the play clock and hand the pad to the cartridge. */
  private beginPlay() {
    if (this.started || !this.titleCard) return; this.titleCard.destroy(); this.titleCard = undefined;
    const tap = (this as any)._tapToStart; if (tap) this.input.off('pointerdown', tap);
    try { Audio.playSfx('confirm'); } catch { /* */ }
    this.started = true; this.frame.beginPlay();
  }
  update(_t: number, dtMs: number) {
    this.frame.update(dtMs); this.pad.update();
    this.splitCameras();   // anything a cartridge spawned since last frame renders only through the screen camera
    const sig = JSON.stringify(this.pad.pressed); if (sig !== this.lastPad) { this.lastPad = sig; this.drawPad(); }
    this.ledT += dtMs; this.led.setFillStyle(this.paused ? PAL.sun2 : (Math.sin(this.ledT / 400) > -0.5 ? PAL.red : PAL.dusk1));
    if (!this.started || !this.frame.active || this.paused || !this.cart) return;
    this.cart.update(Math.min(0.05, dtMs / 1000), this.pad);
    this.frame.setTimer(this.cart.capSec > 0 && !this.cart.timerBar ? `${Math.max(0, Math.ceil(this.frame.remaining))}s` : '');
  }
}
