import Phaser from 'phaser';
import { Audio, cityLoop } from '../audio/synth';
import type { CityAction, MinigameLaunch, MinigameResult, RunState } from '../core/types';
import { PAL, txt, rect, type Label, drawFrame, fitLabel, labelHeight, labelWidth, measureText, wrapLines, tagRect, PAD, GAME_H } from '../ui/theme';
import { px, P, R, rng, seedOf } from '../art/pixel';
import { fitText } from '../art/font';
import { glyphWord } from './TitleScene';
import { Button } from '../ui/Button';
import { Panel, dimmer } from '../ui/Panel';
import { Hud } from '../ui/hud';
import { toast } from '../ui/Toast';
import { Sim, Data, getRun, putRun, recordStamps, recordDish, recordBadges } from '../ui/simBridge';
import { launchOnTop } from '../ui/overlay';
import { buildIcons } from '../art/icons';
/** Action icons, 12x12 pixel grids with an ink outline (K) and a top-left light: one per city action, drawn once. */
const ICON_MAP: Record<string, number> = { K: PAL.ink, W: PAL.white, w: PAL.gray2, g: PAL.gray1, d: PAL.gray0, b: PAL.sky1, B: PAL.sky2, s: PAL.sun2, S: PAL.sun3, o: PAL.sun1, r: PAL.red, e: PAL.earth1, E: PAL.earth2, n: PAL.neon, t: PAL.sea1, T: PAL.sea2, p: PAL.pink, k: PAL.night0 };
const ICONS: Record<string, string[]> = {
  work: ['............', '.KKKKKKKKKK.', '.KwwwwwwwwK.', '.KwBBBBBBwK.', '.KwBbbbbBwK.', '.KwBbbbbBwK.', '.KwBBBBBBwK.', '.KwwwwwwwwK.', 'KKKKKKKKKKKK', 'KggggggggggK', '.KdddddddddK', '..KKKKKKKK..'],
  explore: ['....KKKK....', '..KKSSSSKK..', '.KSoooooSoK.', '.KoooKrooSK.', 'KSoooKrrooSK', 'KSooKwrrooSK', 'KSooKwwKooSK', 'KSoowwKoooSK', '.KoowKoooSK.', '.KSoooooSoK.', '..KKSSSSKK..', '....KKKK....'],
  train: ['............', '............', 'KK........KK', 'KgK......KgK', 'KwgKKKKKKgwK', 'KwgwwwwwwgwK', 'KwgggggggggK', 'KggKKKKKKggK', 'KgK......KgK', 'KK........KK', '............', '............'],
  cook: ['....W..W....', '...W..W.....', '....W..W....', '..KKKKKKKK..', '.KwwwwwwwwK.', 'KKKKKKKKKKKK', 'KwWWWWWWWwwK', 'KwwwwwwwwwgK', 'KgwwwwwwwggK', '.KggggggggK.', '..KKKKKKKK..', '............'],
  rest: ['......KKKKK.', '....KKSSSK..', '...KSSSSK...', '..KSSSSK....', '..KSSSK..KKK', '.KSSSSK...K.', '.KSSSSK..KKK', '.KSSSSSK....', '..KSSSSSKKK.', '..KKSSSSSSK.', '....KKKKKK..', '............'],
  laundry: ['KKKKKKKKKKKK', 'KwwwwwwrnwwK', 'KggggggggggK', 'KwwwKKKKwwwK', 'KwwKbbbbKwwK', 'KwKbBBbbbKwK', 'KwKbBbbbbKwK', 'KwKbbbbbbKwK', 'KwwKbbbbKwwK', 'KwwwKKKKwwgK', 'KggggggggggK', 'KKKKKKKKKKKK'],
  moveon: ['............', '.....KK.....', '.....KwK....', 'KK...KwwK...', 'KgK..KwwwK..', 'KgwKKKwwwwKK', 'KwwwwwwwwwwK', 'KgKKKKwwwKKK', 'KK...KwwK...', '.....KwK....', '.....KK.....', '............'],
};
function buildActionIcons(scene: Phaser.Scene) {
  for (const [k, rows] of Object.entries(ICONS)) { const key = 'ci_' + k; if (scene.textures.exists(key)) continue;
    px(scene, key, 12, 12, ctx => rows.forEach((r, y) => [...r].forEach((ch, x) => { const c = ICON_MAP[ch]; if (c !== undefined) P(ctx, x, y, c); }))); }
}
/** A passport stamp as a canvas texture: worn double-ruled box, the city name wrapped (never cut) and the day. */
function buildStamp(scene: Phaser.Scene, key: string, name: string, day: number, color: number) {
  const words = fitText(name.toUpperCase(), 'pix7').split(' '); const lines: string[] = []; let cur = '';
  for (const w of words) { const cand = cur ? cur + ' ' + w : w; if (cand.length <= 10 || !cur) cur = cand; else { lines.push(cur); cur = w; } } if (cur) lines.push(cur);
  const dayS = `DAY ${day}`; const maxC = Math.max(...lines.map(l => l.length), dayS.length);
  const W = maxC * 8 + 20, ly = 7 + lines.length * 12, H = ly + 4 + 11 + 6;   /* 7 px of air inside the inner rule on every side */ const r = rng(seedOf(name) + day);
  return px(scene, key, W, H, ctx => {
    const ring = (x: number, y: number, w: number, h: number) => { R(ctx, x + 1, y, w - 2, 1, color); R(ctx, x + 1, y + h - 1, w - 2, 1, color); R(ctx, x, y + 1, 1, h - 2, color); R(ctx, x + w - 1, y + 1, 1, h - 2, color); };
    ring(0, 0, W, H); ring(2, 2, W - 4, H - 4);
    lines.forEach((l, i) => glyphWord(ctx, l, Math.round((W - (l.length * 8 - 1)) / 2), 7 + i * 12, 1, () => color));
    R(ctx, 7, ly + 1, W - 14, 1, color);
    glyphWord(ctx, dayS, Math.round((W - (dayS.length * 8 - 1)) / 2), ly + 4, 1, () => color);
    const img = ctx.getImageData(0, 0, W, H); for (let i = 0; i < W * H; i++) if (img.data[i * 4 + 3] && r.chance(0.12)) img.data[i * 4 + 3] = 0;   /* worn ink */
    ctx.putImageData(img, 0, 0);
  });
}
/** Travel log text box (inside the TRAVEL LOG panel): top, bottom and wrap width; the scroll thumb sits right of the text. */
const LOG_Y = 276, LOG_B = 362, LOG_W = 308;
const ACTIONS: { a: CityAction | 'map'; label: string; tip: string }[] = [
  { a: 'work', label: 'WORK WEEK', tip: 'a remote day' }, { a: 'explore', label: 'EXPLORE', tip: 'mood up, mild risk' },
  { a: 'train', label: 'WORK OUT', tip: 'stay fit' }, { a: 'cook', label: 'COOK', tip: 'local dish' },
  { a: 'rest', label: 'REST', tip: 'energy up' }, { a: 'laundry', label: 'LAUNDRY', tip: 'a day, clean clothes' },
  { a: 'map', label: 'MAP', tip: 'where you are' }, { a: 'moveon', label: 'MOVE ON', tip: 'pick the next city' } ];
/** City: arrival card, HUD, day actions, log. Launches mini-games, Coffee, Event as overlays and pauses itself. */
export class CityScene extends Phaser.Scene {
  static KEY = 'City'; private hud!: Hud; private logLbl!: Label; private busy = false; private lastDay = -1; private btns: Button[] = []; private btnActs: (CityAction | 'map')[] = [];
  constructor() { super(CityScene.KEY); }
  create(data: { arrived?: boolean } = {}) {
    this.busy = false; this.btns = []; this.cameras.main.fadeIn(200);
    const run = getRun(this); run.phase = 'city'; putRun(this, run); this.lastDay = run.day;
    const city = Data.city(run.cityId);
    rect(this, 0, 0, 360, 640, PAL.night0);
    // vista
    let drew = false; if ((window as any).__nomadArt?.skylineAt) { try { this.setSky(this.todFor(run.day), false); drew = true; } catch {} }
    if (!drew) this.fallbackVista(run.cityId, city?.climate ?? 'temperate');
    /* the name sits on a framed plate cut to its labels: the skyline behind it is busy */
    this.nameLbl = txt(this, 16, 98, (city?.name ?? run.cityId).toUpperCase(), 16, PAL.white).setDepth(3); fitLabel(this.nameLbl, 326, 28);
    this.subLbl = txt(this, 16, 0, this.subText(run), 8, PAL.gray2, { wrap: 326 }).setDepth(3); this.plateG = this.add.graphics().setDepth(2); this.drawPlate();
    try { buildIcons(this); buildActionIcons(this); } catch { /* icons are optional */ }
    Audio.playLoop(cityLoop(city?.id, city?.region));
    this.hud = new Hud(this); this.hud.refresh(run);
    this.time.delayedCall(0, () => this.refreshButtons());
    new Panel(this, 12, 244, 336, 124, { fill: PAL.night1, border: PAL.night3, title: 'TRAVEL LOG', titleColor: PAL.gray2 }).setDepth(5); this.logLbl = txt(this, 22, LOG_Y, '', 8, PAL.gray2).setDepth(6); this.logBar = undefined; this.refreshLog();
    { const z = this.add.zone(180, (LOG_Y + LOG_B) / 2, 336, LOG_B - LOG_Y + 8).setInteractive().setDepth(6); let y0 = -1, o0 = 0;   /* drag the log a line at a time */
      z.on('pointerdown', (p: Phaser.Input.Pointer) => { y0 = p.y; o0 = this.logOff; }); z.on('pointermove', (p: Phaser.Input.Pointer) => { if (p.isDown && y0 >= 0) this.scrollLog(o0 + (y0 - p.y) / 14); });
      z.on('pointerup', () => { y0 = -1; }); z.on('pointerout', () => { y0 = -1; }); z.on('wheel', (_p: unknown, _dx: number, dy: number) => this.scrollLog(this.logOff + Math.sign(dy))); }
    /* slot 6 (where MAP lives) belongs to the evening's diversions: the drone and the handheld if they are packed, and the
       casino in the towns that have one. One gets the full slot with its label; two or three share it as icons. */
    const side: { a: CityAction; label: string; key: string; alt: string; scale?: number }[] = [];
    if (Sim.hasItem(run, 'dronekit')) side.push({ a: 'drone', label: 'DRONE', key: 'ico_drone', alt: 'DRN' });
    if (Sim.hasTag(run, 'switch')) side.push({ a: 'console', label: 'PLAY', key: 'ico_switch', alt: 'PLAY' });
    if (city?.casino) side.push({ a: 'casino', label: 'CASINO', key: 'ico_casino', alt: 'BET', scale: 1 });   /* the chip is drawn at its final size */
    this.btnActs = [];
    ACTIONS.forEach((act, i) => {
      const x = 96 + (i % 2) * 168, y = 400 + Math.floor(i / 2) * 54;
      if (act.a === 'map' && side.length) {
        if (side.length === 1) { const sd = side[0]; this.btns.push(new Button(this, x, y, sd.label, () => this.act(sd.a), { w: 160, h: 48, size: 12, iconKey: sd.key, iconScale: sd.scale, fill: PAL.night2 })); this.btnActs.push(sd.a); return; }
        const bw = side.length === 2 ? 78 : 52, gap = 4, total = side.length * bw + (side.length - 1) * gap;
        side.forEach((sd, k) => { this.btns.push(new Button(this, x - total / 2 + bw / 2 + k * (bw + gap), y, '', () => this.act(sd.a), { w: bw, h: 48, size: 12, iconKey: sd.key, iconScale: sd.scale, icon: this.textures.exists(sd.key) ? undefined : sd.alt, fill: PAL.night2 })); this.btnActs.push(sd.a); });
        return;
      }
      const cost = act.a === 'explore' ? Sim.exploreCost(run) : 0;   /* v1.6: a day out costs a little on top of the day */
      this.btns.push(new Button(this, x, y, cost ? `${act.label} $${cost}` : act.label, () => this.act(act.a), { w: 160, h: 48, size: 12, iconKey: act.a === 'map' ? 'ico_map' : this.textures.exists('ci_' + act.a) ? 'ci_' + act.a : undefined, fill: act.a === 'moveon' ? PAL.sea1 : PAL.night2 })); this.btnActs.push(act.a);
    });
    this.btns.forEach(b => b.setDepth(10));   /* above the vista (depth 1), which is rebuilt on day changes and would otherwise cover them */
    txt(this, 180, 618, '1 action = 1 day · work week = 5 days', 8, PAL.gray1, { align: 'center', wrap: 344 }).setOrigin(0.5, 0).setDepth(5);
    this.refreshWorkBtn(run.day);
    if (data.arrived) { try { const r0 = getRun(this); recordStamps(r0.stamps ?? {}); recordBadges(Sim.visibleAchievements(r0)); } catch { /* ignore */ } this.arrivalCard(); (this.sys.settings.data as any).arrived = false; }   /* STAY / BACK restart the scene without data; do not welcome the player twice */
  }
  // ---- the vista cycles day → dusk → night → dawn as days pass, crossfading between skylines ----
  private sky?: any; private skyUpd?: (t: number, dt: number) => void;
  private todFor(day: number): 'day' | 'dusk' | 'night' | 'dawn' { return (['day', 'dusk', 'night', 'dawn'] as const)[day % 4]; }
  private setSky(tod: 'day' | 'dusk' | 'night' | 'dawn', animate: boolean) {
    const run = getRun(this); const art = (window as any).__nomadArt; if (!art?.skylineAt) return;
    const sk = art.skylineAt(this, run.cityId, tod, 0, 86, 360, 150); sk.container.setDepth(1);
    const upd = (_t: number, dt: number) => sk.update(dt); this.events.on('update', upd);
    const old = this.sky, oldUpd = this.skyUpd; this.sky = sk; this.skyUpd = upd;
    const dropOld = () => { if (oldUpd) this.events.off('update', oldUpd); try { old?.destroy(); } catch {} };
    if (old && animate) { sk.container.setAlpha(0); this.tweens.add({ targets: sk.container, alpha: 1, duration: 900, ease: 'Sine.easeInOut', onComplete: dropOld }); }
    else dropOld();
  }
  private fallbackVista(cityId: string, climate: string) {
    const sky = climate === 'hot' ? [PAL.sun1, PAL.sun2] : climate === 'cold' || climate === 'alpine' ? [PAL.sky0, PAL.sky2] : climate === 'rainy' ? [PAL.gray0, PAL.gray1] : [PAL.sky1, PAL.sky2];
    rect(this, 0, 86, 360, 150, sky[0]); rect(this, 0, 86, 360, 80, sky[1]);
    const g = this.add.graphics(); const rnd = new Phaser.Math.RandomDataGenerator([cityId]); g.fillStyle(PAL.night2, 1); let x = 0; while (x < 360) { const w = 14 + rnd.between(0, 30), h = climate === 'alpine' ? 40 + rnd.between(0, 80) : 20 + rnd.between(0, 60); if (climate === 'alpine') { g.fillTriangle(x, 236, x + w / 2, 236 - h, x + w, 236); } else g.fillRect(x, 236 - h, w, h); x += w + 2; }
    rect(this, 0, 232, 360, 6, PAL.earth0);
  }
  /** The log as whole wrapped lines, oldest first; the panel shows a window of them that ends on the newest line and
   *  scrolls a line at a time (drag or wheel), with a thumb when there is more. Long entries are never dropped. */
  private logLines: string[] = []; private logOff = 0; private logN = 1; private logBar?: Phaser.GameObjects.Graphics;
  private refreshLog() { const run = getRun(this); const maxH = LOG_B - LOG_Y;
    this.logLines = run.log.slice(-10).flatMap(l => wrapLines(fitText(`d${l.day} ${l.text}`, 'pix7'), 8, LOG_W));
    this.logN = 1; while (this.logN < this.logLines.length && measureText(this.logLines.slice(0, this.logN + 1).join('\n'), 8).h <= maxH) this.logN++;
    this.scrollLog(this.logLines.length); }
  private scrollLog(off: number) { const max = Math.max(0, this.logLines.length - this.logN); this.logOff = Phaser.Math.Clamp(Math.round(off), 0, max);
    this.logLbl.setText(this.logLines.slice(this.logOff, this.logOff + this.logN).join('\n'));
    const g = this.logBar ??= this.add.graphics().setDepth(6); g.clear(); if (!max) return;
    const x = 22 + LOG_W + 3, H = LOG_B - LOG_Y, th = Math.max(8, Math.round(H * this.logN / this.logLines.length)), ty = LOG_Y + Math.round((H - th) * this.logOff / max);
    g.fillStyle(PAL.ink, 1).fillRect(x, LOG_Y, 4, H); g.fillStyle(PAL.night2, 1).fillRect(x + 1, LOG_Y + 1, 2, H - 2); g.fillStyle(PAL.sun1, 1).fillRect(x + 1, ty + 1, 2, th - 2); }
  private nameLbl!: Label; private subLbl!: Label; private plateG!: Phaser.GameObjects.Graphics;
  private subText(run: RunState) { const city = Data.city(run.cityId); const st = Sim.settleLabel(run); return `${city?.country ?? ''} · day ${run.stayDays + 1} · ${st.word}${st.drop ? ` -${st.drop}%` : ''}${Sim.dullKnives(run) ? ' · dull knife' : ''}`; }
  /** The name plate: a dialog-box frame sized to the name and the (wrapped) status line, a gold tab on its left edge. */
  private drawPlate() {
    const nh = Math.ceil(labelHeight(this.nameLbl)); this.subLbl.setPosition(16, 98 + nh + 2);
    const w = Math.min(348, Math.max(150, Math.ceil(Math.max(labelWidth(this.nameLbl), labelWidth(this.subLbl))) + 22)), h = nh + 2 + Math.ceil(labelHeight(this.subLbl)) + 12;
    const g = this.plateG; g.clear(); drawFrame(g, 6, 90, w, h, { fill: PAL.night0, border: PAL.night3, alpha: 0.92, rivets: false }); g.fillStyle(PAL.sun1, 1).fillRect(9, 93, 2, h - 6);
    tagRect(g, 6, 90, w, h);   /* the text-fit audit reads this */
  }
  /** Arrival: a titled dialog laid out from measured parts (name, country, blurb, stamp, button), sized to them and centred. */
  private arrivalCard() {
    const run = getRun(this); const city = Data.city(run.cityId); const PW = 312, IW = PW - 6 - 2 * (PAD + 6);
    const gold = run.stamps[run.cityId] === 'gold'; const sk = buildStamp(this, 'stamp_' + run.cityId + '_' + run.day, city?.name ?? run.cityId, run.day, gold ? PAL.sun2 : PAL.red);
    const st = this.textures.get(sk).getSourceImage() as HTMLCanvasElement; const stampH = st.height * 2;   /* square pixels: shown at 2x, never rotated */
    const nameS = (city?.name ?? run.cityId).toUpperCase(); const nameH = measureText(nameS, 16, IW).h, ctyH = measureText(city?.country ?? '', 8, IW).h, blurbH = measureText(city?.blurb ?? '', 8, IW).h;
    const body = nameH + 4 + ctyH + 12 + blurbH + 12 + stampH + 12 + 46;
    const dim = dimmer(this, 0.6); const PH = Math.ceil(measureText('WELCOME TO', 8).h) + 6 + 5 + 8 + body + 10;   /* Panel's strip is its title's height + 6 */
    const top = Math.max(92, Math.round((GAME_H - PH) / 2)); const panel = new Panel(this, 24, top, PW, PH, { fill: PAL.night1, border: PAL.sun2, title: 'WELCOME TO', titleColor: PAL.gray2 });
    const parts: Phaser.GameObjects.GameObject[] = [dim, panel]; let y = top + panel.inner.y + 8;
    const name = txt(this, 180, y, nameS, 16, PAL.white, { align: 'center', wrap: IW }).setOrigin(0.5, 0); parts.push(name as any); y += Math.ceil(labelHeight(name)) + 4;
    const cty = txt(this, 180, y, city?.country ?? '', 8, PAL.gray2, { align: 'center', wrap: IW }).setOrigin(0.5, 0); parts.push(cty as any); y += Math.ceil(labelHeight(cty)) + 12;
    const blurb = txt(this, 180, y, city?.blurb ?? '', 8, PAL.sun3, { align: 'center', wrap: IW }).setOrigin(0.5, 0); parts.push(blurb as any); y += Math.ceil(labelHeight(blurb)) + 12;
    // stamp animation: thumps down from 3x to 2x (upright: a rotated pixel texture breaks the grid)
    const stamp = this.add.image(180, y + stampH / 2, sk).setScale(3).setAlpha(0); parts.push(stamp); y += stampH + 12;
    this.tweens.add({ targets: stamp, scaleX: 2, scaleY: 2, alpha: 1, duration: 260, ease: 'Quad.In', onComplete: () => { Audio.playSfx('stamp'); this.cameras.main.shake(60, 0.004) } });
    parts.push(new Button(this, 180, y + 22, 'SETTLE IN', () => parts.forEach(x => x.destroy()), { w: 200, fill: PAL.sea1 }));
    parts.forEach((x, i) => (x as any).setDepth?.(20 + i));   // above the skyline (depth 1) and the HUD (50 is fine to sit under)
  }
  private act(a: CityAction | 'map') {
    if (a === 'map') { this.scene.start('Route', { preview: true }); return; }
    if (this.busy) return; this.busy = true; this.btns.forEach(b => b.setDisabled(true));
    const run = getRun(this);
    if (a === 'work' && Sim.isWeekend(run.day)) { toast(this, 'No work on weekends. Explore, cook, rest.', PAL.sun1, 1400); this.busy = false; this.btns.forEach(b => b.setDisabled(false)); this.refreshWorkBtn(run.day); return; }
    const res = Sim.cityAction(run, a);
    if (res.error) {   // the engine refused (too tired, back injury, delayed suitcase, weekend): say so instead of silently doing nothing
      Audio.playSfx('cancel'); toast(this, res.error, PAL.sun1, 1800); this.cameras.main.shake(80, 0.004); this.busy = false; this.btns.forEach(b => b.setDisabled(false)); this.refreshButtons(); return;
    }
    putRun(this, res.state); this.hud.refresh(res.state); this.refreshLog();
    if (res.state.day !== this.lastDay && this.sky) this.setSky(this.todFor(res.state.day), true);
    const queue: (() => Promise<void>)[] = [];
    // order: the morning (coffee) first, then whatever the day brought, then the mini-game the action asked for
    if (res.state.day !== this.lastDay && res.state.stayDays === 1 && Sim.coffeePacked(res.state) && this.scene.get('Coffee') && a !== 'moveon') { const c = Data.city(res.state.cityId); queue.push(() => this.overlay('Coffee', { cityId: res.state.cityId, day: res.state.day, climate: c?.climate, region: c?.region })); }
    for (const id of res.events) queue.push(() => this.overlay('Event', { eventId: id }));
    if (res.minigame) queue.push(() => this.minigame(res.minigame!));
    this.lastDay = res.state.day;
    (async () => { for (const q of queue) await q(); this.after(a); })();
  }
  /** The track for the city we are standing in (Miami has its own; everywhere else plays its region's). */
  private cityTrack() { const c = Data.city(getRun(this).cityId); return cityLoop(c?.id, c?.region); }
  private overlay(key: string, data: any) { return new Promise<void>(resolve => { launchOnTop(this, key, { ...data, onDone: () => { if (this.scene.isActive(key) || this.scene.isPaused(key)) this.scene.stop(key); this.scene.resume(); Audio.playLoop(this.cityTrack()); resolve(); } }); this.scene.pause(); }); }
  private refreshWorkBtn(day: number) { const b = this.btns[0]; if (!b) return; const wk = Sim.isWeekend(day); b.setLabel(wk ? 'WEEKEND' : 'WORK WEEK'); b.setAlpha(wk ? 0.55 : 1); }
  private minigame(m: { key: string; payload?: any; difficulty: number; extraLives?: number }) {
    return new Promise<void>(resolve => {
      const run = getRun(this); const before = JSON.parse(JSON.stringify(run)) as RunState;
      const finish = (r: MinigameResult) => { if (r.cancelled) { putRun(this, before); this.hud.refresh(before); this.refreshLog(); toast(this, 'Another time.', PAL.gray2, 800); resolve(); return; } const s = Sim.applyMinigameResult(getRun(this), m.key, r); putRun(this, s);
        /* career record: the passport and the recipe book outlive the run */
        try { recordStamps(s.stamps ?? {}); recordBadges(Sim.visibleAchievements(s)); if (m.key === 'Cooking') { const d = m.payload?.dish?.id ?? m.payload?.id; if (d) recordDish(d, r.score); } } catch { /* storage can be unavailable */ } this.hud.refresh(s); toast(this, r.failed ? 'that did not go well' : r.perfect ? 'PERFECT' : `score ${Math.round(r.score)}`, r.failed ? PAL.red : PAL.neon); resolve(); };
      if (!this.scene.get(m.key)) { toast(this, `(${m.key} not installed yet)`, PAL.gray2, 900); finish({ score: 50, perfect: false, failed: false }); return; }
      const launch: MinigameLaunch = { energy: run.energy, difficulty: m.difficulty, payload: m.payload, extraLives: m.extraLives, preview: (r) => Sim.previewMinigame(run, m.key, r), onDone: (r) => { if (this.scene.isActive(m.key) || this.scene.isPaused(m.key)) this.scene.stop(m.key); this.scene.resume(); Audio.playLoop(this.cityTrack()); finish(r); } };
      launchOnTop(this, m.key, launch); this.scene.pause();
    });
  }
  /** Dim actions the engine would refuse right now (probe on a copy; the tap still explains why). */
  private refreshButtons() {
    const run = getRun(this);
    this.btnActs.forEach((a, i) => { if (a === 'map' || a === 'moveon') return; const probe = Sim.cityAction(JSON.parse(JSON.stringify(run)), a); const refused = !!(probe as any).error; this.btns[i]?.setAlpha(refused ? 0.55 : 1); });
  }
  private after(a: CityAction) {
    const run = getRun(this); this.hud.refresh(run); this.refreshLog();
    const end = Sim.checkEnding(run); if (end) { run.ending = end; run.phase = 'ended'; putRun(this, run); this.cameras.main.fadeOut(300, 0, 0, 0); this.time.delayedCall(320, () => this.scene.start('Credits', { next: 'End' })); return; }
    if (a === 'moveon' || run.phase === 'route') { this.cameras.main.fadeOut(200, 0, 0, 0); this.time.delayedCall(210, () => this.scene.start('Route')); return; }
    if (run.cleanClothes <= 0) toast(this, 'Out of clean clothes. Laundry, or consequences.', PAL.sun1, 1400);
    this.busy = false; this.btns.forEach(b => b.setDisabled(false)); this.refreshButtons(); this.refreshWorkBtn(run.day); this.subLbl.setText(this.subText(run)); this.drawPlate();
  }
}
export default CityScene;
