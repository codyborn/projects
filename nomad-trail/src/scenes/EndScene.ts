import Phaser from 'phaser';
import { Audio } from '../audio/synth';
import type { City } from '../core/types';
import { PAL, txt, rect, drawFrame, tagRect } from '../ui/theme';
import { checker, px } from '../art/pixel';
import { Button } from '../ui/Button';
import { toast } from '../ui/Toast';
import { Sim, Data, getRun, getSettings, putSettings, putRun } from '../ui/simBridge';
import { renderShareCard, shareOrDownload, setShareFont } from '../share/shareCard';
import { __glyphs } from '../art/font';
/** End: the share card IS the game-over screen (reason for the ending is drawn on it), then Share / Passport / New Run. Records run history once. */
export class EndScene extends Phaser.Scene {
  static KEY = 'End';
  constructor() { super(EndScene.KEY); }
  async create() {
    { const k = getRun(this)?.ending?.kind; Audio.playStinger(k === 'win' ? 'winSting' : 'loseSting', 'title'); }
    const run = getRun(this); const end = run.ending ?? Sim.checkEnding(run) ?? { kind: 'quit' as const, text: 'You closed the tab. Fair.', score: Sim.score(run) };
    if (!run.ending) { run.ending = end; run.phase = 'ended'; putRun(this, run); }
    const settings = getSettings(this); const recorded = (run as any).__recorded;
    if (!recorded) { settings.runs += 1; settings.bestScore = Math.max(settings.bestScore, end.score); settings.history.push({ ending: end.kind, day: run.day, score: end.score }); putSettings(this, settings); (run as any).__recorded = true; putRun(this, run); }
    rect(this, 0, 0, 360, 640, PAL.night0); this.cameras.main.fadeIn(400);
    /* a dithered floor under the buttons, like the bottom of a handheld menu */
    this.add.image(0, 528, px(this, 'end_floor', 180, 56, ctx => { checker(ctx, 0, 0, 180, 2, PAL.night1); checker(ctx, 0, 4, 180, 1, PAL.night1); })).setOrigin(0).setScale(2);
    const cities = ((this.registry.get('cities') as City[]) || Data.cities);
    const wait = txt(this, 180, 280, 'stamping the last page…', 9, PAL.gray1).setOrigin(0.5);
    let canvas: HTMLCanvasElement | null = null;
    try { setShareFont(__glyphs()); canvas = await renderShareCard(run, cities, settings); } catch (e) { console.warn('share card failed', e); }
    wait.destroy();
    if (canvas) {
      if (this.textures.exists('endcard')) this.textures.remove('endcard');
      this.textures.addCanvas('endcard', canvas);
      /* the card sits in a dialog frame above the two button rows, never under them */
      /* whole-pixel scale only: the card is drawn on a 270x480 grid at 4x, so 1/4 shows it at exactly 1x native */
      const fit = Math.min(296 / canvas.width, 504 / canvas.height), s = 1 / Math.ceil(1 / fit - 1e-6), cw = Math.round(canvas.width * s), ch = Math.round(canvas.height * s);
      const fg = this.add.graphics(); drawFrame(fg, 180 - cw / 2 - 6, 10, cw + 12, ch + 12, { fill: PAL.night1, border: PAL.sun1 }); tagRect(fg, 180 - cw / 2 - 6, 10, cw + 12, ch + 12);
      const img = this.add.image(180, 16 + ch / 2 + 8, 'endcard').setScale(s).setAlpha(0);   /* slides up 8 px and fades in, never rescaled */
      this.tweens.add({ targets: img, alpha: 1, y: 16 + ch / 2, duration: 400, ease: 'Quad.Out', onUpdate: () => { img.y = Math.round(img.y); } });
    } else {
      const t = txt(this, 180, 100, end.text, 8, PAL.white, { align: 'center', wrap: 300 }).setOrigin(0.5, 0);
      txt(this, 180, 100 + t.height + 20, `SCORE ${Math.round(end.score)}`, 16, PAL.sun2).setOrigin(0.5, 0);
    }
    const cv = canvas;
    new Button(this, 96, 556, 'SHARE', async () => { if (!cv) return toast(this, 'card not ready', PAL.red); const r = await shareOrDownload(cv); if (r === 'failed') toast(this, 'could not export', PAL.red); }, { w: 160, h: 44, fill: PAL.sea1, size: 12 });
    new Button(this, 264, 556, 'PASSPORT', () => { if (this.scene.get('Passport')) this.scene.start('Passport', { back: 'End' }); }, { w: 160, h: 44, fill: PAL.dusk0, size: 12, disabled: !this.scene.get('Passport') });
    new Button(this, 180, 606, 'NEW RUN', () => { Sim.clearSave(); this.scene.start('Title'); }, { w: 336, h: 44, fill: PAL.sun0, size: 12 });
  }
}
export default EndScene;
