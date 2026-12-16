import Phaser from 'phaser';
import { Audio } from '../audio/synth';
import { PAL } from '../core/palette';
import { MINIGAME_KEYS, type MinigameLaunch } from '../core/types';
import { makeRng, hash32, type Rng } from '../core/sim/rng';
import { MinigameFrame, W, H, normalizeLaunch, panel } from './_shared';
import { txt, drawFrame, notchRect, tagRect, lighter, darker, labelHeight, labelSize, pixMetrics, type Label } from '../ui/theme';
/** Cap height of a label's last line plus the lines above it: caps are 9 rows in 'pix7', 7 in 'pix' (the cell below is descender room). */
const inkH = (l: any) => { const m = pixMetrics(labelSize(l)), n = Math.max(1, Math.round(labelHeight(l) / m.lineH)); return (n - 1) * m.lineH + (m.key === 'pix7' ? 9 : 7) * m.scale; };
/** Centre a label's capitals on cy (top origin), so text sits mid-plate instead of riding high on its line gap. */
const vmid = <T,>(l: T, cy: number): T => { const o = l as any; o.setOrigin(o.originX, 0); o.y = Math.round(cy - inkH(o) / 2); return l; };
const clampI = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
import { Button } from '../ui/Button';
import { buildCasinoArt, WHEEL_R } from './casino/art';
import { WHEEL, pocketColor, spinWheel, rouletteNet, CHIP_SIZES, type RouletteBet, type RouletteBetKind, REEL, PULL_COST, pullReels, slotReturn, PAYTABLE_LINES, MAX_ROUNDS, scoreFor, type Symbol } from './casino/tables';

/** A casino in any town that has one, stumbled on while exploring or walked into on purpose: a neon floor with two tables. ROULETTE (European wheel; red/black, odd/even, one number;
 *  chips $25/$50/$100) and SLOTS (three reels, $25 a pull). You gamble the run's actual bankroll (payload.money). The session ends on
 *  WALK AWAY, a bust, or 12 rounds; the frame gets score 50 + net/20 and `resultExtra.money = net` (signed dollars).
 *  Harness hooks: bet(kind, number?), setChip(i), spin(), pull(), tab('roulette'|'slots'), walkAway(). */
export class CasinoScene extends Phaser.Scene {
  private frame!: MinigameFrame; private launch!: MinigameLaunch; private rng!: Rng;
  private start = 0; private bank = 0; private rounds = 0; private ended = false; private busy = false;
  private table: 'roulette' | 'slots' = 'roulette'; private layer!: Phaser.GameObjects.Container;
  private bankLbl?: Label; private roundLbl?: Label; private msg?: Label; private tabs: { b: Button; id: 'roulette' | 'slots' }[] = [];
  // roulette
  private bets: RouletteBet[] = []; private chip = 1; private pick = 17; private wheelG?: Phaser.GameObjects.Graphics; private ballG?: Phaser.GameObjects.Graphics; private ballA = 0; private wheelA = 0;
  private betLbls: Partial<Record<RouletteBetKind, Label>> = {}; private chipRects: Button[] = []; private chipSel?: Phaser.GameObjects.Graphics; private wheelImg?: Phaser.GameObjects.Image; private ballImg?: Phaser.GameObjects.Image; private numLbl?: Label; private lastLbl?: Label; private history: number[] = [];
  // slots
  private reelImgs: Phaser.GameObjects.Image[][] = []; private reelPos = [0, 0, 0];
  constructor() { super(MINIGAME_KEYS.casino); }
  init(data: any) {
    this.launch = normalizeLaunch(data); const p = this.launch.payload || {};
    this.start = Math.max(0, Math.round(Number(p.money) || 500)); this.bank = this.start; this.rounds = 0; this.ended = false; this.busy = false;
    this.rng = makeRng(hash32(Number(p.seed) || 1, this.start)); this.table = 'roulette'; this.bets = []; this.chip = 1; this.pick = 17; this.history = []; this.tabs = []; this.betLbls = {}; this.chipRects = []; this.reelImgs = []; this.reelPos = [0, 0, 0];
  }
  create() {
    const city = String(this.launch.payload?.cityName ?? 'Las Vegas');
    this.frame = new MinigameFrame(this, this.launch, `${city} casino`); this.cameras.main.setBackgroundColor(PAL.night0);
    this.frame.capSec = 100000; this.frame.scoreNow = () => scoreFor(this.bank - this.start);
    this.buildSymbols(); this.buildFloor(); this.frame.hud();
    this.frame.intro(`A casino in ${city}. You are playing with your own $${this.start}. Walk away whenever you like.`, () => this.setMsg('Place a bet.'), { height: 300, hero: { key: 'cs_seven', scale: 3 } });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.tabs = []; this.reelImgs = []; });
  }
  update(_t: number, dt: number) { this.frame.update(dt); }

  // ---------- floor ----------
  private buildFloor() {
    buildCasinoArt(this);
    // the floor: dark carpet with a diamond pattern, a neon strip, a row of machines along the back wall
    const g = this.add.graphics().setDepth(0); g.fillStyle(PAL.night1); g.fillRect(0, 24, W, H);
    for (let y = 36; y < H; y += 24) for (let x = (y / 24) % 2 ? 12 : 0; x < W; x += 24) { g.fillStyle(PAL.dusk0).fillRect(x + 2, y, 2, 2).fillRect(x, y + 2, 6, 2).fillRect(x + 2, y + 4, 2, 2); }
    g.fillStyle(PAL.pink).fillRect(0, 26, W, 2); g.fillStyle(PAL.neon).fillRect(0, 30, W, 1);
    g.fillStyle(PAL.night0).fillRect(0, 486, W, 80); g.fillStyle(PAL.dusk1).fillRect(0, 486, W, 2); g.fillStyle(PAL.night2).fillRect(0, 560, W, 6);
    for (let i = 0; i < 4; i++) this.add.image(26 + i * 92, 560, 'cs_machine').setOrigin(0, 1).setDepth(0).setAlpha(0.85);
    // the bankroll plate
    const bg = this.add.graphics().setDepth(4); drawFrame(bg, 8, 33, W - 16, 30, { fill: PAL.night0, border: PAL.dusk2, rivets: false }); tagRect(bg, 8, 33, W - 16, 30);
    this.bankLbl = vmid(txt(this, 18, 48, `$${this.bank}`, 16, PAL.sun2, { align: 'left' }).setOrigin(0, 0.5).setDepth(5), 48);
    this.roundLbl = vmid(txt(this, W - 18, 48, `round 1 / ${MAX_ROUNDS}`, 9, PAL.gray2, { align: 'right' }).setOrigin(1, 0.5).setDepth(5), 48);
    this.drawTabs();
    // the dealer's message, on its own plate
    const mg = this.add.graphics().setDepth(5); drawFrame(mg, 16, 432, W - 32, 46, { fill: PAL.night2, border: PAL.gray1, rivets: false }); tagRect(mg, 16, 432, W - 32, 46);
    this.msg = txt(this, W / 2, 455, '', 9, PAL.gray2, { align: 'center', wrap: W - 52 }).setOrigin(0.5).setDepth(6);
    new Button(this, W / 2, 604, 'WALK AWAY', () => this.walkAway(), { w: 200, h: 46, size: 12, fill: PAL.dusk1 }).setDepth(6);
    this.layer = this.add.container(0, 0).setDepth(4); this.tab('roulette');
  }
  /** The two table tabs: the open one is lit. Rebuilt on every switch. */
  private drawTabs() {
    this.tabs.forEach(t => t.b.destroy());
    this.tabs = (['roulette', 'slots'] as const).map((id, i) => ({ id, b: new Button(this, 92 + i * 176, 88, id.toUpperCase(), () => this.tab(id), { w: 166, h: 44, size: 10, fill: id === this.table ? PAL.dusk2 : PAL.night3, textColor: id === this.table ? PAL.white : PAL.gray2, sfx: null }).setDepth(5) }));
  }
  private setMsg(s: string, color: number = PAL.gray2) { this.msg?.setText(s); this.msg?.setTint?.(color); }
  private refreshBank() { this.bankLbl?.setText(`$${this.bank}`); this.roundLbl?.setText(`round ${Math.min(MAX_ROUNDS, this.rounds + 1)} / ${MAX_ROUNDS}`); }
  /** Switch tables (not while a spin or pull is running). */
  tab(id: 'roulette' | 'slots') {
    if (this.busy || this.ended) return; this.table = id; this.bets = []; this.layer.removeAll(true); this.betLbls = {}; this.chipRects = []; this.reelImgs = []; this.wheelG = undefined; this.ballG = undefined; this.wheelImg = undefined; this.ballImg = undefined; this.chipSel = undefined; this.numLbl = undefined;
    this.drawTabs();
    if (id === 'roulette') this.buildRoulette(); else this.buildSlots();
    this.setMsg(id === 'roulette' ? 'Tap the felt to place chips, then SPIN.' : `$${PULL_COST} a pull. Three of a kind pays.`);
  }

  // ---------- roulette ----------
  /** put an object on the table layer (cleared when switching tables) */
  private L<T extends Phaser.GameObjects.GameObject>(o: T): T { this.layer.add(o); return o; }
  private static readonly WX = 86; private static readonly WY = 190;
  private buildRoulette() {
    const cx = CasinoScene.WX, cy = CasinoScene.WY;
    this.wheelImg = this.L(new Phaser.GameObjects.Image(this, cx, cy, 'cs_wheel')); this.ballImg = this.L(new Phaser.GameObjects.Image(this, cx, cy, 'cs_ball')); this.drawWheel(cx, cy, WHEEL_R);
    // felt with bet spots to the right of the wheel: green baize, a gold rail, each spot a painted box
    const fx = 160, fy = 112, fw = W - 8 - fx, fh = 156;
    const fg = this.L(this.make.graphics({})); drawFrame(fg, fx, fy, fw, fh, { fill: PAL.grass0, border: PAL.sun1 }); tagRect(fg, fx, fy, fw, fh);
    for (let y = fy + 6; y < fy + fh - 6; y += 4) for (let x = fx + 6 + ((y >> 2) % 2) * 2; x < fx + fw - 6; x += 4) fg.fillStyle(PAL.grass1, 0.35).fillRect(x, y, 1, 1);   // baize nap
    const spot = (kind: RouletteBetKind, x: number, y: number, w: number, h: number, fill: number, label: string) => {
      notchRect(fg, x - w / 2, y - h / 2, w, h, PAL.ink, 1, 2); notchRect(fg, x - w / 2 + 1, y - h / 2 + 1, w - 2, h - 2, PAL.sun2, 1, 1); fg.fillStyle(fill).fillRect(x - w / 2 + 2, y - h / 2 + 2, w - 4, h - 4); fg.fillStyle(lighter(fill)).fillRect(x - w / 2 + 2, y - h / 2 + 2, w - 4, 1); fg.fillStyle(darker(fill)).fillRect(x - w / 2 + 2, y + h / 2 - 3, w - 4, 1);
      const r = this.L(new Phaser.GameObjects.Zone(this, x, y, w, h)); r.setInteractive({ useHandCursor: true }); r.on('pointerdown', () => kind === 'number' ? this.openGrid() : this.bet(kind));
      const l = this.L(txt(this, x, y - 7, label, 9, kind === 'black' ? PAL.gray2 : PAL.white, { align: 'center', wrap: w - 10 }).setOrigin(0.5)); if (kind === 'number') this.numLbl = l;
      this.betLbls[kind] = this.L(txt(this, x, y + 9, '', 8, PAL.sun2, { align: 'center' }).setOrigin(0.5));
    };
    const c1 = fx + 8 + 41, c2 = fx + fw - 8 - 41;
    spot('red', c1, fy + 30, 82, 44, PAL.red, 'RED'); spot('black', c2, fy + 30, 82, 44, PAL.ink, 'BLACK'); spot('odd', c1, fy + 79, 82, 44, PAL.grass1, 'ODD'); spot('even', c2, fy + 79, 82, 44, PAL.grass1, 'EVEN');
    spot('number', (c1 + c2) / 2, fy + 128, c2 - c1 + 82, 44, PAL.night3, `NUMBER ${this.pick}  ·  35:1`);
    // chips (a chip button per size, the selected one framed) and CLEAR
    this.chipSel = this.L(this.make.graphics({}));
    CHIP_SIZES.forEach((c, i) => { const x = 49 + i * 90; const b = this.L(new Button(this, x, 304, `$${c}`, () => this.setChip(i), { w: 86, h: 46, size: 9, iconKey: `cs_chip${i}`, iconScale: 2, fill: PAL.night3, sfx: 'tap' })); this.chipRects.push(b); });
    this.L(new Button(this, 315, 304, 'CLEAR', () => { if (!this.busy) { this.bets = []; this.refreshBets(); } }, { w: 78, h: 46, size: 9, fill: PAL.dusk0 }));
    this.setChip(this.chip);
    // history + spin
    const hg = this.L(this.make.graphics({})); drawFrame(hg, 16, 334, W - 32, 26, { fill: PAL.night0, border: PAL.night3, rivets: false, shadow: false }); tagRect(hg, 16, 334, W - 32, 26);
    this.lastLbl = this.L(txt(this, W / 2, 347, this.history.length ? 'last: ' + this.history.slice(-8).join('  ') : 'no spins yet', 8, PAL.gray2, { align: 'center' }).setOrigin(0.5));
    this.L(new Button(this, W / 2, 394, 'SPIN', () => this.spin(), { w: 200, h: 48, size: 16, fill: PAL.sun0, sfx: null }));
    this.refreshBets();
  }
  private drawWheel(cx: number, cy: number, R: number) {
    this.wheelImg?.setRotation(this.wheelA);
    this.ballImg?.setPosition(Math.round(cx + Math.cos(this.ballA) * (R - 12)), Math.round(cy + Math.sin(this.ballA) * (R - 12)));
  }
  private refreshBets() {
    (Object.keys(this.betLbls) as RouletteBetKind[]).forEach(k => { const sum = this.bets.filter(b => b.kind === k).reduce((a, b) => a + b.amount, 0); this.betLbls[k]?.setText(sum ? `$${sum}` : ''); });
    const total = this.bets.reduce((a, b) => a + b.amount, 0); if (total) this.setMsg(`$${total} on the felt. SPIN when ready.`);
  }
  /** Chip size index into CHIP_SIZES. */
  setChip(i: number) {
    this.chip = Math.max(0, Math.min(CHIP_SIZES.length - 1, i)); const g = this.chipSel; if (!g) return; g.clear();
    const b = this.chipRects[this.chip]; if (!b) return; const x = b.x - 45, y = 304 - 25;
    g.lineStyle(2, PAL.sun2, 1).strokeRect(x, y, 90, 52); g.fillStyle(PAL.ink).fillRect(b.x - 5, y - 7, 11, 2); g.fillStyle(PAL.sun2).fillRect(b.x - 4, y - 6, 9, 1).fillRect(b.x - 3, y - 5, 7, 1).fillRect(b.x - 2, y - 4, 5, 1).fillRect(b.x - 1, y - 3, 3, 1);   // a stepped caret, clear of the felt
  }
  /** Place one chip of the current size on a spot (number bets use the picked number). Refused when it exceeds the bankroll. */
  bet(kind: RouletteBetKind, number?: number) {
    if (this.busy || this.ended || this.table !== 'roulette') return;
    const amt = CHIP_SIZES[this.chip]; const staked = this.bets.reduce((a, b) => a + b.amount, 0);
    if (staked + amt > this.bank) { this.setMsg('Not enough in the bankroll for that chip.', PAL.pink); this.frame.shake(80, 0.003); return; }
    if (number !== undefined) this.pick = number;
    this.bets.push({ kind, amount: amt, number: kind === 'number' ? this.pick : undefined }); this.refreshBets();
  }
  private openGrid() {
    if (this.busy || this.ended) return;
    const objs: Phaser.GameObjects.GameObject[] = []; const bg = this.add.rectangle(W / 2, H / 2, W, H, PAL.night0, 0.8).setDepth(30).setInteractive(); objs.push(bg);
    objs.push(panel(this, 14, 126, W - 28, 364, PAL.night2, PAL.gray1, PAL.ink, 26).setDepth(31)); objs.push(txt(this, W / 2, 142, 'PICK A NUMBER', 10, PAL.sun2, { align: 'center' }).setOrigin(0.5).setDepth(32));
    const close = () => objs.forEach(o => o.destroy());
    const cg = this.add.graphics().setDepth(32); objs.push(cg);
    for (let n = 0; n <= 36; n++) { const col = n === 0 ? 2.5 : (n - 1) % 6, row = n === 0 ? 0 : 1 + Math.floor((n - 1) / 6); const x = Math.round(W / 2 - 115 + col * 46), y = 184 + row * 44; const c = pocketColor(n);
      const fill = c === 'green' ? PAL.grass1 : c === 'red' ? PAL.red : PAL.night0; const w = n === 0 ? 88 : 42;
      notchRect(cg, x - w / 2, y - 21, w, 42, PAL.ink, 1, 2); cg.fillStyle(fill).fillRect(x - w / 2 + 1, y - 20, w - 2, 40); cg.fillStyle(lighter(fill)).fillRect(x - w / 2 + 2, y - 20, w - 4, 2); cg.fillStyle(darker(fill)).fillRect(x - w / 2 + 2, y + 16, w - 4, 3);
      const r = this.add.zone(x, y, w, 44).setDepth(33).setInteractive({ useHandCursor: true }); objs.push(r);
      objs.push(txt(this, x, y - 1, String(n), 10, PAL.white, { align: 'center' }).setOrigin(0.5).setDepth(33));
      r.on('pointerdown', () => { close(); this.bet('number', n); this.relabelNumber(); }); }
    bg.once('pointerdown', close);
  }
  private relabelNumber() { this.numLbl?.setText(`NUMBER ${this.pick}  ·  35:1`); }
  /** Spin the wheel with the current bets; settles the round. */
  spin() {
    if (this.busy || this.ended || this.table !== 'roulette') return;
    if (!this.bets.length) { this.setMsg('Put a chip down first.', PAL.pink); return; }
    this.busy = true; const staked = this.bets.reduce((a, b) => a + b.amount, 0); this.bank -= staked; this.refreshBank();
    const idx = spinWheel(this.rng); const n = WHEEL[idx]; const step = (Math.PI * 2) / WHEEL.length;
    const cx = CasinoScene.WX, cy = CasinoScene.WY, R = WHEEL_R; const turns = 3; const target = (idx + 0.5) * step;   // the wheel makes whole turns and rests unrotated (crisp pixels); the ball settles on pocket idx
    const a0 = 0; const ballTurns = 5; const b0 = this.ballA; const db = (((target - b0) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    this.tweens.addCounter({ from: 0, to: 1, duration: 2200, ease: 'Cubic.Out', onUpdate: tw => { const t = tw.getValue() ?? 0; if (t < 0.9) Audio.playSfx('wheel', 140 + t * 400); this.wheelA = a0 + t * turns * Math.PI * 2; this.ballA = b0 - t * ballTurns * Math.PI * 2 + t * db; this.drawWheel(cx, cy, R); },
      onComplete: () => { this.wheelA = 0; this.ballA = target; this.drawWheel(cx, cy, R); this.settleRoulette(n, staked); } });
    this.setMsg('No more bets.');
  }
  private settleRoulette(n: number, staked: number) {
    const net = rouletteNet(this.bets, n); const back = net + staked; this.bank += back; this.history.push(n); this.lastLbl?.setText('last: ' + this.history.slice(-8).join('  '));
    const c = pocketColor(n); const name = `${n} ${c.toUpperCase()}`;
    if (net > 0) { Audio.playSfx(net >= 500 ? 'jackpot' : 'cash'); this.setMsg(`${name}. You win $${net}.`, PAL.neon); this.frame.pulse(PAL.sun2, 260); }
    else if (net === 0) this.setMsg(`${name}. Push.`); else { Audio.playSfx('cancel'); this.setMsg(`${name}. The house takes $${-net}.`, PAL.pink); this.frame.shake(120, 0.004); }
    this.bets = []; this.refreshBets(); this.endRound();
  }

  // ---------- slots ----------
  private buildSymbols() { /* the symbols are built with the rest of the casino art (casino/art.ts) */ }
  private buildSlots() {
    // the cabinet: a marquee with chasing bulbs, three reel windows, a payline, the paytable plate
    const cg = this.L(this.make.graphics({})); const x0 = 20, y0 = 112, cw = W - 40, ch = 296;
    drawFrame(cg, x0, y0, cw, ch, { fill: PAL.dusk1, border: PAL.dusk3, title: 26, strip: PAL.dusk0 }); tagRect(cg, x0, y0, cw, ch);
    const sy = y0 + 3 + 13; const title = this.L(vmid(txt(this, W / 2, sy, 'NOMAD SLOTS', 12, PAL.sun2, { align: 'center' }).setOrigin(0.5), sy)); const tw = Math.ceil(title.width * ((title as any).scaleX ?? 1)) / 2 + 8;
    for (const side of [-1, 1]) for (let i = 0; i < 9; i++) { const bx = Math.round(W / 2 + side * (tw + 4 + i * 8)); if (bx < x0 + 10 || bx > x0 + cw - 10) continue; cg.fillStyle(PAL.ink).fillRect(bx - 2, sy - 2, 4, 4); cg.fillStyle((i + (side > 0 ? 1 : 0)) % 2 ? PAL.sun2 : PAL.sun0).fillRect(bx - 1, sy - 1, 2, 2); }   // chasing bulbs either side of the title
    this.reelImgs = [0, 1, 2].map(r => {
      const x = 90 + r * 90; cg.fillStyle(PAL.ink).fillRect(x - 38, 150, 76, 124); cg.fillStyle(PAL.gray1).fillRect(x - 37, 151, 74, 122); cg.fillStyle(PAL.white).fillRect(x - 35, 153, 70, 118);
      cg.fillStyle(PAL.gray2).fillRect(x - 35, 153, 70, 14).fillRect(x - 35, 257, 70, 14);   // the curve of the drum, top and bottom
      return [-1, 0, 1].map(k => { const img = this.L(new Phaser.GameObjects.Image(this, x, 212 + k * 50, 'cs_' + REEL[(this.reelPos[r] + k + REEL.length) % REEL.length])); img.setScale(3); this.clipReel(img); return img; });
    });
    const pl = this.L(this.make.graphics({})); pl.fillStyle(PAL.red).fillRect(x0 + 8, 211, cw - 16, 2); pl.fillStyle(PAL.red).fillTriangle(x0 + 6, 206, x0 + 6, 218, x0 + 12, 212).fillTriangle(x0 + cw - 6, 206, x0 + cw - 6, 218, x0 + cw - 12, 212);
    const pt = this.L(this.make.graphics({})); const py = 286, phh = PAYTABLE_LINES.length * 14 + 12; drawFrame(pt, x0 + 8, py, cw - 16, phh, { fill: PAL.night0, border: PAL.sun1, rivets: false, shadow: false }); tagRect(pt, x0 + 8, py, cw - 16, phh);
    PAYTABLE_LINES.forEach((line, i) => this.L(txt(this, W / 2, py + 13 + i * 14, line, 8, PAL.sun3, { align: 'center' }).setOrigin(0.5)));
    this.L(new Button(this, W / 2, 380, `PULL  $${PULL_COST}`, () => this.pull(), { w: 200, h: 48, size: 14, fill: PAL.sun0, sfx: null }));
  }
  private setReel(r: number, pos: number) { this.reelPos[r] = ((pos % REEL.length) + REEL.length) % REEL.length; this.reelImgs[r]?.forEach((img, i) => { img.setTexture('cs_' + REEL[(this.reelPos[r] + (i - 1) + REEL.length) % REEL.length]); this.clipReel(img); }); }
  /** Crop a reel symbol to its window (y 153..271): geometry masks do nothing under WebGL in Phaser 4, a crop does. */
  private clipReel(img: Phaser.GameObjects.Image) { const s = 3, fw = img.frame.width, fh = img.frame.height, top = img.y - fh * s / 2; const a = clampI(Math.ceil((153 - top) / s), 0, fh), b = clampI(Math.floor((271 - top) / s), 0, fh); img.setCrop(0, a, fw, Math.max(0, b - a)); }
  /** One pull of the slots. */
  pull() {
    if (this.busy || this.ended || this.table !== 'slots') return;
    if (this.bank < PULL_COST) { this.setMsg('Not enough for a pull.', PAL.pink); return; }
    this.busy = true; this.bank -= PULL_COST; this.refreshBank(); this.setMsg('...');
    const stops = pullReels(this.rng); let done = 0;
    stops.forEach((stop, r) => {
      const from = this.reelPos[r]; const spins = REEL.length * (2 + r) + ((stop - from + REEL.length) % REEL.length);
      this.tweens.addCounter({ from: 0, to: spins, duration: 900 + r * 350, ease: 'Cubic.Out', onUpdate: tw => this.setReel(r, from + Math.floor(tw.getValue() ?? 0)), onComplete: () => { this.setReel(r, stop); if (++done === 3) this.settleSlots(stops.map(s => REEL[s]) as [Symbol, Symbol, Symbol]); } });
    });
  }
  private settleSlots(syms: [Symbol, Symbol, Symbol]) {
    const back = slotReturn(syms); this.bank += back; const net = back - PULL_COST;
    if (back > PULL_COST) { Audio.playSfx(back >= PULL_COST * 15 ? 'jackpot' : 'cash'); this.setMsg(`${syms.map(s => s.toUpperCase()).join(' · ')}  ·  +$${net}`, PAL.neon); this.frame.pulse(PAL.sun2, 260); this.frame.shake(100, 0.003); }
    else if (back === PULL_COST) this.setMsg('Two cherries. Stake back.'); else this.setMsg(`${syms.map(s => s.toUpperCase()).join(' · ')}. Nothing.`, PAL.gray1);
    this.endRound();
  }

  // ---------- session ----------
  private endRound() {
    this.rounds += 1; this.busy = false; this.refreshBank();
    if (this.bank <= 0) { this.finishSession('bust'); return; }
    if (this.rounds >= MAX_ROUNDS) { this.finishSession('closing'); return; }
    if (this.table === 'roulette' && this.bank < CHIP_SIZES[0]) { this.finishSession('bust'); return; }
  }
  /** Leave the table with what you have. */
  walkAway() { if (this.busy || this.ended) return; this.finishSession('walk'); }
  private finishSession(why: 'bust' | 'closing' | 'walk') {
    if (this.ended) return; this.ended = true; const net = this.bank - this.start;
    this.frame.resultExtra = { money: net };
    const line = why === 'bust' ? 'Bust. The floor manager is very kind about it.' : why === 'closing' ? 'Twelve rounds. The dealer taps the table.' : net >= 0 ? 'You walk away up. Almost nobody does.' : 'You walk away. Wise.';
    this.setMsg(line, why === 'bust' ? PAL.pink : PAL.gray2);
    this.time.delayedCall(900, () => this.frame.finish(scoreFor(net), why === 'bust'));
  }
}
