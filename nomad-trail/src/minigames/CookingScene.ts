import Phaser from 'phaser';
import { Audio } from '../audio/synth';
import { PAL } from '../core/palette';
import { MINIGAME_KEYS, type Dish, type DishStep, type MinigameLaunch } from '../core/types';
import { MinigameFrame, Meter, W, H, clamp, normalizeLaunch, panel, txt } from './_shared';
import { drawDish, layerCount, DISH_TEX_W, DISH_TEX_H } from './dishArt';
import { ShakeDetector } from './motion';
import { kitchenTex, plate } from './workout/art';
import { darker, lighter as lighterOf } from '../art/pixel';
import { labelHeight, fitLabel, measureText, type Label } from '../ui/theme';

const DEFAULT_DISH: Dish = { id: 'dalbhat', name: 'Dal Bhat', city: 'kathmandu', ingredients: ['lentils', 'rice', 'spinach', 'cumin'], health: 20, mood: 10,
  steps: [{ kind: 'chop', count: 6 }, { kind: 'pour', count: 1 }, { kind: 'stir', count: 3 }, { kind: 'season', count: 4 }, { kind: 'flip', count: 3 }, { kind: 'knead', count: 12 }] };

const STEP_TEXT: Record<DishStep['kind'], string> = {
  chop: 'TAP to chop: one cut per tap, keep a steady rhythm', slice: 'DRAG the knife onto the line, slide up and down', stir: 'DRAG in circles to stir', flip: 'TAP at the top of the toss',
  season: 'TAP exactly the right number of times, then wait', pour: 'HOLD to pour, release inside the band', knead: 'TAP fast to knead',
  grill: 'HOLD to sear, release in the golden band', dice: 'TAP the cubes in the order they lit up', roll: 'SWIPE left to right to roll',
  simmer: 'TAP to add heat, keep the needle in the green', shake: 'SHAKE your phone (or swipe left and right)', fold: 'DRAG along the dotted path',
  plate: 'DRAG each garnish onto its spot', skewer: 'TAP as each piece crosses the skewer',
};

/** 'Chop the pineapple' rather than 'CHOP!': the step's `what` names the ingredient when the data has it. */
const STEP_VERB: Record<string, string> = { chop: 'Chop', slice: 'Slice', dice: 'Dice', stir: 'Stir', simmer: 'Simmer', pour: 'Pour', flip: 'Flip', grill: 'Grill', skewer: 'Skewer', knead: 'Knead', roll: 'Roll', fold: 'Fold', season: 'Season', shake: 'Shake', plate: 'Plate' };
export function stepLabel(st: { kind: string; what?: string }): string { const v = STEP_VERB[st.kind] ?? st.kind; if (!st.what) return `${v}!`; const w = st.what.startsWith('the ') ? st.what : `the ${st.what}`; return `${v} ${w}`; }
/** Cooking-Mama style: a dish is a sequence of micro-tasks. Score = mean accuracy. */
export class CookingScene extends Phaser.Scene {
  private frame!: MinigameFrame; private launch!: MinigameLaunch; private dish!: Dish; private cityLabel = ''; private dull = false;
  /** timing / target multiplier; the Airbnb's dull knife (payload.dullKnives) tightens every step by 30% */
  /* round 103: Cody asked for every cooking step to be a little harder. One multiplier, so every step that reads
     a timing window or a target size narrows together and the dull-knife penalty still stacks on top. */
  private win() { return this.frame.window * 0.85 * (this.dull ? 0.7 : 1); }
  private stepIdx = 0; private accuracies: number[] = [];
  private work!: Phaser.GameObjects.Graphics; private plateImg!: Phaser.GameObjects.Image; private layersTotal = 0; private stepText!: Phaser.GameObjects.Text; private hint!: Phaser.GameObjects.Text;
  private topPlate: Phaser.GameObjects.GameObject[] = []; private meter!: Meter; private cleanup: (() => void)[] = []; private stepTimer?: Phaser.Time.TimerEvent;
  /** phone shake detection for the SHAKE step; permission is requested inside the READY tap */ motion = new ShakeDetector(); private readyAt = 0;

  constructor() { super(MINIGAME_KEYS.cooking); }
  init(data: any) {
    this.launch = normalizeLaunch(data); const p = this.launch.payload || {}; this.dull = !!p.dullKnives;
    const raw: Dish = (p.steps ? p : p.dish && p.dish.steps ? p.dish : DEFAULT_DISH) as Dish;
    this.dish = { ...raw, steps: raw.steps.slice(0, 5) };            // at most 5 steps so a dish fits the play cap
    // city tie: payload.cityName (pretty) > payload.city (id) > dish.city (id)
    this.cityLabel = String(p.cityName || p.city || raw.city || '').replace(/[-_]/g, ' ');
    this.stepIdx = 0; this.accuracies = []; this.cleanup = [];
  }

  create() {
    this.frame = new MinigameFrame(this, this.launch, this.dish.name); this.frame.musicLoop = 'cooking';
    this.cameras.main.setBackgroundColor(PAL.night1);
    // the kitchen: tiled backsplash, a shelf where the dish builds up, a butcher-block counter for the work
    this.add.image(W / 2, H / 2, kitchenTex(this)).setDepth(0);
    this.layersTotal = layerCount(this.dish.id, this.dish.art);
    this.plateImg = this.add.image(W / 2, 200, drawDish(this, this.dish.id, 0, this.dish.art)).setDepth(2).setScale(2);
    /* the dish's city and ingredients on one plate under the HUD, wrapping inside it */
    { const lines = [this.cityLabel ? `A ${this.cityLabel.toUpperCase()} DISH` : '', this.dish.ingredients.join(' · ')].filter(Boolean);
      const a = txt(this, W / 2, 0, lines[0], 9, PAL.sun3).setDepth(5) as any, b2 = lines[1] ? txt(this, W / 2, 0, lines[1], 9, PAL.gray2).setDepth(5) as any : undefined;
      for (const l of [a, b2]) if (l) { l.setOrigin(0.5, 0); l.setWordWrapWidth(W - 40); }
      const h1 = Math.ceil(a.height), h2 = b2 ? Math.ceil(b2.height) + 2 : 0; const pg = panel(this, 10, 34, W - 20, h1 + h2 + 12, PAL.night1, PAL.night3).setDepth(4); a.setPosition(W / 2, 34 + 6); b2?.setPosition(W / 2, 34 + 6 + h1 + 2); this.topPlate = [pg, a, b2].filter(Boolean); }
    this.stepText = plate(this, txt(this, W / 2, 330, '', 14, PAL.sun2).setDepth(5));
    panel(this, 10, 592, W - 20, 42, PAL.night1, PAL.night3).setDepth(4);
    this.hint = txt(this, W / 2, 613, '', 10, PAL.white).setDepth(5); this.hint.setWordWrapWidth(W - 40);
    this.work = this.add.graphics().setDepth(4);
    this.meter = new Meter(this, 30, 576, W - 60, 8);
    this.frame.hud(); this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.motion.stop());
    this.frame.scoreNow = () => { const done = this.accuracies; return done.length ? (done.reduce((a, b) => a + b, 0) / done.length) * 100 * (0.6 + 0.4 * done.length / this.dish.steps.length) : 40; };
    this.frame.intro(`${this.dish.steps.length} steps. Each one shows what to do.` + (this.dull ? ' DULL KNIFE: every step needs more precision.' : ''), () => { this.readyAt = this.time.now; if (this.dish.steps.some(st => st.kind === 'shake')) this.motion.request(); this.nextStep(); }, { height: 400, hero: { key: drawDish(this, this.dish.id, undefined, this.dish.art), scale: 2 }, extra: (s, add) => {
      const top = H / 2 - 200;
      add(txt(s, W / 2, top + 108, this.dish.ingredients.join(' · '), 9, PAL.gray2));
      /* step chain: lines break only between steps, and a wrapped line starts with the arrow (never ends on one) */
      { const ks = this.dish.steps.map(st => st.kind.toUpperCase()), ls: string[] = []; let cur = '';
        for (const k of ks) { const c = cur ? `${cur}  →  ${k}` : (ls.length ? `→  ${k}` : k); if (cur && measureText(c, 10).w > W - 80) { ls.push(cur); cur = `→  ${k}`; } else cur = c; } if (cur) ls.push(cur);
        add(txt(s, W / 2, top + 132, ls.join('\n'), 10, PAL.neon)); }
      add(txt(s, W / 2, top + 168, 'each step tells you the gesture', 8, PAL.gray1));
    } });
  }

  update(_t: number, dt: number) { this.frame.update(dt); }

  /** Reveal layers in proportion to completed steps: the vessel first, the finished dish on the last step. */
  private drawPlate(finalReveal = false) {
    const steps = Math.max(1, this.dish.steps.length);
    const shown = finalReveal ? this.layersTotal : Math.floor((this.stepIdx / steps) * this.layersTotal);
    const key = drawDish(this, this.dish.id, shown, this.dish.art);
    if (this.plateImg.texture.key !== key) { this.plateImg.setTexture(key); this.tweens.add({ targets: this.plateImg, scaleY: { from: 1.85, to: 2 }, duration: 160, ease: 'Back.Out' }); }
  }
  /** The finished dish, big and centred, with a treatment for how well it went: sparkle (90+), plain (50-90), a bit burnt (30-50), questionable (<30). */
  private finalReveal(score01: number) {
    this.drawPlate(true); const pct = score01 * 100; const cx = W / 2, cy = 250;
    this.frame.pauseCap();
    const grade = pct >= 90 ? 'kiss' : pct >= 50 ? 'good' : pct >= 30 ? 'burnt' : 'bad';
    const label = { kiss: "CHEF'S KISS", good: 'GOOD', burnt: 'A BIT BURNT', bad: 'QUESTIONABLE' }[grade]; const color = { kiss: PAL.sun2, good: PAL.neon, burnt: PAL.earth2, bad: PAL.grass2 }[grade];
    this.plateImg.setDepth(8); this.tweens.add({ targets: this.plateImg, x: cx, y: cy, scale: 3, duration: 420, ease: 'Back.Out' });   // integer scale: the pixels stay square
    if (grade === 'burnt' || grade === 'bad') this.plateImg.setTexture(this.spoiled(this.plateImg.texture.key, grade));   // shaded along the palette ramps, outline kept (a tint muddied it)
    if (grade === 'bad') this.tweens.add({ targets: this.plateImg, angle: { from: -3, to: 3 }, duration: 260, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });   // queasy wobble
    if (grade === 'kiss') { const glow = this.add.rectangle(cx, cy, 340, 220, PAL.sun1, 0.22).setDepth(7).setBlendMode(Phaser.BlendModes.ADD); this.tweens.add({ targets: glow, alpha: 0, scaleX: 1.2, scaleY: 1.2, duration: 1400 });
      for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; const sp = this.add.rectangle(cx + Math.cos(a) * 90, cy + Math.sin(a) * 50, 5, 5, i % 2 ? PAL.sun3 : PAL.white).setDepth(9).setAlpha(0); this.tweens.add({ targets: sp, alpha: { from: 1, to: 0 }, scale: { from: 1.6, to: 0.3 }, x: cx + Math.cos(a) * 150, y: cy + Math.sin(a) * 90, duration: 800, delay: 150 + i * 50, onComplete: () => sp.destroy() }); } }
    if (grade === 'burnt' || grade === 'bad') for (let i = 0; i < 4; i++) { const wisp = this.add.graphics().setDepth(9); wisp.fillStyle(grade === 'burnt' ? PAL.gray0 : PAL.grass1, 0.9); for (let k = 0; k < 5; k++) wisp.fillRect(cx - 40 + i * 26 + ((k + i) % 2) * 4, cy - 70 - k * 9, 4, 6); wisp.setAlpha(0); this.tweens.add({ targets: wisp, alpha: { from: 0.9, to: 0 }, y: -36, duration: 1500, delay: i * 140, onComplete: () => wisp.destroy() }); }
    else if (grade === 'good') for (let i = 0; i < 3; i++) { const wisp = this.add.graphics().setDepth(9); wisp.fillStyle(PAL.gray2, 0.9); for (let k = 0; k < 4; k++) wisp.fillRect(cx - 24 + i * 24 + ((k + i) % 2) * 3, cy - 74 - k * 8, 3, 5); wisp.setAlpha(0); this.tweens.add({ targets: wisp, alpha: { from: 0.9, to: 0 }, y: -28, duration: 1300, delay: i * 150, onComplete: () => wisp.destroy() }); }
    /* the dish name and its grade share one dialog box that ends 8 px above the 3x dish (192 px tall); the step plate and the
       ingredients plate step aside so nothing sits under the art. Both labels wrap inside the box. */
    this.stepText.setText(''); this.topPlate.forEach(o => (o as any).setVisible(false));
    const BW = W - 40, nm = txt(this, cx, 0, this.dish.name.toUpperCase(), 12, PAL.white).setDepth(9) as any, gl = txt(this, cx, 0, `${label}  ${Math.round(pct)} / 100`, 14, color).setDepth(9) as any;
    for (const l of [nm, gl]) { l.setOrigin(0.5, 0); l.setWordWrapWidth(BW - 24); l.setCenterAlign?.(); }
    fitLabel(gl as Label, BW - 24, measureText('X', 14).h + 1);   // the grade reads best on one line: step down one size rather than break '97 / 100'
    const hN = Math.ceil(labelHeight(nm as Label)), hG = Math.ceil(labelHeight(gl as Label)), bh = 10 + hN + 6 + hG + 10, by = Math.max(34, cy - (DISH_TEX_H * 3) / 2 - 8 - bh);
    const box = panel(this, 20, by, BW, bh, PAL.night1, color).setDepth(9).setAlpha(0); nm.setPosition(cx, by + 10).setAlpha(0); gl.setPosition(cx, by + 10 + hN + 6).setAlpha(0);
    box.setDepth(8.9); this.children.bringToTop(nm); this.children.bringToTop(gl); this.tweens.add({ targets: [box, nm, gl], alpha: 1, duration: 300, delay: 350 });
    this.time.delayedCall(1500, () => { this.frame.resumeCap(); this.frame.finish(pct, false, { y: 512, keep: [box, this.plateImg, nm, gl] }); });
  }

  /** A burnt / off version of a dish texture: every food pixel one step darker along its palette ramp (burnt), or darker with a
   *  checker of sickly green (bad). Ink outlines and the vessel's edges stay crisp; palette colours only. Cached per key. */
  private spoiled(key: string, grade: 'burnt' | 'bad') {
    const out = `${key}_${grade}`; if (this.textures.exists(out)) return out;
    const src = this.textures.get(key).getSourceImage() as HTMLCanvasElement, c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d')!; x.drawImage(src, 0, 0);
    const img = x.getImageData(0, 0, c.width, c.height), d = img.data;
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const col = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (col === PAL.ink || col === PAL.white || col === PAL.gray2 || col === PAL.gray1) continue;   /* china and steel stay clean: only the food spoils */ const p = i / 4, px = p % c.width, py = (p / c.width) | 0;
      let n = darker(col); if (grade === 'bad' && ((px >> 1) + (py >> 1) * 3) % 7 === 0) n = PAL.grass1; else if (grade === 'burnt' && ((px >> 1) * 5 + (py >> 1) * 3) % 7 === 0) n = darker(n);
      d[i] = (n >> 16) & 255; d[i + 1] = (n >> 8) & 255; d[i + 2] = n & 255; }
    x.putImageData(img, 0, 0); this.textures.addCanvas(out, c); return out;
  }

  private endStep(acc: number) {
    this.cleanup.forEach(f => f()); this.cleanup = []; this.stepTimer?.remove(); this.work.clear();
    const dbg = (this.launch.payload as any)?.debugAccuracy; if (typeof dbg === 'number') acc = dbg;   // harness only
    acc = clamp(acc, 0, 1); this.accuracies.push(acc); Audio.playSfx(acc < 0.5 ? 'cancel' : acc > 0.85 ? 'coin' : 'confirm');
    const g = this.add.graphics().setDepth(6);
    plate(this, txt(this, W / 2, 366, acc > 0.85 ? 'great' : acc > 0.5 ? 'ok' : 'sloppy', 11, acc > 0.85 ? PAL.neon : acc > 0.5 ? PAL.sun2 : PAL.red).setDepth(7).setName('fb'));
    if (acc < 0.5) this.frame.shake();
    this.stepIdx++; this.drawPlate();
    this.time.delayedCall(700, () => { g.destroy(); this.children.list.filter(o => o.name === 'fb').forEach(o => o.destroy()); this.nextStep(); });
  }

  private nextStep() {
    if (this.stepIdx >= this.dish.steps.length) {
      const mean = this.accuracies.reduce((a, b) => a + b, 0) / Math.max(1, this.accuracies.length);
      this.hint.setText(''); this.finalReveal(mean); return;
    }
    const st = this.dish.steps[this.stepIdx];
    this.frame.setProgress(`STEP ${this.stepIdx + 1}/${this.dish.steps.length}`);
    this.stepText.setText(stepLabel(st).toUpperCase()); this.hint.setText(STEP_TEXT[st.kind]);
    const table: Record<DishStep['kind'], () => void> = { chop: () => this.stepChop(st), slice: () => this.stepSlice(st), stir: () => this.stepStir(st), flip: () => this.stepFlip(st), season: () => this.stepSeason(st), pour: () => this.stepPour(st), knead: () => this.stepKnead(st),
      grill: () => this.stepGrill(st), dice: () => this.stepDice(st), roll: () => this.stepRoll(st), simmer: () => this.stepSimmer(st), shake: () => this.stepShake(st), fold: () => this.stepFold(st), plate: () => this.stepPlate(st), skewer: () => this.stepSkewer(st) };
    (table[st.kind] ?? table.season)();
  }

  /** Colours for the ingredient under the knife, picked from the dish's ingredient list (first cuttable match). */
  private ingredientLook(): { body: number; edge: number; inner: number; name: string } {
    const looks: [RegExp, { body: number; edge: number; inner: number }][] = [
      [/onion|shallot|garlic/, { body: PAL.white, edge: PAL.earth3, inner: PAL.sun3 }],
      [/tomato/, { body: PAL.red, edge: PAL.dusk3, inner: PAL.sun2 }],
      [/salmon|lox|tuna/, { body: PAL.pink, edge: PAL.dusk3, inner: PAL.white }],
      [/fish|cod|rockfish|conch|shrimp/, { body: PAL.white, edge: PAL.gray2, inner: PAL.sky3 }],
      [/bread|bagel|bun|pastry|tortilla|noodle|dough/, { body: PAL.earth3, edge: PAL.earth2, inner: PAL.sun3 }],
      [/cheese|curd|cheddar|graukase/, { body: PAL.sun2, edge: PAL.sun1, inner: PAL.sun3 }],
      [/pork|beef|lamb|bison|chicken|haggis|ham|hot dog|weisswurst|belly/, { body: PAL.dusk3, edge: PAL.dusk2, inner: PAL.pink }],
      [/potato|fries|turnip|root|plantain/, { body: PAL.sun3, edge: PAL.earth2, inner: PAL.sun2 }],
      [/cilantro|herb|scallion|cabbage|lettuce|bok choy|vegetable|pepper|fennel|zucchini|spinach|chile|chili/, { body: PAL.grass2, edge: PAL.grass1, inner: PAL.grass3 }],
      [/lime|avocado|pickle|olive|apricot|pineapple|carrot|eggplant/, { body: PAL.grass1, edge: PAL.grass0, inner: PAL.grass3 }],
    ];
    for (const name of this.dish.ingredients) for (const [re, l] of looks) if (re.test(name)) return { ...l, name };
    return { body: PAL.earth3, edge: PAL.earth2, inner: PAL.sun3, name: this.dish.ingredients[0] ?? '' };
  }

  /** A chunky pixel chef's knife with the tip at (x, y). Down (default): blade points down, handle above (chopping).
   *  up = true: blade points UP along the cut line and the handle sits below, under the finger (slicing). */
  private drawKnife(g: Phaser.GameObjects.Graphics, x: number, y: number, up = false) {
    const bladeH = 46, bladeW = 14; const bx = x - bladeW / 2;
    const R = (rx: number, off: number, rw: number, rh: number) => g.fillRect(rx, up ? y - off - rh : y + off, rw, rh);   // off = top offset from the tip in the down orientation (negative = toward the handle)
    g.fillStyle(PAL.ink); R(bx - 2, -bladeH - 2, bladeW + 4, bladeH + 2);                                  // outline
    g.fillStyle(PAL.gray2); R(bx, -bladeH, bladeW, bladeH - 6);                                             // blade body
    if (up) g.fillTriangle(bx, y + 6, bx + bladeW, y + 6, bx, y); else g.fillTriangle(bx, y - 6, bx + bladeW, y - 6, bx, y);   // tip taper
    g.fillStyle(PAL.white); R(bx, -bladeH, 4, bladeH - 8);                                                  // cutting edge highlight
    g.fillStyle(PAL.gray1); R(bx + bladeW - 4, -bladeH, 4, bladeH - 10);                                    // spine shade
    g.fillStyle(PAL.ink); R(bx - 4, -bladeH - 10, bladeW + 8, 10);                                          // bolster
    g.fillStyle(PAL.ink); R(bx - 4, -bladeH - 46, bladeW + 8, 40);                                         // handle outline
    g.fillStyle(PAL.earth0); R(bx - 2, -bladeH - 44, bladeW + 4, 36);                                       // handle
    g.fillStyle(PAL.earth1); R(bx, -bladeH - 42, 4, 32);                                                    // handle highlight
    g.fillStyle(PAL.gray2); R(bx + 4, -bladeH - 36, 4, 4); R(bx + 4, -bladeH - 22, 4, 4);                   // rivets
  }

  /** A stepped ellipse in 2 px rows (no smooth edge), so round props match the pixel sprites. */
  private disc(g: Phaser.GameObjects.Graphics, cx: number, cy: number, rx: number, ry: number, c: number, st = 2) {
    g.fillStyle(c); for (let y = -ry; y < ry; y += st) { const m = (y + st / 2) / ry, hw = Math.round((rx * Math.sqrt(Math.max(0, 1 - m * m))) / st) * st; if (hw > 0) g.fillRect(Math.round(cx - hw), Math.round(cy + y), hw * 2, st); }
  }
  /** disc() with a 2 px ink outline, a lit top-left cap and a shaded bottom crescent (light from the top-left). */
  private ball(g: Phaser.GameObjects.Graphics, cx: number, cy: number, rx: number, ry: number, c: number, hi = lighterOf(c), lo = darker(c)) {
    this.disc(g, cx, cy, rx + 2, ry + 2, PAL.ink); this.disc(g, cx, cy, rx, ry, lo); this.disc(g, cx - 2, cy - 2, rx - 2, ry - 2, c); this.disc(g, cx - rx * 0.35, cy - ry * 0.4, Math.max(2, rx * 0.3), Math.max(2, ry * 0.25), hi);
  }
  /** A light maple chopping board (top x, y, w x h) with an ink outline, a lit top edge, grain and a darker front lip. */
  private drawBoard(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, h: number) {
    g.fillStyle(PAL.ink, 0.45).fillRect(x + 4, y + 6, w, h + 6); g.fillStyle(PAL.ink).fillRect(x - 2, y - 2, w + 4, h + 10);
    g.fillStyle(PAL.earth3).fillRect(x, y, w, h); g.fillStyle(PAL.sun3).fillRect(x, y, w, 2).fillRect(x, y, 2, h); g.fillStyle(PAL.earth2).fillRect(x, y + h, w, 6); g.fillStyle(PAL.earth1).fillRect(x, y + h + 4, w, 2);
    for (let i = 0; i < 4; i++) g.fillStyle(PAL.earth2).fillRect(x + 10 + ((i * 37) % 30), y + 12 + i * Math.floor((h - 18) / 4), w - 40, 1);
    g.fillStyle(PAL.ink).fillRect(x + w - 16, y + 8, 8, 6); g.fillStyle(PAL.earth1).fillRect(x + w - 15, y + 9, 6, 4);   // the hanging hole
  }

  // --- CHOP: tapping. Each tap is one cut at the next dotted line; the piece separates with a hop. Score = cuts done × rhythm evenness.
  private stepChop(st: DishStep) {
    const need = st.count; const look = this.ingredientLook(); const x0 = 70, x1 = W - 70, y = 484, h = 44; const len = x1 - x0;
    let cuts = 0; let drop = 0; const tapTimes: number[] = []; const hops: number[] = Array(need + 1).fill(0);
    const cutX = (i: number) => x0 + (len * (i + 1)) / (need + 1);
    const knife = this.add.graphics().setDepth(5);
    const tick = this.time.addEvent({ delay: 16, loop: true, callback: () => {
      drop = Math.max(0, drop - 0.1); for (let i = 0; i < hops.length; i++) hops[i] = Math.max(0, hops[i] - 0.06);
      this.work.clear();
      this.drawBoard(this.work, x0 - 30, y - 40, len + 60, 84);   // board
      for (let i = 0; i <= need; i++) {                                                                // pieces, left to right
        const sx = i === 0 ? x0 : cutX(i - 1), ex = i === need ? x1 : cutX(i); const loose = i < cuts;
        const ox = loose ? -6 * (cuts - i) : 0, hop = Math.sin(hops[i] * Math.PI) * 12; const px = sx + ox + (loose ? 2 : 0), pw = ex - sx - (loose ? 4 : 0), py = y - h / 2 - hop;
        this.work.fillStyle(PAL.ink).fillRect(px - 1, py - 1, pw + 2, h + 2); this.work.fillStyle(look.edge).fillRect(px, py, pw, h); this.work.fillStyle(look.body).fillRect(px + 3, py + 3, pw - 6, h - 6);
        this.work.fillStyle(look.inner, 0.7).fillRect(px + 6, py + 8, Math.max(2, pw - 12), 6);
        if (loose) { this.work.fillStyle(look.inner).fillRect(px + pw - 4, py + 3, 4, h - 6); }         // cut face
      }
      for (let i = cuts; i < need; i++) { this.work.fillStyle(i === cuts ? PAL.neon : PAL.white, i === cuts ? 0.9 : 0.45); for (let d = 0; d < h; d += 8) this.work.fillRect(cutX(i) - 1, y - h / 2 + d, 2, 4); }   // dotted cut lines
      knife.clear(); const nx = cutX(Math.min(cuts, need - 1)); const lift = cuts >= need ? 26 : 26 - drop * 26 + Math.sin(this.time.now / 180) * 3 * (1 - drop);   // hovers 26 px over the next line, clear of the step title
      this.drawKnife(knife, nx, y - h / 2 + 2 - lift + (drop > 0.7 ? h - 4 : 0));
      this.meter.set(cuts / need);
    } });
    const rhythm = () => { if (tapTimes.length < 3) return 1; const gaps = tapTimes.slice(1).map((t, i) => t - tapTimes[i]); const m = gaps.reduce((a, b) => a + b, 0) / gaps.length; const sd = Math.sqrt(gaps.reduce((a, g) => a + (g - m) ** 2, 0) / gaps.length); return clamp(1 - Math.max(0, sd / Math.max(1, m) - 0.06) * 1.5, 0, 1); };   // 6% jitter is free, then evenness falls off
    const acc = () => (cuts / need) * (0.7 + 0.3 * rhythm());
    const handler = () => { if (cuts >= need) return; tapTimes.push(this.time.now); hops[cuts] = 1; cuts++; drop = 1; Audio.playSfx('chop', 40); if (cuts >= need) this.time.delayedCall(250, () => this.endStep(acc())); };
    this.frame.onTap(handler);
    (this as any).cook = { kind: 'chop', hint: () => ({ cuts, need, nextX: cutX(Math.min(cuts, need - 1)) }), tap: handler };
    this.stepTimer = this.time.delayedCall(need * 700 / this.frame.speed + 1500, () => this.endStep(acc()));
    this.cleanup.push(() => { tick.remove(); knife.destroy(); this.removeTap(handler); (this as any).cook = undefined; });
  }

  // --- SLICE: a guided straight cut. Drag the knife onto the dotted line (it highlights when aligned), slide up and down ~3 strokes per slice.
  private stepSlice(st: DishStep) {
    const need = st.count; const look = this.ingredientLook(); const cx = W / 2, cy = 462, sw = 200, sh = 88; const y0 = cy - sh / 2, y1 = cy + sh / 2;
    let slices = 0, strokes = 0, down = false, lastY = 0, dir = 0, travel = 0, devSum = 0, devN = 0, fx = W - 60, fy = 400; const accs: number[] = []; const marks: { x: number; y: number }[][] = [];
    let cur: { y: number; dx: number }[] = []; const STROKE = 36, TOL = 14, COUNT_TOL = 48;
    const lineX = () => cx - sw / 2 + (sw * (slices + 1)) / (need + 1);
    const knife = this.add.graphics().setDepth(5);
    const draw = () => {
      this.work.clear();
      this.drawBoard(this.work, cx - sw / 2 - 30, y0 - 22, sw + 60, sh + 44);   // board
      this.work.fillStyle(PAL.ink).fillRoundedRect(cx - sw / 2 - 2, y0 - 2, sw + 4, sh + 4, 11); this.work.fillStyle(look.edge).fillRoundedRect(cx - sw / 2, y0, sw, sh, 10); this.work.fillStyle(look.body).fillRoundedRect(cx - sw / 2 + 4, y0 + 4, sw - 8, sh - 8, 8);
      for (let i = 0; i < 4; i++) this.work.fillStyle(look.inner, 0.55).fillRect(cx - sw / 2 + 14, y0 + 14 + i * 18, sw - 28, 4);                           // grain / flesh stripes
      for (const m of marks) { this.work.fillStyle(PAL.ink, 0.85); for (let i = 1; i < m.length; i++) { const a = m[i - 1], b = m[i]; const steps = 4; for (let k = 0; k < steps; k++) { const t = k / steps; this.work.fillRect(Math.round(a.x + (b.x - a.x) * t) - 1, a.y + (b.y - a.y) * t, 3, (b.y - a.y) / steps + 1); } } }   // finished cuts
      if (slices < need) {
        const lx = lineX(); const aligned = down && Math.abs(fx - lx) <= TOL;
        this.work.fillStyle(aligned ? PAL.neon : PAL.white, aligned ? 1 : 0.7); for (let d = 0; d < sh; d += 8) this.work.fillRect(lx - 1, y0 + d, 2, 4);
        if (aligned) this.work.fillStyle(PAL.neon, 0.18).fillRect(lx - 8, y0 - 6, 16, sh + 12);
        for (let k = 0; k < 3; k++) this.work.fillStyle(k < strokes ? PAL.neon : PAL.gray0).fillRect(lx - 14 + k * 10, y1 + 12, 8, 4);                          // stroke pips
      }
      knife.clear(); this.drawKnife(knife, fx, fy - 74, true);   // handle under the finger, blade pointing up along the line
      this.meter.set((slices + Math.min(1, strokes / 3)) / need);
    };
    const finishStroke = () => {
      if (travel < STROKE) return; travel = 0; const lx = lineX(); if (Math.abs(fx - lx) > COUNT_TOL) return;                                                   // knife off the ingredient line: no cut
      strokes++; Audio.playSfx('chop', 60);
      if (strokes >= 3) {
        const meanDev = devN ? devSum / devN : 0; const a = clamp(1 - Math.max(0, meanDev - 4) / 28, 0, 1); accs.push(a);
        const pts = cur.length >= 2 ? cur : [{ y: y0, dx: 0 }, { y: y1, dx: 0 }]; pts.sort((p, q) => p.y - q.y);
        marks.push(pts.map(p => ({ x: lx + clamp(p.dx, -30, 30), y: p.y })));
        slices++; strokes = 0; devSum = 0; devN = 0; cur = []; if (a > 0.85) this.frame.pulse(PAL.neon, 180); else if (a < 0.5) this.frame.shake(80, 0.003);
        if (slices >= need) this.time.delayedCall(250, () => this.endStep(accs.reduce((p, q) => p + q, 0) / accs.length));
      }
    };
    const onDown = (x: number, y: number) => { down = true; fx = x; fy = y; lastY = y; dir = 0; travel = 0; draw(); };
    const onMove = (x: number, y: number) => { if (!down) return; fx = x; fy = y; const lx = lineX(); const dy = y - lastY; lastY = y;
      if (Math.abs(fx - lx) <= COUNT_TOL && y >= y0 - 20 && y <= y1 + 20) { devSum += Math.abs(fx - lx); devN++; if (!cur.length || Math.abs(cur[cur.length - 1].y - y) >= 8) cur.push({ y: clamp(y, y0, y1), dx: fx - lx }); }
      const d = Math.sign(dy); if (d !== 0 && dir !== 0 && d !== dir) finishStroke(); if (d !== 0) dir = d; travel += Math.abs(dy); draw(); };
    const onUp = () => { finishStroke(); down = false; dir = 0; travel = 0; draw(); };
    const pd = (p: Phaser.Input.Pointer) => onDown(p.x, p.y), pm = (p: Phaser.Input.Pointer) => onMove(p.x, p.y), pu = () => onUp();
    this.input.on('pointerdown', pd); this.input.on('pointermove', pm); this.input.on('pointerup', pu);
    const kb = this.input.keyboard; const key = () => { const lx = lineX(); onDown(lx, y0); onMove(lx, y1); onMove(lx, y0); onMove(lx, y1); onUp(); }; kb?.on('keydown-DOWN', key);   // desktop: one clean slice
    (this as any).cook = { kind: 'slice', hint: () => ({ lineX: lineX(), y0, y1, slices, strokes, need, accs: accs.slice() }), down: onDown, move: onMove, up: onUp };
    draw();
    this.stepTimer = this.time.delayedCall(need * 4000 / this.frame.speed + 2000, () => this.endStep(accs.length ? (accs.reduce((p, q) => p + q, 0) / accs.length) * (slices / need) : 0));
    this.cleanup.push(() => { this.input.off('pointerdown', pd); this.input.off('pointermove', pm); this.input.off('pointerup', pu); kb?.off('keydown-DOWN', key); knife.destroy(); (this as any).cook = undefined; });
  }

  // --- STIR: drag circles around the bowl.
  private stepStir(st: DishStep) {
    const cx = W / 2, cy = 450; let lastA: number | null = null, acc = 0; const need = st.count * Math.PI * 2; const spoon = this.add.graphics().setDepth(5); let ang = 0;
    const draw = () => { this.work.clear(); this.work.fillStyle(PAL.ink, 0.45).fillCircle(cx + 5, cy + 7, 72); this.work.fillStyle(PAL.ink).fillCircle(cx, cy, 72); this.work.fillStyle(PAL.sea0).fillCircle(cx, cy, 69); this.work.fillStyle(PAL.sea2).fillCircle(cx - 2, cy - 2, 66); this.work.fillStyle(PAL.sea1).fillCircle(cx, cy, 64);   // a glazed bowl, rim lit top-left
      this.work.fillStyle(PAL.ink).fillCircle(cx, cy, 57); this.work.fillStyle(PAL.sun0).fillCircle(cx, cy, 56); this.work.fillStyle(PAL.sun1).fillCircle(cx + 3, cy + 3, 52); this.work.fillStyle(PAL.sun2).fillRect(cx + 18, cy + 26, 6, 3).fillRect(cx - 30, cy + 10, 4, 3);
      this.work.lineStyle(3, PAL.sun2, 0.6); for (let i = 0; i < 3; i++) this.work.strokeCircle(cx, cy, 20 + i * 14 + Math.sin(acc + i) * 3);
      spoon.clear(); { const sx = Math.round(cx + Math.cos(ang) * 40), sy = Math.round(cy + Math.sin(ang) * 40); spoon.fillStyle(PAL.ink).fillRect(sx - 4, sy - 42, 8, 42).fillCircle(sx, sy, 9); spoon.fillStyle(PAL.earth2).fillRect(sx - 2, sy - 40, 4, 40).fillCircle(sx, sy, 7); spoon.fillStyle(PAL.earth3).fillRect(sx - 2, sy - 40, 2, 38).fillCircle(sx - 2, sy - 2, 3); }   /* wooden spoon */ this.meter.set(acc / need); };
    draw();
    const move = (p: Phaser.Input.Pointer) => { if (!this.frame.active || !p.isDown) return; const a = Math.atan2(p.y - cy, p.x - cx); if (lastA !== null) { let d = a - lastA; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; acc += Math.abs(d) * (1 - 0.3 * this.frame.hard); ang = a; } lastA = a; draw(); if (acc >= need) this.endStep(1); };
    const up = () => { lastA = null; };
    this.input.on('pointermove', move); this.input.on('pointerup', up);
    const kb = this.input.keyboard; const key = kb?.on('keydown-RIGHT', () => { acc += 0.6; ang += 0.6; draw(); if (acc >= need) this.endStep(1); });
    const limit = st.count * 2000 / this.frame.speed + 1200;
    this.stepTimer = this.time.delayedCall(limit, () => this.endStep(acc / need));
    this.cleanup.push(() => { this.input.off('pointermove', move); this.input.off('pointerup', up); key?.off('keydown-RIGHT'); spoon.destroy(); });
  }

  // --- FLIP: tap at the top of the toss.
  private stepFlip(st: DishStep) {
    let t = 0, hits = 0, tries = 0; const need = st.count; const win = 0.14 * this.win() + 0.05; const spd = 1.4 * this.frame.speed;
    const tick = this.time.addEvent({ delay: 16, loop: true, callback: () => {
      t += 0.016 * spd; const ph = (Math.sin(t * Math.PI - Math.PI / 2) + 1) / 2; // 0 in pan, 1 at peak
      this.work.clear(); this.work.fillStyle(PAL.ink).fillRect(W / 2 + 66, 492, 76, 12); this.work.fillStyle(PAL.earth0).fillRect(W / 2 + 74, 494, 66, 8); this.work.fillStyle(PAL.earth1).fillRect(W / 2 + 74, 494, 66, 2);   // the handle
      this.work.fillStyle(PAL.ink).fillEllipse(W / 2, 502, 158, 38); this.work.fillStyle(PAL.gray1).fillEllipse(W / 2, 500, 152, 32); this.work.fillStyle(PAL.night1).fillEllipse(W / 2, 502, 136, 22); this.work.fillStyle(PAL.gray2).fillRect(W / 2 - 60, 488, 40, 2);   // pan: lit rim, dark well
      { const py = 490 - ph * 120, pw = 80, phh = 22 - ph * 6; this.work.fillStyle(PAL.ink).fillEllipse(W / 2, py, pw + 4, phh + 4); this.work.fillStyle(PAL.sun1).fillEllipse(W / 2, py, pw, phh); this.work.fillStyle(PAL.sun2).fillEllipse(W / 2 - 4, py - 2, pw - 14, phh - 8); this.work.fillStyle(PAL.earth2).fillRect(W / 2 + 8, py - 2, 6, 2).fillRect(W / 2 - 16, py + 2, 4, 2); }   // the pancake, browned spots
      this.work.fillStyle(PAL.neon, 0.25).fillRect(W / 2 - 60, 490 - 120 - 14, 120, 28);
      (this.work as any).ph = ph;
    } });
    const h = () => { tries++; const ph = (this.work as any).ph as number; if (ph > 1 - win) { hits++; this.frame.pulse(PAL.neon, 180); Audio.playSfx('blip', 40); this.meter.set(hits / need); } else this.frame.shake(60, 0.002); if (hits >= need) this.endStep(hits / tries); };
    this.frame.onTap(h);
    this.stepTimer = this.time.delayedCall(need * 1700 + 1500, () => this.endStep(hits / Math.max(tries, need) * 0.8));
    this.cleanup.push(() => { tick.remove(); this.removeTap(h); });
  }

  // --- SEASON: tap exactly N times then wait.
  private stepSeason(st: DishStep) {
    let taps = 0; const need = st.count; let idle: Phaser.Time.TimerEvent | undefined;
    const draw = () => { this.work.clear(); this.work.fillStyle(PAL.ink).fillRect(W / 2 - 16, 396, 32, 56); this.work.fillStyle(PAL.white).fillRect(W / 2 - 14, 408, 28, 42); this.work.fillStyle(PAL.gray2).fillRect(W / 2 + 6, 408, 8, 42); this.work.fillStyle(PAL.gray1).fillRect(W / 2 - 14, 398, 28, 10); this.work.fillStyle(PAL.gray2).fillRect(W / 2 - 14, 398, 28, 2); for (let k = 0; k < 3; k++) this.work.fillStyle(PAL.ink).fillRect(W / 2 - 8 + k * 7, 402, 2, 2); this.work.fillStyle(PAL.red).fillRect(W / 2 - 14, 420, 28, 8);   // shaker: glass body, steel cap, label
      for (let i = 0; i < taps; i++) this.work.fillStyle(i < need ? PAL.white : PAL.red).fillCircle(W / 2 - 60 + (i % 8) * 17, 480 + Math.floor(i / 8) * 14, 3);
      plate(this, txt(this, W / 2, 372, `${need} shakes`, 10, PAL.white).setDepth(7).setName('sn')); this.meter.set(Math.min(1, taps / need), taps > need ? PAL.red : PAL.neon); };
    draw();
    const h = () => { taps++; this.children.list.filter(o => o.name === 'sn').forEach(o => o.destroy()); draw(); this.frame.shake(40, 0.001); idle?.remove(); idle = this.time.delayedCall(1100 + this.frame.hard * 300, () => this.endStep(1 - Math.abs(taps - need) / need)); };
    this.frame.onTap(h);
    this.stepTimer = this.time.delayedCall(need * 600 + 3500, () => this.endStep(taps === 0 ? 0 : 1 - Math.abs(taps - need) / need));
    this.cleanup.push(() => { idle?.remove(); this.removeTap(h); this.children.list.filter(o => o.name === 'sn').forEach(o => o.destroy()); });
  }

  // --- POUR: hold to fill, release inside the band.
  private stepPour(_st: DishStep) {
    let fill = 0, holding = false, done = false; const bandW = 0.16 * this.win() + 0.05; const bandC = 0.72; const rate = 0.55 * this.frame.speed;
    const tick = this.time.addEvent({ delay: 16, loop: true, callback: () => { if (holding) fill = Math.min(1.05, fill + 0.016 * rate);
      this.work.clear(); this.work.fillStyle(PAL.ink).fillRect(W / 2 - 42, 378, 84, 134); this.work.fillStyle(PAL.gray2).fillRect(W / 2 - 40, 380, 80, 130); this.work.fillStyle(PAL.night1).fillRect(W / 2 - 36, 384, 72, 122); for (let k = 1; k < 6; k++) this.work.fillStyle(PAL.gray1).fillRect(W / 2 - 36, 384 + k * 20, 10, 1);   // measuring jug with ticks
      this.work.fillStyle(PAL.neon, 0.35).fillRect(W / 2 - 36, 506 - (bandC + bandW / 2) * 122, 72, bandW * 122);
      this.work.fillStyle(PAL.sea2).fillRect(W / 2 - 36, 506 - Math.min(1, fill) * 122, 72, Math.min(1, fill) * 122);
      if (holding) { this.work.fillStyle(PAL.sea3).fillRect(W / 2 - 3, 352, 6, 506 - Math.min(1, fill) * 122 - 352); }
      this.work.fillStyle(PAL.white, 0.5).fillRect(W / 2 - 34, 388, 3, 110); this.meter.set(Math.min(1, fill), PAL.sea2, [bandC - bandW / 2, bandC + bandW / 2]);
      if (fill > 1.04 && !done) { done = true; this.endStep(0.1); } } });
    const down = () => { if (this.frame.active) holding = true; }; const up = () => { if (!holding || done) return; holding = false; done = true; const d = Math.abs(fill - bandC); this.endStep(d <= bandW / 2 ? 1 : clamp(1 - (d - bandW / 2) / 0.3, 0, 0.7)); };
    this.input.on('pointerdown', down); this.input.on('pointerup', up);
    const kb = this.input.keyboard; kb?.on('keydown-SPACE', down); kb?.on('keyup-SPACE', up);
    this.stepTimer = this.time.delayedCall(8000, () => { if (!done) { done = true; this.endStep(fill > 0 ? clamp(1 - Math.abs(fill - bandC) / 0.4, 0, 0.5) : 0); } });
    this.cleanup.push(() => { tick.remove(); this.input.off('pointerdown', down); this.input.off('pointerup', up); kb?.off('keydown-SPACE', down); kb?.off('keyup-SPACE', up); });
  }

  // --- KNEAD: rapid taps.
  private stepKnead(st: DishStep) {
    let taps = 0; const need = st.count; let squish = 0; let side = 1;   // side alternates each tap: a slight left/right lean so it reads as kneading
    const tick = this.time.addEvent({ delay: 16, loop: true, callback: () => { squish = Math.max(0, squish - 0.05);
      this.work.clear();
      // ONE dough ball centred on the board. The whole ball squashes (wider, shorter) on each tap and springs back;
      // its shadow and highlight ovals squash by the same proportion and keep their offsets scaled with the ball.
      const sx = 1 + squish * 0.36, sy = 1 - squish * 0.32, cx = W / 2 + side * squish * 10, cy = 460 + squish * 12;
      const rx = 52 * sx, ry = 46 * sy;
      this.work.fillStyle(PAL.ink, 0.25).fillEllipse(W / 2 + side * squish * 4, 460 + 46, rx * 1.1, 14 * sx);   // ground shadow under the ball
      this.work.fillStyle(PAL.earth3).fillEllipse(cx, cy, rx * 2, ry * 2);
      this.work.fillStyle(PAL.earth1, 0.35).fillEllipse(cx + 10 * sx, cy + 14 * sy, 36 * sx, 20 * sy);            // shaded side, squashes with the ball
      this.work.fillStyle(PAL.earth2, 0.5).fillEllipse(cx - 16 * sx, cy - 18 * sy, 26 * sx, 14 * sy);            // highlight, same proportion and offset
      this.meter.set(taps / need); } });
    const h = () => { taps++; squish = 1; side = -side; if (taps >= need) this.endStep(1); };
    this.frame.onTap(h);
    this.stepTimer = this.time.delayedCall(need * 350 / (1 - 0.2 * this.frame.hard) + 1200, () => this.endStep(taps / need));
    this.cleanup.push(() => { tick.remove(); this.removeTap(h); });
  }


  // --- GRILL: hold to sear; the golden band drifts; release inside it. Past the band = burnt.
  private stepGrill(_st: DishStep) {
    let heat = 0, holding = false, done = false, t = 0; const bandW = 0.14 * this.win() + 0.05; const rate = 0.42 * this.frame.speed;
    const tick = this.time.addEvent({ delay: 16, loop: true, callback: () => { t += 0.016; if (holding) heat = Math.min(1.05, heat + 0.016 * rate); const bandC = 0.62 + Math.sin(t * 1.3) * 0.12;
      this.work.clear(); this.work.fillStyle(PAL.ink).fillRect(40, 400, W - 80, 110); for (let i = 0; i < 6; i++) this.work.fillStyle(PAL.gray0).fillRect(44, 404 + i * 18, W - 88, 6);
      const col = heat < 0.35 ? PAL.dusk3 : heat < 0.8 ? PAL.earth2 : heat <= 1 ? PAL.earth0 : PAL.ink; this.work.fillStyle(col).fillRoundedRect(W / 2 - 50, 430, 100, 50, 6); if (heat > 0.35) { this.work.fillStyle(PAL.ink, 0.5); for (let i = 0; i < 3; i++) this.work.fillRect(W / 2 - 40, 440 + i * 14, 80, 3); }
      if (holding) for (let i = 0; i < 5; i++) this.work.fillStyle(PAL.sun0, 0.7).fillTriangle(50 + i * 60, 512, 60 + i * 60, 512, 55 + i * 60, 500 - Math.sin(t * 9 + i) * 6);
      this.meter.set(Math.min(1, heat), PAL.sun0, [bandC - bandW / 2, bandC + bandW / 2]); (this.work as any).bandC = bandC;
      if (heat > 1.04 && !done) { done = true; this.frame.shake(); this.endStep(0.1); } } });
    const down = () => { if (this.frame.active) holding = true; }; const up = () => { if (!holding || done) return; holding = false; done = true; const bandC = (this.work as any).bandC as number; const d = Math.abs(heat - bandC); this.endStep(d <= bandW / 2 ? 1 : clamp(1 - (d - bandW / 2) / 0.3, 0, 0.7)); };
    this.input.on('pointerdown', down); this.input.on('pointerup', up); const kb = this.input.keyboard; kb?.on('keydown-SPACE', down); kb?.on('keyup-SPACE', up);
    this.stepTimer = this.time.delayedCall(8000, () => { if (!done) { done = true; this.endStep(heat > 0 ? 0.4 : 0); } });
    this.cleanup.push(() => { tick.remove(); this.input.off('pointerdown', down); this.input.off('pointerup', up); kb?.off('keydown-SPACE', down); kb?.off('keyup-SPACE', up); });
  }

  // --- DICE: a 3x3 board of cubes lights up in sequence; tap them back in order.
  private stepDice(st: DishStep) {
    const n = clamp(st.count, 3, 6); const cells: number[] = []; let s = (this.stepIdx + 1) * 7919; for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; let c = s % 9; if (cells.length && c === cells[cells.length - 1]) c = (c + 4) % 9; cells.push(c); }
    let showing = true, idx = 0, next = 0, correct = 0, taps = 0; const cx = W / 2, cy = 460, pitch = 52; const lit: Record<number, number> = {};
    const draw = () => { this.work.clear(); this.work.fillStyle(PAL.earth2).fillRoundedRect(cx - 90, cy - 90, 180, 180, 6); for (let i = 0; i < 9; i++) { const x = cx + ((i % 3) - 1) * pitch, y = cy + (Math.floor(i / 3) - 1) * pitch; const on = (lit[i] ?? 0) > 0; this.work.fillStyle(PAL.ink).fillRect(x - 20, y - 18, 40, 40); this.work.fillStyle(on ? PAL.sun2 : PAL.sun3).fillRect(x - 20, y - 20, 40, 40); this.work.fillStyle(on ? PAL.sun1 : PAL.earth3).fillRect(x - 20, y - 20, 40, 6); } this.meter.set(correct / n); };
    draw();
    const showTimer = this.time.addEvent({ delay: 520, repeat: n, callback: () => { Object.keys(lit).forEach(k => lit[+k] = 0); if (idx < n) { lit[cells[idx]] = 1; idx++; } else { showing = false; this.hint.setText('Now TAP them in that order'); } draw(); } });
    const handler = (p?: Phaser.Input.Pointer) => { if (showing || !p) return; const col = Math.round((p.x - cx) / pitch) + 1, row = Math.round((p.y - cy) / pitch) + 1; if (col < 0 || col > 2 || row < 0 || row > 2) return; const cell = row * 3 + col; taps++; if (cell === cells[next]) { correct++; next++; lit[cell] = 1; this.frame.pulse(PAL.neon, 180); draw(); if (next >= n) this.endStep(correct / taps); } else { this.frame.shake(80, 0.003); this.endStep(clamp(correct / n * 0.8, 0.05, 0.8)); } };
    this.frame.onTap(handler);
    this.stepTimer = this.time.delayedCall(520 * (n + 1) + 5500, () => this.endStep(correct / n * 0.7));
    this.cleanup.push(() => { showTimer.remove(); this.removeTap(handler); });
  }

  // --- ROLL: swipe left to right N times; the roll travels across the mat.
  private stepRoll(st: DishStep) {
    const need = st.count; let rolls = 0, downX = -1, prog = 0;
    /* a bamboo mat (ink frame, lit slats), the nori sheet rolled out behind the roll, and the roll itself: nori, rice, filling */
    const draw = () => { const g = this.work; g.clear(); g.fillStyle(PAL.ink).fillRect(28, 418, W - 56, 94); g.fillStyle(PAL.grass0).fillRect(30, 420, W - 60, 90);
      for (let i = 0; i < 12; i++) { const sx = 32 + i * 25; g.fillStyle(PAL.grass1).fillRect(sx, 422, 21, 86); g.fillStyle(PAL.grass2).fillRect(sx, 422, 21, 2).fillRect(sx, 422, 2, 86); g.fillStyle(PAL.grass0).fillRect(sx + 19, 424, 2, 84); }
      g.fillStyle(PAL.earth1).fillRect(30, 440, W - 60, 2).fillRect(30, 488, W - 60, 2);   // the binding strings
      const x = 60 + prog * (W - 120); if (x > 60) { g.fillStyle(PAL.ink).fillRect(58, 453, x - 58, 30); g.fillStyle(PAL.night0).fillRect(60, 455, x - 60, 26); g.fillStyle(PAL.white).fillRect(60, 457, x - 60, 18); g.fillStyle(PAL.gray2).fillRect(60, 473, x - 60, 2); }
      this.disc(g, x, 466, 24, 24, PAL.ink); this.disc(g, x, 466, 22, 22, PAL.night0); this.disc(g, x, 466, 17, 17, PAL.gray2); this.disc(g, x - 1, 465, 15, 15, PAL.white); this.disc(g, x, 466, 7, 7, PAL.dusk2); this.disc(g, x - 1, 465, 5, 5, PAL.red); g.fillStyle(PAL.sun3).fillRect(x - 4, 462, 2, 2);
      g.fillStyle(PAL.night3).fillRect(x - 14, 448, 6, 2);   // a glint on the nori
      for (let i = 0; i < rolls; i++) { g.fillStyle(PAL.ink).fillRect(39 + i * 14, 499, 12, 6); g.fillStyle(PAL.neon).fillRect(40 + i * 14, 500, 10, 4); } this.meter.set(rolls / need); };
    draw();
    const down = (p: Phaser.Input.Pointer) => { downX = p.x; }; const move = (p: Phaser.Input.Pointer) => { if (!p.isDown || downX < 0) return; prog = clamp((p.x - downX) / 160, 0, 1); draw(); };
    const up = (p: Phaser.Input.Pointer) => { if (!this.frame.active || downX < 0) return; if (p.x - downX > 60) { rolls++; this.frame.pulse(PAL.neon, 180); Audio.playSfx('knead', 60); } prog = 0; downX = -1; draw(); if (rolls >= need) this.endStep(1); };
    this.input.on('pointerdown', down); this.input.on('pointermove', move); this.input.on('pointerup', up); const kb = this.input.keyboard; const key = () => { rolls++; draw(); if (rolls >= need) this.endStep(1); }; kb?.on('keydown-RIGHT', key);
    this.stepTimer = this.time.delayedCall(need * 1300 / this.frame.speed + 1500, () => this.endStep(rolls / need));
    this.cleanup.push(() => { this.input.off('pointerdown', down); this.input.off('pointermove', move); this.input.off('pointerup', up); kb?.off('keydown-RIGHT', key); });
  }

  // --- SIMMER: the needle drifts down; tap to add heat; stay in the green, never boil over.
  private stepSimmer(st: DishStep) {
    let temp = 0.5, inBand = 0, total = 0, over = 0; const dur = 5 + st.count * 0.4; const lo = 0.45, hi = 0.7 + 0.05 * this.win(); const drift = 0.11 * this.frame.speed;
    const tick = this.time.addEvent({ delay: 16, loop: true, callback: () => { total += 0.016; temp = Math.max(0, temp - drift * 0.016); if (temp >= lo && temp <= hi) inBand += 0.016; if (temp > 0.9) over += 0.016;
      this.drawPot(temp);
      this.meter.set(temp, temp > 0.9 ? PAL.red : PAL.neon, [lo, hi]); this.meter.marker(0.9, PAL.red); this.frame.setTimer(`${Math.max(0, dur - total).toFixed(0)}s`);
      if (total >= dur) this.endStep(clamp(inBand / dur - over / dur * 0.8, 0, 1)); } });
    const h = () => { temp = Math.min(1, temp + 0.13); }; this.frame.onTap(h);
    this.cleanup.push(() => { tick.remove(); this.removeTap(h); this.frame.setTimer(''); });
  }

  /** The simmer pot on its burner: ink-outlined steel with a lit left side, riveted handles, the sauce at the rim with bubbles
   *  rising by heat, a boil-over when it runs hot, and stepped flames whose height follows the heat (no alpha). */
  private drawPot(temp: number) {
    const g = this.work, cx = W / 2; g.clear();
    g.fillStyle(PAL.ink).fillRect(cx - 56, 472, 112, 10); g.fillStyle(PAL.gray0).fillRect(cx - 54, 474, 108, 6); g.fillStyle(PAL.gray1).fillRect(cx - 54, 474, 108, 2);   // burner grate
    const fh = Math.round(6 + temp * 22); for (let k = 0; k < 5; k++) { const fx = cx - 40 + k * 20, h = fh - (k % 2) * 4; g.fillStyle(PAL.ink).fillRect(fx - 6, 470 - h, 12, h); g.fillStyle(PAL.sun0).fillRect(fx - 4, 470 - h + 2, 8, h - 2); g.fillStyle(PAL.sun2).fillRect(fx - 2, 470 - h + 6, 4, Math.max(0, h - 6)); }
    g.fillStyle(PAL.ink).fillRect(cx - 90, 410, 22, 12).fillRect(cx + 68, 410, 22, 12); g.fillStyle(PAL.earth0).fillRect(cx - 88, 412, 18, 8).fillRect(cx + 70, 412, 18, 8); g.fillStyle(PAL.earth1).fillRect(cx - 88, 412, 18, 2).fillRect(cx + 70, 412, 18, 2);   // handles
    g.fillStyle(PAL.ink).fillRect(cx - 72, 398, 144, 70); g.fillStyle(PAL.gray1).fillRect(cx - 70, 404, 140, 62); g.fillStyle(PAL.gray2).fillRect(cx - 70, 404, 6, 62).fillRect(cx - 58, 404, 2, 62); g.fillStyle(PAL.gray0).fillRect(cx + 58, 404, 12, 62).fillRect(cx - 70, 460, 140, 6);
    g.fillStyle(PAL.ink).fillRect(cx - 76, 394, 152, 10); g.fillStyle(PAL.gray2).fillRect(cx - 74, 396, 148, 2); g.fillStyle(PAL.gray1).fillRect(cx - 74, 398, 148, 4);   // rim
    const hot = temp > 0.9; g.fillStyle(hot ? PAL.sun3 : PAL.sun0).fillRect(cx - 68, 392, 136, 4); g.fillStyle(PAL.sun1).fillRect(cx - 68, 392, 136, 1);   // sauce at the rim
    const bub = Math.floor(temp * 8); for (let i = 0; i < bub; i++) { const bx = cx - 56 + ((i * 37) % 112), by = 386 - ((i * 53 + Math.floor(this.time.now / 60)) % 18); g.fillStyle(PAL.ink).fillRect(bx - 1, by - 1, 6, 6); g.fillStyle(PAL.sun2).fillRect(bx, by, 4, 4); g.fillStyle(PAL.white).fillRect(bx, by, 2, 2); }
    if (hot) { g.fillStyle(PAL.sun3); for (const dx of [-72, -40, 30, 66]) g.fillRect(cx + dx, 396, 6, 18 + (dx & 7)); g.fillStyle(PAL.sun1); for (const dx of [-72, -40, 30, 66]) g.fillRect(cx + dx + 4, 400, 2, 12); }   // boiling over
  }

  /** A steel cocktail shaker (cap, shoulder, tumbler) seen front-on, with ice rattling inside a frosted window. */
  private drawShaker(cx: number, cy: number, count: number) {
    const g = this.work; const T = (x: number, y: number, w: number, h: number, c: number) => g.fillStyle(c).fillRect(Math.round(cx + x), Math.round(cy + y), w, h);
    T(-12, -60, 24, 14, PAL.ink); T(-10, -58, 20, 10, PAL.gray1); T(-10, -58, 4, 10, PAL.gray2); T(4, -58, 6, 10, PAL.gray0);                 // cap
    T(-20, -48, 40, 14, PAL.ink); T(-18, -46, 36, 10, PAL.gray1); T(-18, -46, 6, 10, PAL.gray2); T(10, -46, 8, 10, PAL.gray0);                // shoulder
    T(-26, -36, 52, 90, PAL.ink); T(-24, -34, 48, 86, PAL.gray1); T(-24, -34, 8, 86, PAL.gray2); T(-12, -34, 2, 86, PAL.white); T(14, -34, 10, 86, PAL.gray0);   // tumbler
    T(-24, -36, 48, 2, PAL.white); T(-24, 46, 48, 6, PAL.gray0);
    T(-16, -8, 32, 40, PAL.ink); T(-14, -6, 28, 36, PAL.sky1); T(-14, -6, 28, 4, PAL.sky2);                                                   // the frosted window
    for (let i = 0; i < Math.min(count, 8); i++) { const ix = -12 + (i % 4) * 7, iy = 18 - Math.floor(i / 4) * 9; T(ix, iy, 6, 6, PAL.sky3); T(ix, iy, 3, 3, PAL.white); }   // ice
  }

  // --- SHAKE: alternate swipes / half-taps left, right, left.
  private stepShake(st: DishStep) {
    const need = st.count; let count = 0, last = 0, tilt = 0, jolt = 0; let mode: 'shake' | 'swipe' | 'pending' = this.motion.state === 'yes' ? 'shake' : this.motion.state === 'no' ? 'swipe' : 'pending';
    const stepStart = this.time.now; const label = () => { this.hint.setText(mode === 'shake' ? 'SHAKE your phone' : mode === 'swipe' ? 'SWIPE left and right' : 'SHAKE your phone (or swipe)'); };
    label(); this.hint.setColor(mode === 'shake' ? '#3ef0c8' : '#b4b9c4');
    const tick = this.time.addEvent({ delay: 16, loop: true, callback: () => {
      // pending: motion permission granted but no events yet; 1.5 s after READY (or this step's start) with none → swipe mode. Never blocks.
      if (mode === 'pending') { if (this.motion.state === 'yes') { mode = 'shake'; label(); this.hint.setColor('#3ef0c8'); } else if (this.motion.state === 'no' || this.time.now - Math.max(this.readyAt, stepStart) > 1500) { mode = 'swipe'; label(); this.hint.setColor('#b4b9c4'); } }
      tilt *= 0.86; jolt *= 0.8; this.work.clear(); const cx = W / 2 + tilt * 30, cy = 460 + jolt * 8;
      this.drawShaker(cx, cy, count);
      if (jolt > 0.2) { this.work.fillStyle(PAL.white); this.work.fillRect(cx - 40, cy - 30, 8, 3).fillRect(cx + 32, cy - 30, 8, 3).fillRect(cx - 44, cy + 10, 8, 3).fillRect(cx + 36, cy + 10, 8, 3); }   // motion lines
      if (mode === 'shake') { this.work.fillStyle(PAL.neon); for (let k = 0; k < 3; k++) this.work.fillRect(cx - 70 - k * 8, cy - 4 + k * 3, 4, 8 - k * 2).fillRect(cx + 66 + k * 8, cy - 4 + k * 3, 4, 8 - k * 2); }
      this.meter.set(count / need); } });
    const shake = (dir: number) => { if (!this.frame.active || count >= need) return; count++; last = dir; tilt = dir; jolt = 1; this.frame.pulse(PAL.sky2, 180); Audio.playSfx('whoosh', 80); if (count >= need) this.endStep(1); };
    const swing = (dir: number) => { if (mode === 'shake') return; if (dir !== last) shake(dir); else this.frame.shake(50, 0.002); };
    this.motion.onShake = dir => { if (mode !== 'swipe') shake(dir); };
    let downX = 0; const down = (p: Phaser.Input.Pointer) => { downX = p.x; }; const up = (p: Phaser.Input.Pointer) => { const dx = p.x - downX; swing(Math.abs(dx) > 20 ? (dx < 0 ? -1 : 1) : (p.x < W / 2 ? -1 : 1)); };
    this.input.on('pointerdown', down); this.input.on('pointerup', up); const kb = this.input.keyboard; const l = () => swing(-1), r = () => swing(1); kb?.on('keydown-LEFT', l); kb?.on('keydown-RIGHT', r);
    (this as any).cook = { kind: 'shake', hint: () => ({ mode, count, need }), swing };
    this.stepTimer = this.time.delayedCall(need * 650 / this.frame.speed + 1500 + (mode === 'pending' ? 1500 : 0), () => this.endStep(count / need));
    this.cleanup.push(() => { tick.remove(); this.motion.onShake = undefined; this.input.off('pointerdown', down); this.input.off('pointerup', up); kb?.off('keydown-LEFT', l); kb?.off('keydown-RIGHT', r); (this as any).cook = undefined; });
  }

  // --- FOLD: drag along a dotted path A -> bend -> B, N times.
  private stepFold(st: DishStep) {
    const need = st.count; let folds = 0, wp = 0, tracing = false; const pts = [{ x: 70, y: 500 }, { x: W / 2, y: 410 }, { x: W - 70, y: 500 }]; const R = 34 * this.win() + 14;
    /* a round of dough (stepped edge, ink outline, lit rim) with the folded flap growing per fold; the path is chunky dots, the stops boxed */
    const draw = (px?: number, py?: number) => { const g = this.work; g.clear(); this.disc(g, W / 2, 470, 102, 47, PAL.ink); this.disc(g, W / 2, 470, 100, 45, PAL.earth2); this.disc(g, W / 2 - 2, 468, 94, 40, PAL.earth3); this.disc(g, W / 2 - 4, 466, 86, 34, PAL.sun3);
      for (let k = 0; k < 9; k++) g.fillStyle(PAL.earth3).fillRect(W / 2 - 60 + ((k * 41) % 120), 452 + ((k * 23) % 30), 4, 2);   // flour freckles
      if (folds > 0) { const ty = 430 - folds * 6; g.fillStyle(PAL.ink).fillTriangle(W / 2 - 94, 472, W / 2 + 94, 472, W / 2, ty - 3); g.fillStyle(PAL.earth2).fillTriangle(W / 2 - 88, 470, W / 2 + 88, 470, W / 2, ty); g.fillStyle(PAL.earth3).fillTriangle(W / 2 - 70, 466, W / 2 + 40, 466, W / 2, ty + 8); }
      for (let i = 0; i < pts.length - 1; i++) for (let k = 1; k < 8; k++) { const t = k / 8, dx = Math.round(pts[i].x + (pts[i + 1].x - pts[i].x) * t), dy = Math.round(pts[i].y + (pts[i + 1].y - pts[i].y) * t); g.fillStyle(PAL.ink).fillRect(dx - 3, dy - 3, 6, 6); g.fillStyle(PAL.gray2).fillRect(dx - 2, dy - 2, 4, 4); }
      pts.forEach((q, i) => { const r = i === wp ? 9 : 6; g.fillStyle(PAL.ink).fillRect(q.x - r - 2, q.y - r - 2, 2 * r + 4, 2 * r + 4); g.fillStyle(i < wp ? PAL.neon : i === wp ? PAL.sun2 : PAL.gray1).fillRect(q.x - r, q.y - r, 2 * r, 2 * r); g.fillStyle(PAL.white).fillRect(q.x - r, q.y - r, 2 * r, 2); });
      if (px !== undefined) { g.fillStyle(PAL.ink).fillRect(px - 6, py! - 6, 12, 12); g.fillStyle(PAL.white).fillRect(px - 4, py! - 4, 8, 8); } this.meter.set(folds / need); };
    draw();
    const near = (q: { x: number; y: number }, p: Phaser.Input.Pointer) => Math.hypot(p.x - q.x, p.y - q.y) < R;
    const down = (p: Phaser.Input.Pointer) => { if (near(pts[0], p)) { tracing = true; wp = 1; draw(p.x, p.y); } };
    const move = (p: Phaser.Input.Pointer) => { if (!tracing || !p.isDown) return; if (wp < pts.length && near(pts[wp], p)) { wp++; this.frame.pulse(PAL.neon, 180); Audio.playSfx('blip', 60); } draw(p.x, p.y); if (wp >= pts.length) { tracing = false; folds++; wp = 0; draw(); if (folds >= need) this.endStep(1); } };
    const up = () => { if (tracing) { tracing = false; wp = 0; this.frame.shake(50, 0.002); draw(); } };
    this.input.on('pointerdown', down); this.input.on('pointermove', move); this.input.on('pointerup', up); const kb = this.input.keyboard; const key = () => { folds++; draw(); if (folds >= need) this.endStep(1); }; kb?.on('keydown-DOWN', key);
    this.stepTimer = this.time.delayedCall(need * 2200 / this.frame.speed + 1500, () => this.endStep(folds / need));
    this.cleanup.push(() => { this.input.off('pointerdown', down); this.input.off('pointermove', move); this.input.off('pointerup', up); kb?.off('keydown-DOWN', key); });
  }

  // --- PLATE: drag garnishes onto their marked spots.
  private stepPlate(st: DishStep) {
    const n = clamp(st.count, 2, 3); const cols = [PAL.grass2, PAL.red, PAL.sun2]; const targets = Array.from({ length: n }, (_, i) => ({ x: W / 2 - (n - 1) * 34 + i * 68, y: 445 })); const items = Array.from({ length: n }, (_, i) => ({ x: 60 + i * ((W - 120) / Math.max(1, n - 1)), y: 560, placed: false, drag: false }));
    if (n === 1) items[0].x = W / 2; let placed = 0; const R = 26 * this.win() + 10;
    /* a china plate (stepped ink rim, lit top-left, shaded well), bracketed drop spots, garnish pips with an ink edge and a highlight */
    const draw = () => { const g = this.work; g.clear(); this.disc(g, W / 2 + 3, 454, 120, 45, PAL.night1); this.disc(g, W / 2, 450, 120, 45, PAL.ink); this.disc(g, W / 2, 450, 118, 43, PAL.gray2); this.disc(g, W / 2 - 2, 448, 114, 40, PAL.white);
      this.disc(g, W / 2, 450, 92, 32, PAL.gray2); this.disc(g, W / 2 + 2, 452, 88, 29, PAL.gray1); this.disc(g, W / 2 - 1, 449, 86, 28, PAL.white); g.fillStyle(PAL.gray2).fillRect(W / 2 + 30, 470, 40, 2);
      targets.forEach((t, i) => { if (items[i].placed) return; g.fillStyle(PAL.gray1); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.fillRect(t.x + sx * 14 - (sx > 0 ? 6 : 0), t.y + sy * 14 - (sy > 0 ? 2 : 0), 6, 2).fillRect(t.x + sx * 14 - (sx > 0 ? 2 : 0), t.y + sy * 14 - (sy > 0 ? 6 : 0), 2, 6); });
      items.forEach((it, i) => this.ball(g, it.x, it.y, 11, 11, cols[i])); this.meter.set(placed / n); };
    draw();
    const down = (p: Phaser.Input.Pointer) => { const it = items.find(i => !i.placed && Math.hypot(p.x - i.x, p.y - i.y) < 30); if (it) it.drag = true; };
    const move = (p: Phaser.Input.Pointer) => { const it = items.find(i => i.drag); if (!it || !p.isDown) return; it.x = p.x; it.y = p.y; draw(); };
    const up = () => { const idx = items.findIndex(i => i.drag); if (idx < 0) return; const it = items[idx]; it.drag = false; const t = targets[idx]; if (Math.hypot(it.x - t.x, it.y - t.y) < R) { it.x = t.x; it.y = t.y; it.placed = true; placed++; this.frame.pulse(PAL.neon, 180); } else { it.x = 60 + idx * ((W - 120) / Math.max(1, n - 1)); it.y = 560; this.frame.shake(50, 0.002); } draw(); if (placed >= n) this.endStep(1); };
    this.input.on('pointerdown', down); this.input.on('pointermove', move); this.input.on('pointerup', up); const kb = this.input.keyboard; const key = () => { const it = items.find(i => !i.placed); if (it) { const idx = items.indexOf(it); it.x = targets[idx].x; it.y = targets[idx].y; it.placed = true; placed++; draw(); if (placed >= n) this.endStep(1); } }; kb?.on('keydown-UP', key);
    this.stepTimer = this.time.delayedCall(n * 2600 / this.frame.speed + 1500, () => this.endStep(placed / n));
    this.cleanup.push(() => { this.input.off('pointerdown', down); this.input.off('pointermove', move); this.input.off('pointerup', up); kb?.off('keydown-UP', key); });
  }

  // --- SKEWER: pieces slide across; tap as each one crosses the skewer line.
  private stepSkewer(st: DishStep) {
    const need = st.count; const cols = [PAL.sun0, PAL.grass2, PAL.red, PAL.sun2, PAL.earth2]; const pieces = Array.from({ length: need }, (_, i) => ({ x: -30 - i * 70, hit: false, gone: false })); let hits = 0, tries = 0; const spd = 120 * this.frame.speed; const zone = 16 * this.win() + 8; const sx = W / 2;
    const tick = this.time.addEvent({ delay: 16, loop: true, callback: () => { this.work.clear(); this.work.fillStyle(PAL.gray0).fillRect(0, 430, W, 60); this.work.fillStyle(PAL.earth1).fillRect(sx - 3, 380, 6, 160); this.work.fillStyle(PAL.earth0).fillRect(sx - 5, 372, 10, 8); this.work.fillStyle(PAL.neon, 0.25).fillRect(sx - zone, 430, zone * 2, 60);
      let allGone = true; pieces.forEach((pc, i) => { if (pc.gone || pc.hit) return; allGone = false; pc.x += spd * 0.016; if (pc.x > W + 30) { pc.gone = true; return; } this.work.fillStyle(PAL.ink).fillRect(pc.x - 15, 445, 30, 30); this.work.fillStyle(cols[i % cols.length]).fillRect(pc.x - 13, 447, 26, 26); });
      let k = 0; pieces.forEach((pc, i) => { if (!pc.hit) return; const y = 410 - k * 22; this.work.fillStyle(PAL.ink).fillRect(sx - 13, y - 11, 26, 22); this.work.fillStyle(cols[i % cols.length]).fillRect(sx - 11, y - 9, 22, 18); this.work.fillStyle(PAL.sun3, 0.5).fillRect(sx - 8, y - 6, 5, 3); k++; });
      this.meter.set(hits / need); if (allGone) this.endStep(hits / Math.max(tries, need)); } });
    const h = () => { tries++; const pc = pieces.find(p => !p.hit && !p.gone && Math.abs(p.x - sx) <= zone); if (pc) { pc.hit = true; hits++; this.frame.pulse(PAL.neon, 180); if (hits >= need) this.endStep(hits / tries); } else this.frame.shake(60, 0.002); };
    this.frame.onTap(h);
    this.stepTimer = this.time.delayedCall((need * 70 + W + 60) / spd * 1000 + 1500, () => this.endStep(hits / Math.max(tries, need)));
    this.cleanup.push(() => { tick.remove(); this.removeTap(h); });
  }

  private removeTap(_h: () => void) { this.frame.clearTaps(); }
}
