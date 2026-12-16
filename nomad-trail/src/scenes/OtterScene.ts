import Phaser from 'phaser';
import { PAL } from '../core/palette';
import { GAME_W, GAME_H } from '../core/types';
import { pxSheet, px, R, P, ditherGradient, glyph, darker } from '../art/pixel';
import { __glyphs } from '../art/font';
import { txt, fitLabel, labelHeight, PAD } from '../ui/theme';
import { Panel } from '../ui/Panel';
import { Audio } from '../audio/synth';

/** The otter. Harajuku at dusk, a stranger with a sea otter on his shoulder. Launched with { onDone }. Five taps, then the aftermath. */
export interface OtterData { onDone: () => void }
const PETS_NEEDED = 5, AUTO_MS = 12000, SCALE = 3, FW = 64, FH = 48;

export class OtterScene extends Phaser.Scene {
  static KEY = 'Otter';
  private onDone: () => void = () => {};
  private prompt?: any; private cap?: any; private bot?: Panel; private pets = 0; private done = false; private otter!: Phaser.GameObjects.Sprite; private counter!: any; private bobTween?: Phaser.Tweens.Tween;
  constructor() { super(OtterScene.KEY); }
  init(d?: OtterData) { this.onDone = d?.onDone ?? (() => {}); this.pets = 0; this.done = false; }

  create() {
    this.scene.bringToTop();
    this.buildTextures();
    // --- Harajuku at dusk: sky, far crowd, shop signs, string lights, wet pavement
    this.add.image(0, 0, 'otter_street').setOrigin(0).setDepth(0);
    const lights = this.add.image(0, 0, 'otter_lights').setOrigin(0).setDepth(1);
    this.tweens.add({ targets: lights, alpha: 0.6, duration: 900, yoyo: true, repeat: -1 });
    const crowd = this.add.tileSprite(0, 236, GAME_W, 60, 'otter_crowd').setOrigin(0).setDepth(1).setAlpha(0.9);
    this.tweens.add({ targets: crowd, tilePositionX: 120, duration: 14000, repeat: -1 });
    // --- the man, three-quarter from behind, hand up steadying the animal
    const man = this.add.image(GAME_W / 2 + 6, 640, 'otter_man').setOrigin(0.5, 1).setScale(SCALE).setDepth(2);
    this.tweens.add({ targets: man, y: 642, duration: 2600, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
    // --- otter on the shoulder (left shoulder from our view), facing us
    if (!this.anims.exists('otter_idle')) {
      this.anims.create({ key: 'otter_idle', frames: this.anims.generateFrameNumbers('otter_sheet', { frames: [0, 0, 0, 1, 0, 0, 2, 2] }), frameRate: 3, repeat: -1 });
      this.anims.create({ key: 'otter_happy', frames: this.anims.generateFrameNumbers('otter_sheet', { frames: [3, 3, 2, 3] }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'otter_wriggle', frames: this.anims.generateFrameNumbers('otter_sheet', { frames: [3, 2, 3, 2, 3] }), frameRate: 10, repeat: 1 });
    }
    this.otter = this.add.sprite(GAME_W / 2 - 54, 318, 'otter_sheet', 0).setScale(SCALE).setDepth(3);
    this.otter.play('otter_idle');
    this.bobTween = this.tweens.add({ targets: this.otter, y: this.otter.y + 2, duration: 2600, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
    // --- copy: a dialog box up top (the story line, then the prompt / the payoff in one slot), a status box at the bottom
    const bw = 320, inner = bw - 2 * (PAD + 6);
    const story = txt(this, bw / 2, 12, 'A MAN IN HARAJUKU HAS A SEA OTTER ON HIS SHOULDER. HE NODS.', 8, PAL.gray2, { align: 'center', wrap: inner }).setOrigin(0.5, 0);
    const slotY = 12 + Math.ceil(labelHeight(story)) + 8;
    const prompt = txt(this, bw / 2, slotY, 'Tap to pet.', 12, PAL.sun2, { align: 'center', wrap: inner }).setOrigin(0.5, 0); this.prompt = prompt;
    const cap = txt(this, bw / 2, slotY, 'It was worth it.', 16, PAL.sun3, { align: 'center' }).setOrigin(0.5, 0); fitLabel(cap, inner, 40); (cap as any).setAlpha(0); this.cap = cap;
    const topH = slotY + Math.max(labelHeight(prompt), labelHeight(cap)) + 10;
    const top = new Panel(this, (GAME_W - bw) / 2, 14, bw, Math.ceil(topH), { fill: PAL.night1, border: PAL.dusk3 }).setDepth(5); top.add([story as any, prompt as any, cap as any]);
    this.tweens.add({ targets: prompt, alpha: 0.5, duration: 700, yoyo: true, repeat: -1 });
    const counter = txt(this, bw / 2, 10, `PETS 0/${PETS_NEEDED}`, 12, PAL.white, { align: 'center' }).setOrigin(0.5, 0); this.counter = counter;
    const botH = Math.ceil(10 + labelHeight(counter) + 10);
    this.bot = new Panel(this, (GAME_W - bw) / 2, GAME_H - botH - 10, bw, botH, { fill: PAL.night1, border: PAL.dusk3 }).setDepth(6); this.bot.add(counter as any);
    // --- input: only the otter is tappable
    const hit = this.add.zone(this.otter.x, this.otter.y, FW * SCALE - 30, FH * SCALE + 16).setInteractive({ useHandCursor: true }).setDepth(7);
    hit.on('pointerdown', () => this.pet());
    this.time.delayedCall(AUTO_MS, () => this.finish());
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.bobTween?.stop(); });
  }

  private pet() {
    if (this.done) return;
    this.pets++;
    Audio.playSfx('coin');
    this.counter.setText(`PETS ${Math.min(this.pets, PETS_NEEDED)}/${PETS_NEEDED}`);
    // squash + happy face
    this.tweens.add({ targets: this.otter, scaleX: SCALE * 1.12, scaleY: SCALE * 0.88, duration: 70, yoyo: true, ease: 'Quad.Out' });
    this.otter.play('otter_happy'); this.otter.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => { if (!this.done) this.otter.play('otter_idle'); });
    // hearts + bubbles
    for (let i = 0; i < 3; i++) {
      const h = this.add.image(this.otter.x + Phaser.Math.Between(-40, 40), this.otter.y - 30, 'otter_heart').setScale(2).setDepth(8).setAlpha(0.95);
      this.tweens.add({ targets: h, y: h.y - 70 - i * 12, x: h.x + Phaser.Math.Between(-14, 14), alpha: 0, duration: 800 + i * 120, ease: 'Sine.Out', onComplete: () => h.destroy() });
    }
    for (let i = 0; i < 4; i++) {
      const b = this.add.image(this.otter.x + Phaser.Math.Between(-40, 40), this.otter.y + Phaser.Math.Between(-20, 20), 'otter_spark').setScale(2).setDepth(5).setAlpha(0.9);
      this.tweens.add({ targets: b, y: b.y - 30, alpha: 0, scale: 0, duration: 500 + i * 80, onComplete: () => b.destroy() });
    }
    if (this.pets >= PETS_NEEDED) this.celebrate();
  }

  private celebrate() {
    if (this.done) return; this.done = true;
    this.tweens.killTweensOf(this.prompt); this.prompt?.destroy();
    Audio.playSfx('blip'); this.time.delayedCall(120, () => Audio.playSfx('coin')); this.time.delayedCall(600, () => Audio.playSfx('chime'));
    this.otter.play('otter_wriggle');
    this.tweens.add({ targets: this.otter, angle: { from: -8, to: 8 }, duration: 90, yoyo: true, repeat: 5, ease: 'Sine.InOut', onComplete: () => this.otter.setAngle(0) });
    this.tweens.add({ targets: this.cap, alpha: 1, duration: 500, delay: 500 });
    // the status box grows to hold the aftermath: the count, the nick, then the way out
    const bw = 320, inner = bw - 2 * (PAD + 6), counter = this.counter; this.bot?.remove(counter); this.bot?.destroy();
    (counter as any).setPosition(bw / 2, 10);
    const nick = txt(this, bw / 2, 10 + labelHeight(counter) + 6, 'you notice a small nick on your finger', 8, PAL.gray2, { align: 'center', wrap: inner }).setOrigin(0.5, 0).setAlpha(0);
    const cont = txt(this, bw / 2, (nick as any).y + labelHeight(nick) + 6, 'tap to continue', 8, PAL.gray1, { align: 'center', wrap: inner }).setOrigin(0.5, 0).setAlpha(0);
    const botH = Math.ceil((cont as any).y + labelHeight(cont) + 10);
    this.bot = new Panel(this, (GAME_W - bw) / 2, GAME_H - botH - 10, bw, botH, { fill: PAL.night1, border: PAL.dusk3 }).setDepth(6); this.bot.add([counter as any, nick as any, cont as any]);
    this.tweens.add({ targets: nick, alpha: 1, duration: 700, delay: 1500 });
    this.tweens.add({ targets: cont, alpha: 1, duration: 500, delay: 2600 });
    this.time.delayedCall(2600, () => { this.input.once('pointerdown', () => this.finish()); });
    this.time.delayedCall(5200, () => this.finish());
  }

  private finish() {
    if ((this as any)._finished) return; (this as any)._finished = true;
    const cb = this.onDone; this.scene.stop(); cb();
  }

  // ---------------------------------------------------------------- textures
  private buildTextures() {
    const T = this.textures;
    if (!T.exists('otter_sheet')) {
      // 4 frames: 0 idle (curled upright on the shoulder, facing us), 1 blink, 2 paws-up 'pet me', 3 happy squint
      pxSheet(this, 'otter_sheet', FW, FH, 4, (ctx, f) => {
        const body = PAL.earth1, light = PAL.earth2, dark = PAL.earth0, face = PAL.earth3, ink = PAL.ink;
        // tail curling round the front-left, hind flippers
        R(ctx, 9, 36, 14, 5, dark); R(ctx, 7, 33, 5, 6, dark); R(ctx, 9, 36, 12, 1, body);
        R(ctx, 21, 43, 9, 3, dark); R(ctx, 34, 43, 9, 3, dark); P(ctx, 23, 45, ink); P(ctx, 26, 45, ink); P(ctx, 37, 45, ink); P(ctx, 40, 45, ink);
        // body mound + pale chest
        ellipse(ctx, 32, 33, 15, 12, body); ellipse(ctx, 32, 35, 9, 8, light); ellipse(ctx, 31, 34, 6, 5, face);
        // head: ellipse, pale mask, darker crown, ears
        circleFill(ctx, 20, 6, 3, body); circleFill(ctx, 44, 6, 3, body); P(ctx, 20, 6, dark); P(ctx, 44, 6, dark); P(ctx, 19, 5, light);
        ellipse(ctx, 32, 15, 14, 10, body); ellipse(ctx, 32, 18, 10, 6, face); ellipse(ctx, 32, 13, 6, 3, face);
        R(ctx, 24, 6, 10, 1, light); R(ctx, 21, 8, 4, 1, light);                                                     // top-left fur light
        // eyes
        if (f === 1) { R(ctx, 25, 15, 4, 1, ink); R(ctx, 36, 15, 4, 1, ink); }
        else if (f === 3) { P(ctx, 25, 15, ink); R(ctx, 26, 14, 2, 1, ink); P(ctx, 28, 15, ink); P(ctx, 36, 15, ink); R(ctx, 37, 14, 2, 1, ink); P(ctx, 39, 15, ink); R(ctx, 22, 18, 3, 1, PAL.pink); R(ctx, 40, 18, 3, 1, PAL.pink); }
        else { R(ctx, 25, 13, 4, 4, ink); R(ctx, 36, 13, 4, 4, ink); P(ctx, 25, 13, PAL.white); P(ctx, 36, 13, PAL.white); P(ctx, 28, 16, PAL.night2); P(ctx, 39, 16, PAL.night2); }
        // nose, mouth, whiskers
        R(ctx, 30, 18, 5, 3, ink); P(ctx, 31, 18, PAL.gray1); P(ctx, 32, 21, ink); P(ctx, 31, 22, ink); P(ctx, 33, 22, ink);
        for (const [x, y] of [[21, 19], [19, 21], [43, 19], [45, 21]] as const) P(ctx, x, y, PAL.white); P(ctx, 22, 20, PAL.sun3); P(ctx, 42, 20, PAL.sun3);
        // paws: on the jacket (idle), up (pet me), clutching (happy)
        const paw = (x: number, y: number) => { R(ctx, x, y, 6, 6, body); R(ctx, x, y, 6, 1, light); R(ctx, x + 1, y - 1, 4, 2, dark); P(ctx, x + 2, y - 1, ink); P(ctx, x + 4, y - 1, ink); };
        if (f === 2) { paw(18, 20); paw(40, 19); } else if (f === 3) { paw(25, 24); paw(33, 24); } else { paw(23, 29); paw(35, 29); }
        // broad shade on the right of the body and head (light from the top-left), checker at the edge of the shadow
        const img = ctx.getImageData(0, 0, FW, FH), d = img.data, B = [(body >> 16) & 255, (body >> 8) & 255, body & 255], Dk = [(dark >> 16) & 255, (dark >> 8) & 255, dark & 255];
        for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) { const i = (y * FW + x) * 4; if (d[i + 3] && d[i] === B[0] && d[i + 1] === B[1] && d[i + 2] === B[2]) {
          const t = (x - 32) + (y - 22) * 0.45; if (t > 12 || (t > 9 && ((x + y) & 1) === 0)) { d[i] = Dk[0]; d[i + 1] = Dk[1]; d[i + 2] = Dk[2]; } } }
        ctx.putImageData(img, 0, 0);
        outlineSheet(ctx, FW, FH, PAL.ink);
      });
    }
    if (!T.exists('otter_man')) px(this, 'otter_man', 100, 118, ctx => {
      // three-quarter view, turned toward the player's right: navy jacket lit from the top-left, white tee, swept black hair, left hand up steadying the otter
      const j0 = PAL.night1, j1 = PAL.night2, j2 = PAL.night3, skin = PAL.earth3, skinSh = PAL.earth2, skinDk = PAL.earth1, hair = PAL.ink, jeans = PAL.sky0;
      R(ctx, 30, 96, 20, 22, jeans); R(ctx, 54, 96, 20, 22, jeans); R(ctx, 30, 96, 3, 22, PAL.sky1); R(ctx, 70, 96, 4, 22, PAL.night3); R(ctx, 50, 96, 4, 22, PAL.night2);   // jeans
      R(ctx, 26, 44, 52, 52, j1); R(ctx, 22, 48, 60, 40, j1);                                                       // torso + shoulders
      R(ctx, 22, 48, 6, 40, j2); R(ctx, 30, 44, 40, 3, j2); R(ctx, 74, 50, 8, 38, j0); R(ctx, 64, 60, 3, 28, j0);   // lit left, shoulder light, shaded right, fold
      R(ctx, 42, 46, 14, 50, PAL.gray2); R(ctx, 42, 46, 14, 3, PAL.white); R(ctx, 42, 46, 2, 50, PAL.white);         // tee under the open jacket
      R(ctx, 38, 44, 4, 52, j2); R(ctx, 56, 44, 4, 52, j0); R(ctx, 56, 44, 2, 8, j2);                                // lapels
      R(ctx, 22, 86, 60, 3, j0); R(ctx, 22, 86, 60, 1, j2); R(ctx, 30, 70, 6, 4, j0); R(ctx, 31, 70, 4, 1, j2);        // hem, pocket flap
      R(ctx, 74, 52, 10, 34, j1); R(ctx, 80, 52, 4, 34, j0); R(ctx, 74, 84, 10, 6, skin); R(ctx, 74, 88, 10, 2, skinSh);   // right arm hanging, hand
      R(ctx, 16, 30, 14, 26, j1); R(ctx, 16, 30, 4, 26, j2); R(ctx, 26, 34, 4, 22, j0); R(ctx, 15, 27, 16, 4, j2);    // left arm raised + cuff
      R(ctx, 14, 18, 14, 10, skin); R(ctx, 14, 18, 14, 2, PAL.sun3); R(ctx, 24, 20, 4, 8, skinSh); for (const x of [17, 20, 23]) R(ctx, x, 18, 1, 5, skinSh);   // hand, fingers
      // head: three-quarter. skin block, far-side shade, jaw shadow, hair over the top and down the back (left)
      R(ctx, 44, 38, 16, 8, skinSh); R(ctx, 44, 44, 16, 2, skinDk);                                                    // neck
      R(ctx, 36, 12, 30, 30, skin); R(ctx, 36, 12, 7, 30, skinSh); R(ctx, 40, 38, 22, 4, skinSh); R(ctx, 61, 26, 3, 2, PAL.sun3); ctx.clearRect(62, 38, 4, 4); ctx.clearRect(64, 35, 2, 3); R(ctx, 60, 37, 2, 2, skinSh);   // face, far shade, jaw, cheek light, chin corner
      R(ctx, 34, 6, 34, 9, hair); R(ctx, 32, 10, 9, 22, hair); R(ctx, 64, 7, 6, 8, hair); R(ctx, 69, 8, 2, 3, hair); R(ctx, 70, 10, 1, 2, hair);   // hair: top, back, swept front
      for (let i = 0; i < 7; i++) R(ctx, 35 + i * 5, 3 - (i % 2), 4, 4, hair);                                       // tousled crown
      for (let i = 0; i < 6; i++) R(ctx, 43 + i * 3, 13 + (i >> 1), 4, 2, hair);                                   // fringe swept across the brow
      for (const [x, y, w] of [[40, 5, 9], [37, 9, 8], [52, 7, 10], [33, 14, 2], [60, 10, 5]] as const) R(ctx, x, y, w, 1, PAL.night2);   // hair shine, swept back
      R(ctx, 55, 19, 6, 1, hair); R(ctx, 56, 21, 4, 4, PAL.ink); P(ctx, 56, 21, PAL.white); R(ctx, 60, 22, 1, 3, PAL.white);   // brow, eye + white
      R(ctx, 64, 24, 3, 6, skinSh); P(ctx, 66, 29, skinDk); R(ctx, 63, 30, 3, 1, skinSh);                               // nose + nostril
      R(ctx, 57, 34, 6, 1, skinDk); P(ctx, 58, 35, skinSh);                                                            // mouth
      R(ctx, 34, 22, 5, 8, skin); R(ctx, 35, 24, 2, 4, skinSh); P(ctx, 34, 22, skinSh);                                // ear on the near-back side
      outlineSheet(ctx, 100, 118, PAL.ink);
    });
    if (!T.exists('otter_heart')) px(this, 'otter_heart', 9, 8, ctx => {
      const c = PAL.pink; R(ctx, 1, 1, 3, 1, c); R(ctx, 5, 1, 3, 1, c); R(ctx, 1, 2, 7, 2, c); R(ctx, 2, 4, 5, 1, c); R(ctx, 3, 5, 3, 1, c); P(ctx, 4, 6, c);
      P(ctx, 2, 2, PAL.white); R(ctx, 6, 3, 1, 2, PAL.dusk3); outlineSheet(ctx, 9, 8, PAL.ink);
    });
    if (!T.exists('otter_spark')) px(this, 'otter_spark', 3, 3, ctx => { R(ctx, 0, 1, 3, 1, PAL.sun3); R(ctx, 1, 0, 1, 3, PAL.sun3); });
    if (!T.exists('otter_crowd')) px(this, 'otter_crowd', 240, 60, ctx => {
      // far crowd: two-tone silhouettes with heads and shoulders, a few pastel tops catching the sign light
      for (let i = 0; i < 26; i++) { const x = (i * 37) % 232, h = 34 + (i % 4) * 5, c = i % 3 === 0 ? PAL.night3 : PAL.night2, top = 60 - h;
        R(ctx, x, top + 8, 9, h - 8, c); R(ctx, x + 2, top, 5, 7, c); R(ctx, x + 2, top, 5, 2, PAL.night1);
        if (i % 5 === 1) R(ctx, x + 1, top + 10, 7, 8, [PAL.dusk2, PAL.sea0, PAL.dusk1][i % 3]); R(ctx, x, top + 8, 1, h - 8, PAL.gray0); }
    });
    if (!T.exists('otter_lights')) px(this, 'otter_lights', GAME_W, 300, ctx => {
      // two sagging strings of bulbs across the street
      for (const [y0, sag] of [[96, 14], [112, 10]] as const) for (let x = 0; x < GAME_W; x += 2) { const y = y0 + Math.sin((x / GAME_W) * Math.PI) * sag; P(ctx, x, y, PAL.gray0);
        if (x % 18 === 0) { const c = [PAL.sun3, PAL.pink, PAL.sea3, PAL.sun2][(x / 18) % 4]; R(ctx, x - 1, y + 1, 3, 4, PAL.ink); R(ctx, x, y + 1, 1, 3, c); P(ctx, x, y + 1, PAL.white); } }
    });
    if (!T.exists('otter_street')) px(this, 'otter_street', GAME_W, GAME_H, ctx => {
      // dusk sky, banded with dithered seams
      ditherGradient(ctx, 0, 0, GAME_W, 240, [PAL.dusk0, PAL.dusk1, PAL.dusk2, PAL.sun0, PAL.sun1], 4);
      for (let i = 0; i < 18; i++) P(ctx, (i * 71) % GAME_W, 6 + (i * 13) % 50, PAL.sun3);
      // buildings either side, receding: lit left edge, shaded right edge, roof ledge, lit and dark windows
      for (const [x, w, h, c] of [[0, 70, 200, PAL.night1], [70, 50, 170, PAL.night2], [120, 40, 150, PAL.night1], [200, 40, 150, PAL.night1], [240, 50, 170, PAL.night2], [290, 70, 200, PAL.night1]] as const) {
        const y = 236 - h; R(ctx, x, y, w, h, c); R(ctx, x, y, w, 3, PAL.night3); R(ctx, x, y + 3, w, 1, PAL.ink); R(ctx, x, y, 2, h, PAL.night3); R(ctx, x + w - 2, y, 2, h, PAL.night0);
        for (let wy = y + 10; wy < 226; wy += 12) for (let wx = x + 6; wx < x + w - 8; wx += 10) { const lit = ((wx * 7 + wy * 3) % 5) < 2; R(ctx, wx, wy, 4, 5, lit ? PAL.sun2 : PAL.night0); if (lit) R(ctx, wx, wy, 4, 1, PAL.sun3); else P(ctx, wx, wy, PAL.night3); }
      }
      // shop signs: pastel + neon boards with an ink rim, a lit top line and a shadow; pixel text
      const signs: [number, number, number, number, number, string][] = [[6, 120, 58, 16, PAL.pink, 'CREPE'], [72, 110, 44, 14, PAL.sun2, 'CAFE'], [296, 118, 58, 16, PAL.neon, 'PURIKURA'], [244, 126, 44, 14, PAL.sun3, '100Y']];
      for (const [x, y, w, h, c, label] of signs) { R(ctx, x - 1, y - 1, w + 2, h + 3, PAL.ink); R(ctx, x, y, w, h, c); R(ctx, x, y, w, 1, PAL.white); R(ctx, x, y + h - 1, w, 1, darker(c)); glyphText(ctx, label, x + 4, y + Math.floor((h - 7) / 2), PAL.ink); }
      // small horizontal katakana-ish signs (glyph blocks, not text)
      for (const [x, y, c] of [[8, 150, PAL.sea3], [300, 148, PAL.pink]] as const) { R(ctx, x - 1, y - 1, 56, 15, PAL.ink); R(ctx, x, y, 54, 12, c); R(ctx, x, y, 54, 1, PAL.white); for (let i = 0; i < 4; i++) { const gx = x + 4 + i * 13; R(ctx, gx, y + 3, 7, 2, PAL.ink); R(ctx, gx + (i % 2) * 4, y + 5, 2, 5, PAL.ink); R(ctx, gx + 5 - (i % 2) * 3, y + 6, 2, 4, PAL.ink); if (i % 3 === 0) R(ctx, gx + 1, y + 9, 5, 1, PAL.ink); } }
      // katakana-ish vertical sign blocks
      for (const [x, y] of [[120, 130], [232, 130]] as const) { R(ctx, x - 1, y - 1, 14, 62, PAL.ink); R(ctx, x, y, 12, 60, PAL.red); R(ctx, x, y, 2, 60, PAL.sun0); for (let i = 0; i < 4; i++) { R(ctx, x + 3, y + 4 + i * 14, 6, 2, PAL.white); R(ctx, x + 3, y + 8 + i * 14, 2, 5, PAL.white); R(ctx, x + 7, y + 7 + i * 14, 2, 6, PAL.white); } }
      // crepe stand, left: striped awning, menu board, counter
      R(ctx, 7, 187, 62, 50, PAL.ink); R(ctx, 8, 188, 60, 48, PAL.earth1); R(ctx, 8, 188, 2, 48, PAL.earth2); R(ctx, 3, 179, 70, 12, PAL.ink);
      for (let i = 0; i < 7; i++) { R(ctx, 4 + i * 10, 180, 5, 10, PAL.pink); R(ctx, 9 + i * 10, 180, 5, 10, PAL.white); } R(ctx, 4, 189, 68, 1, PAL.dusk3);
      R(ctx, 14, 196, 48, 22, PAL.sun3); R(ctx, 14, 196, 48, 1, PAL.white); for (const [cx, c] of [[20, PAL.pink], [36, PAL.sea3], [52, PAL.sun1]] as const) { R(ctx, cx, 202, 8, 12, c); R(ctx, cx + 2, 200, 4, 3, PAL.white); }
      R(ctx, 8, 224, 60, 3, PAL.earth3);
      // street: wet pavement with tile seams, sign reflections and a curb
      R(ctx, 0, 236, GAME_W, 4, PAL.night3); R(ctx, 0, 240, GAME_W, 2, PAL.ink);
      R(ctx, 0, 296, GAME_W, GAME_H - 296, PAL.night1); for (let y = 300; y < GAME_H; y += 16) R(ctx, 0, y, GAME_W, 1, PAL.night2);
      for (let y = 300; y < GAME_H; y += 16) for (let x = ((y / 16) & 1) * 20; x < GAME_W; x += 40) R(ctx, x, y + 1, 1, 15, PAL.night0);
      for (const [x, w, c] of [[6, 58, PAL.pink], [72, 44, PAL.sun2], [296, 58, PAL.neon], [244, 44, PAL.sun3], [120, 12, PAL.red], [232, 12, PAL.red]] as const)   // shimmering dashes that thin out with distance
        for (let y = 302; y < 380; y += 3) for (let xx = (y & 4) ? 2 : 0; xx < w; xx += 5) if (((xx * 7 + y * 13) % 97) / 97 > (y - 302) / 78) R(ctx, x + xx, y, 3, 1, c);
      for (let i = 0; i < 40; i++) P(ctx, (i * 53) % GAME_W, 300 + (i * 29) % 300, PAL.night3);
      // vignette
      for (let y = 0; y < GAME_H; y += 2) for (let x = 0; x < GAME_W; x += 2) { const dd = Math.hypot(x - GAME_W / 2, y - 320) / 360; if (dd > 0.9 && ((x + y) & 3) === 0) P(ctx, x, y, PAL.night0); }
    });
  }
}

function ellipse(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, c: number) {
  for (let y = -ry; y <= ry; y++) { const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y / (ry + 0.5)) ** 2))); R(ctx, cx - hw, cy + y, hw * 2 + 1, 1, c); }
}
function circleFill(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, c: number) { ellipse(ctx, cx, cy, r, r, c); }
function outlineSheet(ctx: CanvasRenderingContext2D, w: number, h: number, c: number) {
  const img = ctx.getImageData(0, 0, w, h); const d = img.data; const solid = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0;
  const out: [number, number][] = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!solid(x, y) && (solid(x + 1, y) || solid(x - 1, y) || solid(x, y + 1) || solid(x, y - 1))) out.push([x, y]);
  for (const [x, y] of out) P(ctx, x, y, c);
}
function glyphText(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, c: number) {
  const G = __glyphs(); let cx = x; for (const ch of s) { const pat = G[ch] || G['?']; if (ch !== ' ') glyph(ctx, pat, cx, y, c, 1); cx += 6; }
}
export default OtterScene;
