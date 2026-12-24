import Phaser from 'phaser';
import { pressedHere } from '../ui/tap';
import { Audio, cityLoop } from '../audio/synth';
import type { Leg } from '../core/types';
import { PAL, txt, rect, MONTHS, fitLabel, labelHeight, labelWidth, notchRect, tagRect, measureText } from '../ui/theme';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';
import { Hud } from '../ui/hud';
import { toast } from '../ui/Toast';
import { Sim, Data, getRun, putRun, packParts } from '../ui/simBridge';
import { drawGlobe, DEFAULT_TILT, type GlobeApi } from '../art/globe';
import STRINGS from '../data/strings.json';
const STR = STRINGS.route;
const tplS = (t: string, v: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? `{${k}}`));
const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
/** Route: pixel globe centered on the current city, cards for the available next legs. */
export class RouteScene extends Phaser.Scene {
  static KEY = 'Route'; private hud!: Hud;
  constructor() { super(RouteScene.KEY); }
  private preview = false;
  create(data: { preview?: boolean } = {}) {
    /* Phaser hands create() the LAST start data when start() / restart() passes none, so after a look at City > MAP
       ({ preview: true }) every later MOVE ON / Pack / Continue opened a preview: no GO plates, and rows that ignore taps.
       Consume the flag so only the caller that asks for a preview gets one. */
    this.preview = !!data.preview; this.sys.settings.data = {}; this.moreUp = this.moreDown = false; this.arrows = undefined;
    rect(this, 0, 0, 360, 640, PAL.night0); this.cameras.main.fadeIn(250);
    const run = getRun(this); if (!this.preview) { run.phase = 'route'; putRun(this, run); }
    this.hud = new Hud(this); this.hud.refresh(run);
    const cur = Data.city(run.cityId); const cx = 180, cy = 200, R = 72;
    const hook = (window as any).__nomadArt?.globe; let globe: GlobeApi | undefined; if (hook) { try { globe = hook(this, cx, cy, R, run); } catch {} }
    if (!globe) globe = drawGlobe(this, cx, cy, R, Data.cities, run.visited, run.cityId, run.route, cur ? -cur.lon : 0);
    (this as any).__globe = globe;   /* e2e reads the view (rotation, tilt) from here */
    this.spinner(globe, cx, cy, R, cur ? -cur.lon : 0);
    { const name = txt(this, 180, 90, `${cur?.name ?? run.cityId}, ${cur?.country ?? ''}`, 12, PAL.white, { align: 'center' }).setOrigin(0.5, 0); fitLabel(name, 340, 20);
      const home = Data.city(run.startCity)?.name ?? 'Orange County';
      txt(this, 180, 90 + Math.ceil(labelHeight(name)) + 2, run.route.length <= 1 ? 'your first stop sets east or west' : `${run.direction === 'east' ? 'heading east →' : '← heading west'} · home: ${home}`, 8, PAL.gray2, { align: 'center', wrap: 340 }).setOrigin(0.5, 0); }
    // continents strip: the second goal (hit all five) lights up here
    const visited = new Set(Sim.continentsVisited(run)); const ALL = Sim.CONTINENTS_ALL; const short: Record<string, string> = { 'North America': 'N.AM', 'South America': 'S.AM', Europe: 'EUR', Africa: 'AFR', Asia: 'ASIA' };
    { const cy0 = 280, cx0 = 98, cw = (348 - cx0) / ALL.length; const g = this.add.graphics();
      txt(this, 12, cy0 + 3, 'CONTINENTS', 8, PAL.gray2);
      ALL.forEach((name, i) => { const lit = visited.has(name); const x0 = Math.round(cx0 + i * cw), w = Math.round(cw) - 4;
        notchRect(g, x0, cy0, w, 18, PAL.ink, 1, 1); notchRect(g, x0 + 1, cy0 + 1, w - 2, 16, lit ? PAL.neon : PAL.night3, 1, 1); g.fillStyle(lit ? PAL.sea0 : PAL.night1, 1).fillRect(x0 + 2, cy0 + 2, w - 4, 14);
        if (lit) g.fillStyle(PAL.sea1, 1).fillRect(x0 + 2, cy0 + 2, w - 4, 2);
        txt(this, x0 + w / 2, cy0 + 3, short[name] ?? name.slice(0, 4).toUpperCase(), 8, lit ? PAL.neon : PAL.gray1, { align: 'center' }).setOrigin(0.5, 0); });
      tagRect(g, cx0, cy0, 348 - cx0, 18); }
    const legs = Sim.availableLegs(run); const m = Sim.monthOf(run.day);
    /* tickets you can buy first (stable, so forward progress still orders each group): the far NEED cards used to fill
       the window and push the affordable slow way below the fold. The first pick keeps its east / west deal. */
    if (!this.preview && !Sim.directionUndecided(run)) { const ok = new Map(legs.map(l => [l, Sim.canAfford(run, l)] as const)); legs.sort((a, b) => Number(!!(b as any).home) - Number(!!(a as any).home) || Number(ok.get(b)) - Number(ok.get(a))); }
    /* the player is looking at a short list of places they might go, so the track for each one can be on its way
       down before they pick: arriving used to mean a cold fetch and several silent seconds */
    try { Audio.preloadLoops(legs.map(l => cityLoop(l.to, Data.city(l.to)?.region))); } catch { /* audio is optional */ }
    this.firstPick = !this.preview && Sim.directionUndecided(run);
    /* the heading on the left, the corridor / count / date on the right, wrapped into whatever width is left */
    const head = txt(this, 12, 306, this.preview ? 'FROM HERE YOU COULD GO' : this.firstPick ? 'EAST OR WEST?' : legs.length ? 'NEXT STOP' : 'NO ROUTES THIS MONTH', 8, PAL.sun2);
    const nc = legs.length ? Sim.nextContinent(run) : null; const many = legs.length > 4;
    const info = [nc ? `then ${nc}` : '', many ? `${legs.length} ways` : '', `${MONTHS[m - 1]} · day ${run.day}`].filter(Boolean).join(' · ');
    const infoL = txt(this, 348, 306, info, 8, PAL.gray2, { align: 'right', wrap: 348 - 12 - labelWidth(head) - 12 }).setOrigin(1, 0);
    /* one legend line: why the same city can cost $90 or $790 */
    const legY = Math.max(320, Math.ceil(306 + labelHeight(infoL) + 2)); const legend = legs.length ? txt(this, 12, legY, STR.legend, 8, PAL.gray1, { wrap: 336 }) : undefined;
    const LIST_Y = Math.max(legend ? 336 : 322, Math.ceil((legend ? legY + labelHeight(legend) : 306 + labelHeight(infoL)) + 4)), LIST_B = 580, LIST_H = LIST_B - LIST_Y;
    /* The leg list scrolls a whole row at a time, like a handheld menu: only rows that fit the window entirely are shown,
       so nothing is ever half under the heading or the button band (and Phaser 4 masks do not clip containers in WebGL). */
    const listC = this.add.container(0, 0); (listC as any).__scroll = true;
    const cards = legs.map(leg => { const c = this.card(leg, 12, 0); listC.add(c); return c; });
    const fitFrom = (s: number) => { let y = LIST_Y + 2, n = 0; for (let i = s; i < cards.length && y + cards[i].h <= LIST_B; i++) { y += cards[i].h + 4; n++; } return n; };
    let maxStart = 0; while (maxStart < cards.length && fitFrom(maxStart) < cards.length - maxStart) maxStart++;
    const g = this.add.graphics().setDepth(6); let start = 0;
    const layout = (s0: number) => { start = Phaser.Math.Clamp(s0, 0, maxStart); this.moreUp = this.moreDown = false;   /* class fields: a short list must not inherit the last visit's arrows */
      let y = LIST_Y + 2; const n = fitFrom(start);
      cards.forEach((c, i) => { const on = i >= start && i < start + n; c.setVisible(on); if (on) { c.y = y; y += c.h + 4; } });
      g.clear(); if (!maxStart) return;
      // scrollbar (thumb = the window's share of the list) and a blinking "more" arrow at either end
      g.fillStyle(PAL.ink, 1).fillRect(351, LIST_Y, 5, LIST_H); g.fillStyle(PAL.night2, 1).fillRect(352, LIST_Y + 1, 3, LIST_H - 2);
      const th = Math.max(18, Math.round((LIST_H - 2) * n / cards.length)), ty = LIST_Y + 1 + Math.round((LIST_H - 2 - th) * start / maxStart);
      g.fillStyle(PAL.sun1, 1).fillRect(352, ty, 3, th); g.fillStyle(PAL.sun3, 1).fillRect(352, ty, 1, th);
      this.moreUp = start > 0; this.moreDown = start < maxStart; };
    this.arrows = this.add.graphics().setDepth(7); this.listY = LIST_Y; this.listB = LIST_B;
    layout(0); (this as any).__scrollTo = layout;
    if (maxStart) { let s0 = -1, from = 0;   /* scene-level, so a drag that starts on a card scrolls too (the card itself ignores a moved tap) */
      this.input.on('pointerdown', (p: Phaser.Input.Pointer) => { s0 = p.y >= LIST_Y && p.y <= LIST_B ? p.y : -1; from = start; });
      this.input.on('pointermove', (p: Phaser.Input.Pointer) => { if (!p.isDown || s0 < 0) return; const k = Math.round((s0 - p.y) / 48); if (from + k !== start) { layout(from + k); Audio.playSfx('tap', 20); } });
      this.input.on('wheel', (_p: unknown, _o: unknown, _dx: number, dy: number) => layout(start + Math.sign(dy))); }
    if (!legs.length) { new Button(this, 180, 400, 'WAIT A WEEK HERE', () => { for (let i = 0; i < 7; i++) Sim.cityAction(run, 'rest'); putRun(this, run); this.scene.restart({ preview: this.preview }); }, { w: 240, fill: PAL.dusk0 }); txt(this, 180, 432, 'Some legs only open in season (treks, campervans, Oktoberfest).', 8, PAL.gray2, { align: 'center', wrap: 300 }).setOrigin(0.5, 0); }
    /* a solid band under the buttons: the leg list scrolls past it and used to show through beside them */
    { const g = this.add.graphics().setDepth(5); g.fillStyle(PAL.night0, 1).fillRect(0, LIST_B + 2, 360, 640 - LIST_B - 2); g.fillStyle(PAL.ink, 1).fillRect(0, LIST_B + 2, 360, 1); g.fillStyle(PAL.night3, 1).fillRect(0, LIST_B + 3, 360, 1); }
    new Button(this, 72, 612, this.preview ? '← BACK' : '← STAY', () => this.scene.start('City'), { w: 120, h: 44, size: 10, fill: PAL.night2 }).setDepth(6);
    if (this.scene.get('Passport')) new Button(this, 288, 612, 'PASSPORT', () => { const preview = this.preview; this.scene.start('Passport', { onClose: () => this.scene.start('Route', { preview }) }); }, { w: 120, h: 44, size: 10, fill: PAL.night2 }).setDepth(6);
  }
  /** Finger-drag spin for the globe: horizontal drag turns longitude, vertical drag tilts a little (clamped); release
   *  keeps the spin going with inertia, the tilt eases back; a short tap re-centers on the current city. The drag only
   *  starts on the disc, which sits above the leg list and the button band, so their taps and the list scroll are untouched. */
  private spinner(globe: GlobeApi, cx: number, cy: number, R: number, home: number) {
    const DEG = 180 / Math.PI / R, T0 = globe.tilt ?? DEFAULT_TILT, TMIN = T0 - 0.45, TMAX = T0 + 0.45;
    let rot = globe.rotation ?? home, tilt = T0, vel = 0, drag = false, pid = -1, lx = 0, ly = 0, lt = 0, sx = 0, sy = 0, st = 0, moved = false, homing = false;
    const show = () => { if (globe.setView) globe.setView(rot, tilt); else globe.redraw?.(rot); };
    /* the hint shows until the player has spun the globe once in this session, not on every Route visit */
    const hint = txt(this, 348, cy - R + 6, 'drag to spin', 8, PAL.gray1, { align: 'right', wrap: 84 }).setOrigin(1, 0).setVisible(!RouteScene.spun);
    /* two pointers are active (main.ts): only the finger that started the drag steers it, a second finger is ignored */
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      if (drag || (p.x - cx) ** 2 + (p.y - cy) ** 2 > (R + 4) ** 2) return;
      drag = true; pid = p.id; moved = false; homing = false; vel = 0; lx = sx = p.x; ly = sy = p.y; lt = st = p.time || this.time.now;
    });
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (!drag || p.id !== pid || !p.isDown) return; const t = p.time || this.time.now, dx = p.x - lx, dy = p.y - ly, dt = Math.max(1, t - lt);
      if (!moved && Math.hypot(p.x - sx, p.y - sy) < 4) return; moved = true;
      rot += dx * DEG; tilt = Phaser.Math.Clamp(tilt + dy / R, TMIN, TMAX);
      vel = vel * 0.5 + (dx * DEG / dt) * 0.5; lx = p.x; ly = p.y; lt = t; show();
      RouteScene.spun = true; if (hint.visible && hint.alpha === 1) this.tweens.add({ targets: hint, alpha: 0, duration: 300, onComplete: () => hint.setVisible(false) });
    });
    const up = (p: Phaser.Input.Pointer) => { if (!drag || p.id !== pid) return; drag = false; pid = -1;
      const t = p.time || this.time.now;
      if (!moved && t - st < 350) { homing = true; vel = 0; return; }   // a tap: glide back to the current city
      if (t - lt > 80) vel = 0;                                            // held still before letting go: no fling
      vel = Phaser.Math.Clamp(vel, -0.6, 0.6); };
    this.input.on('pointerup', up); this.input.on('pointerupoutside', up);
    const tick = (_t: number, dt: number) => {
      if (drag) return; let ch = false;
      if (Math.abs(vel) > 0.0008) { rot += vel * dt; vel *= Math.exp(-dt / 600); ch = true; } else vel = 0;   // inertia
      if (Math.abs(tilt - T0) > 0.002) { tilt += (T0 - tilt) * (1 - Math.exp(-dt / 250)); ch = true; } else if (tilt !== T0) { tilt = T0; ch = true; }
      if (homing) { const d = ((((home - rot) % 360) + 540) % 360) - 180; if (Math.abs(d) < 0.3) { rot = home; homing = false; } else rot += d * (1 - Math.exp(-dt / 220)); ch = true; }
      if (ch) show();
    };
    this.events.on('update', tick); this.events.once('shutdown', () => this.events.off('update', tick));
  }
  /** set by the first globe drag; the "drag to spin" hint stays hidden after that for the rest of the session */
  private static spun = false;
  private firstPick = false; private moreUp = false; private moreDown = false; private arrows?: Phaser.GameObjects.Graphics; private listY = 0; private listB = 0;
  update(t: number) {
    const g = this.arrows; if (!g) return; g.clear(); if (Math.floor(t / 400) % 2) return;   /* blinking, two frames */
    const tri = (y: number, up: boolean) => { for (let r = 0; r < 4; r++) { const w = up ? 1 + r * 2 : 7 - r * 2; g.fillStyle(PAL.sun2, 1).fillRect(353 - (w - 1) / 2 - 0, up ? y + r : y + r, w, 1); } };
    if (this.moreUp) tri(this.listY - 6, true); if (this.moreDown) tri(this.listB + 3, false);
  }
  /** One leg: [transport sprite + direction tag] [city name, wrapped detail line] [fare, days, GO or NEED $X]. 48 px unless the text needs more. */
  private card(leg: Leg, x: number, y: number) {
    const run = getRun(this); const c = Data.city(leg.to); const fare = Sim.legCost(run, leg); const afford = Sim.canAfford(run, leg); const longHaul = !!(leg as any).longHaul;
    const TX = 68, TW = 176, RX = 250, RW = 78;   // text column, right column
    /* the plate under the fare: GO, or what the ticket still needs (cash in hand; the overdraft only covers rent) */
    const plateS = afford ? 'GO →' : tplS(STR.need, { fare: Math.round(Sim.shortfall(run, leg)).toLocaleString('en-US') });
    const PW = Math.max(58, Math.ceil(measureText(plateS, 8).w) + 10), SW = RX + RW - PW - 6 - TX;   // the detail line runs to the plate
    const nameL = txt(this, TX, 7, `${c?.name ?? leg.to}${c?.hero ? ' ★' : ''}`, 12, PAL.white); fitLabel(nameL, TW, 20);
    const via = (leg as any).via as string | undefined;
    const fly = leg.transport === 'flight' && !via && c?.airport ? ((c as any).flyIn ?? tplS(STR.via, { port: c.airport })) : '';   /* no airport of its own: say where the plane lands */
    const bits = [c?.country ?? '', via ? tplS(STR.via, { port: Data.city(via)?.name ?? via }) : fly, `energy -${leg.energy}`];   /* ASCII minus: the font has no U+2212 and dropped the sign */
    if (leg.timezones) bits.push(`${Math.abs(leg.timezones)}h lag`);
    if (leg.months) bits.push('in season');
    if (longHaul) bits.push('long haul');
    const ny = 7 + Math.ceil(labelHeight(nameL)) + 3;
    const sub = txt(this, TX, ny, packParts(bits.filter(Boolean), 8, SW), 8, PAL.gray2, { wrap: SW });   /* breaks between pairs, never inside "energy -38" */
    const h = Math.max(this.firstPick ? 56 : 48,   /* room for the EAST / WEST tag under the well on the first pick */
      Math.ceil(ny + labelHeight(sub) + 7));
    const p = new Panel(this, x, y, 336, h, { fill: PAL.night1, border: PAL.night3, rivets: false });
    // transport in a recessed well, the direction tag under it on the first pick
    const g = p.g; g.fillStyle(PAL.ink, 1).fillRect(7, 7, 56, 28); g.fillStyle(PAL.night0, 1).fillRect(8, 8, 54, 26); g.fillStyle(PAL.night2, 1).fillRect(8, 30, 54, 4); g.fillStyle(PAL.night3, 1).fillRect(8, 30, 54, 1);
    const key = 'tr_' + (leg.transport === 'flight' ? 'plane' : leg.transport); if (this.textures.exists(key)) p.add(this.add.image(35, 20, key).setOrigin(0.5));
    if (this.firstPick && c) {
      const east = (((c.lon - (Data.city(run.cityId)?.lon ?? 0)) + 540) % 360) - 180 >= 0;
      p.add(txt(this, 35, 38, east ? 'EAST →' : '← WEST', 8, east ? PAL.sun2 : PAL.sky2, { align: 'center' }).setOrigin(0.5, 0) as any);
    }
    p.add(nameL as any); p.add(sub as any);
    // right column: the fare (pink when you cannot pay it), the days it takes, then the plate
    if (typeof fare === 'number') p.add(txt(this, RX + RW - 2, 4, money(fare), 8, afford ? PAL.sun2 : PAL.pink).setOrigin(1, 0) as any);
    p.add(txt(this, RX + RW - 2, 16, leg.days === 1 ? STR.day : tplS(STR.days, { n: leg.days }), 8, PAL.white).setOrigin(1, 0) as any);
    if (!this.preview) { const gx = RX + RW - PW, gy = h - 20;
      notchRect(g, gx, gy, PW, 16, PAL.ink, 1, 1);
      if (afford) { notchRect(g, gx + 1, gy + 1, PW - 2, 14, PAL.sea2, 1, 1); g.fillStyle(PAL.sea0, 1).fillRect(gx + 2, gy + 2, PW - 4, 12); g.fillStyle(PAL.sea1, 1).fillRect(gx + 2, gy + 2, PW - 4, 2); }
      else { notchRect(g, gx + 1, gy + 1, PW - 2, 14, PAL.night3, 1, 1); g.fillStyle(PAL.night2, 1).fillRect(gx + 2, gy + 2, PW - 4, 12); }   /* flat gray: disabled */
      const go = txt(this, gx + PW / 2, gy + 2, plateS, 8, afford ? PAL.neon : PAL.gray1, { align: 'center' }).setOrigin(0.5, 0); p.add(go as any); }
    p.setSize(336, h); p.setInteractive(new Phaser.Geom.Rectangle(168, h / 2, 336, h), Phaser.Geom.Rectangle.Contains);
    p.on('pointerdown', () => this.tweens.add({ targets: p, scaleX: 0.98, scaleY: 0.96, duration: 60, yoyo: true }));
    const here = pressedHere(p);
    p.on('pointerup', (ptr: Phaser.Input.Pointer) => { if (!here(ptr) || this.preview || Math.abs(ptr.downY - ptr.upY) > 12) return;
      if (!afford) { toast(this, tplS((leg as any).home ? STR.declinedHome : STR.declined, { fare: (fare ?? 0).toLocaleString('en-US') }), PAL.pink, 1600); return; }
      this.go(leg); });
    return p;
  }
  private go(leg: Leg) { Audio.playSfx('confirm'); const run = getRun(this); if (run.energy < 10) toast(this, 'Running on fumes. Consider resting first.', PAL.sun1, 1200); this.cameras.main.fadeOut(200, 0, 0, 0); this.time.delayedCall(210, () => this.scene.start('Travel', { leg })); }
}
export default RouteScene;
