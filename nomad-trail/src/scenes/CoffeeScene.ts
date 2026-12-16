// The morning coffee: a cup on the counter, steam rising, a static twilight skyline. scene.launch('Coffee', { cityId, day, climate?, region?, onDone })
import Phaser from 'phaser';
import { Data } from '../ui/simBridge';
import { PAL } from '../core/palette';
import { GAME_W, GAME_H } from '../core/types';
import type { City, Region } from '../core/types';
import { buildSkyline } from '../art/skyline';
import { buildCoffeeKit } from '../art/sprites';
import { buildPixelFont } from '../art/font';
import { px, R, P, checker } from '../art/pixel';
import { txt, fitLabel, labelHeight, PAD } from '../ui/theme';
import { Panel } from '../ui/Panel';
import { Audio } from '../audio/synth';

export interface CoffeeData { cityId: string; day: number; climate?: City['climate']; region?: Region; onDone: () => void; }
/* window: x 34..326, y 64..356 (the skyline shows through the cut-out); counter top at 372 */
const WX = 34, WY = 64, WW = 292, WH = 292, TOP = 372;
export class CoffeeScene extends Phaser.Scene {
  private done = false; private data2!: CoffeeData;
  constructor() { super('Coffee'); }
  init(d: CoffeeData) { this.data2 = d; this.done = false; }
  create() {
    this.scene.bringToTop();
    buildPixelFont(this); if (!this.textures.exists('cf_grinder')) buildCoffeeKit(this);
    const d = this.data2; const W = GAME_W, H = GAME_H;
    // fully opaque backdrop first: nothing from the city screen can show through
    this.add.rectangle(0, 0, W, H, PAL.night0).setOrigin(0);
    // static twilight skyline through the window (drawn once, never scrolled)
    const sky = buildSkyline(this, d.cityId, 'dusk', d.climate ?? 'temperate', W, 360, 250, d.region);
    sky.container.setPosition(0, 40);
    // wall with a wooden-framed window, glass reflections, a sill plant, the counter and the floor
    px(this, 'cf_wall3', W, H, ctx => {
      R(ctx, 0, 0, W, H, PAL.night1); for (let x = 0; x < W; x += 12) R(ctx, x, 0, 1, TOP, PAL.night2);           // wallpaper stripes
      checker(ctx, 0, 0, W, 24, PAL.night0); R(ctx, 0, 24, W, 2, PAL.night0);                                       // shade under the ceiling
      ctx.clearRect(WX, WY, WW, WH);
      // glass: two diagonal reflection streaks, dithered so the city still reads through
      for (const [x0, w, ya, yb] of [[60, 10, 6, 120], [78, 4, 10, 100], [200, 8, 160, 280], [214, 3, 170, 260]] as const) for (let y = ya; y < yb; y++) for (let x = 0; x < w; x++) { const gx = x0 + x + Math.floor(y * 0.5) - 40; if (gx >= 0 && gx < WW && ((gx + y) & 3) === 0) P(ctx, WX + gx, WY + y, PAL.sky3); }
      // frame: outer ink, lit top-left wood, dark bottom-right
      R(ctx, WX - 8, WY - 8, WW + 16, 8, PAL.earth1); R(ctx, WX - 8, WY + WH, WW + 16, 8, PAL.earth1); R(ctx, WX - 8, WY, 8, WH, PAL.earth1); R(ctx, WX + WW, WY, 8, WH, PAL.earth1);
      R(ctx, WX - 8, WY - 8, WW + 16, 2, PAL.earth2); R(ctx, WX - 8, WY - 8, 2, WH + 16, PAL.earth2); R(ctx, WX + WW + 6, WY - 6, 2, WH + 14, PAL.earth0); R(ctx, WX - 6, WY + WH + 6, WW + 14, 2, PAL.earth0);
      R(ctx, WX - 9, WY - 9, WW + 18, 1, PAL.ink); R(ctx, WX - 9, WY + WH + 8, WW + 18, 1, PAL.ink); R(ctx, WX - 9, WY - 9, 1, WH + 18, PAL.ink); R(ctx, WX + WW + 8, WY - 9, 1, WH + 18, PAL.ink);
      R(ctx, WX - 1, WY - 1, WW + 2, 1, PAL.earth0); R(ctx, WX - 1, WY - 1, 1, WH + 2, PAL.earth0);               // inner shadow line
      // mullions
      R(ctx, WX + WW / 2 - 2, WY, 4, WH, PAL.earth1); R(ctx, WX + WW / 2 - 2, WY, 1, WH, PAL.earth2); R(ctx, WX + WW / 2 + 1, WY, 1, WH, PAL.earth0);
      R(ctx, WX, WY + 144, WW, 4, PAL.earth1); R(ctx, WX, WY + 144, WW, 1, PAL.earth2); R(ctx, WX, WY + 147, WW, 1, PAL.earth0);
      // counter: lit lip, wood planks with grain, a dark kick-plate, then a plain floor (text sits on it, so no texture)
      R(ctx, 0, TOP - 1, W, 1, PAL.ink); R(ctx, 0, TOP, W, 3, PAL.earth3); R(ctx, 0, TOP + 3, W, 5, PAL.earth2); R(ctx, 0, TOP + 8, W, 2, PAL.earth0);
      R(ctx, 0, TOP + 10, W, 120, PAL.earth1); for (let y = TOP + 10; y < TOP + 130; y += 20) R(ctx, 0, y, W, 1, PAL.earth0);
      for (let i = 0; i < 40; i++) { const gx = (i * 47) % W, gy = TOP + 14 + ((i * 29) % 110); R(ctx, gx, gy, 10 + (i % 3) * 6, 1, PAL.earth0); }
      R(ctx, 0, TOP + 130, W, 4, PAL.ink); R(ctx, 0, TOP + 134, W, H - TOP - 134, PAL.night0);
    });
    this.add.image(0, 0, 'cf_wall3').setOrigin(0);
    // a small potted plant on the sill (left), the kit centred on the counter
    px(this, 'cf_plant', 20, 24, ctx => { R(ctx, 4, 14, 12, 10, PAL.ink); R(ctx, 5, 14, 10, 9, PAL.sun0); R(ctx, 5, 14, 10, 2, PAL.sun1); R(ctx, 13, 16, 2, 7, PAL.dusk3);
      for (const [x, y, w, h] of [[8, 2, 4, 12], [3, 6, 5, 3], [12, 4, 5, 3], [2, 9, 6, 3], [12, 8, 6, 3]] as const) { R(ctx, x - 1, y - 1, w + 2, h + 2, PAL.ink); }
      for (const [x, y, w, h] of [[8, 2, 4, 12], [3, 6, 5, 3], [12, 4, 5, 3], [2, 9, 6, 3], [12, 8, 6, 3]] as const) { R(ctx, x, y, w, h, PAL.grass1); R(ctx, x, y, w, 1, PAL.grass2); } });
    this.add.image(30, TOP, 'cf_plant').setOrigin(0.5, 1).setScale(2);
    this.add.sprite(84, TOP, 'cf_grinder', 0).setOrigin(0.5, 1).setScale(2);
    this.add.image(136, TOP, 'cf_dripper').setOrigin(0.5, 1).setScale(2);
    const cup = this.add.sprite(192, TOP, 'cf_cup', 4).setOrigin(0.5, 1).setScale(2);
    this.add.image(276, TOP, 'cf_kettle').setOrigin(0.5, 1).setScale(2);
    // steam: the only thing that moves
    const steam = this.add.particles(190, TOP - 44, 'cf_steam', { speedY: { min: -22, max: -48 }, speedX: { min: -10, max: 10 }, scale: { start: 2, end: 1 }, alpha: { start: 0.7, end: 0 }, lifespan: 1800, frequency: 110, emitting: true });
    void steam; void cup;
    // copy on a dialog box over the counter front; every label wraps to the box and the box is sized to them
    const city = (Data.city(d.cityId || '')?.name ?? d.cityId ?? '').toUpperCase();
    const bw = 300, bx = (W - bw) / 2, inner = bw - 2 * (PAD + 6);
    const label = txt(this, bw / 2, 0, `DAY ${d.day}`, 16, PAL.sun3, { align: 'center' }).setOrigin(0.5, 0); fitLabel(label, inner, 30);
    const name = txt(this, bw / 2, 0, city, 12, PAL.white, { align: 'center' }).setOrigin(0.5, 0); fitLabel(name, inner, 40);
    const line = txt(this, bw / 2, 0, 'MORNING. THE GOOD KIND.', 8, PAL.gray2, { align: 'center', wrap: inner }).setOrigin(0.5, 0);
    let y = 12; for (const l of [label, name, line]) { (l as any).setY(y); y += Math.ceil(labelHeight(l)) + 6; }
    const box = new Panel(this, bx, TOP + 22, bw, y + 6, { fill: PAL.night1, border: PAL.earth2 });
    box.add([label as any, name as any, line as any]);
    const hint = txt(this, W / 2, H - 30, 'TAP TO CONTINUE', 8, PAL.gray1, { align: 'center', wrap: W - 40 }).setOrigin(0.5); this.tweens.add({ targets: hint, alpha: 0.3, yoyo: true, repeat: -1, duration: 700 });
    box.setAlpha(0); this.tweens.add({ targets: box, alpha: 1, duration: 500, delay: 300 });
    Audio.playSfx('chime'); Audio.playLoop('coffee');
    this.time.delayedCall(3500, () => this.finish());
    this.input.once('pointerdown', () => this.finish());
    this.cameras.main.fadeIn(300, 11, 15, 26);
  }
  private finish() { if (this.done) return; this.done = true; this.cameras.main.fadeOut(250, 11, 15, 26); this.time.delayedCall(260, () => { const cb = this.data2.onDone; this.scene.stop(); cb && cb(); }); }
}
