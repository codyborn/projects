import Phaser from 'phaser';
import { Audio } from '../audio/synth';
import type { Effects, GameEvent } from '../core/types';
import { PAL, txt, hex, measureText, fitSize, drawFrame, tagRect, PAD, GAME_H } from '../ui/theme';
import { Button } from '../ui/Button';
import { dimmer } from '../ui/Panel';
import { typewrite } from '../ui/typewriter';
import { Sim, Data, getRun, putRun, pendingChoices, fmtText, mitigatedLine, packParts } from '../ui/simBridge';
import { launchOnTop } from '../ui/overlay';
/** Modal event card. Launched (not started) over Travel/City with { eventId, onDone }.
 *  Layout: header (day · city) at the top of the panel, title below it, body below the title's rendered height, then choices. */
export class EventScene extends Phaser.Scene {
  static KEY = 'Event';
  constructor() { super(EventScene.KEY); }
  create(data: { eventId: string; onDone: () => void }) {
    Audio.playSfx('page'); Audio.duck(true); this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => Audio.duck(false));
    this.scene.bringToTop();
    // The otter is petted before it is described: run the tank scene first, then the aftermath card.
    if (data.eventId === 'otter' && !(data as any).__petted && this.scene.get('Otter')) {
      this.scene.setVisible(false);
      launchOnTop(this, 'Otter', { onDone: () => { this.scene.setVisible(true); this.scene.restart({ ...data, __petted: true }); } });
      return;
    }
    const run = getRun(this); const ev: GameEvent = Data.event(data.eventId) ?? { id: data.eventId, title: 'Something happened', text: run.log[run.log.length - 1]?.text ?? '...', when: 'day', baseChance: 0, effects: {} } as GameEvent;
    const city = Data.city(run.cityId);
    /* one filler for the whole game (it also knows {museum} and {animal}); the local copy here missed those and the card read "the afternoon in museum" */
    const fill = (s: string) => fmtText(s, run, Data.item(run.lostItems[run.lostItems.length - 1] ?? '')?.label);
    const tags = new Set(run.items.map(i => Data.item(i.id)?.tags ?? []).flat());
    const mitigated = (ev.mitigatedBy?.some(t => tags.has(t)) ?? false) && !!ev.mitigatedText;
    const text = fill(mitigated ? mitigatedLine(run, ev) : ev.text);       // one or the other, never both; the line can depend on which item saved you
    const pend = run.pendingEvent === ev.id ? pendingChoices(run) : null; const choices = (pend?.choices ?? []) as any[];
    this.choices = choices; this.onDone = data.onDone; this.evId = ev.id;
    // measure everything first, then size the dialog to it and centre it: title strip (day · city over the title), body, effects / choices, button
    const PW = 328, PX = 16, IW = PW - 6 - 2 * (PAD + 8);
    const headS = `DAY ${run.day} · ${(city?.name ?? '').toUpperCase()}`, titleS = fill(ev.title).toUpperCase();
    const headH = measureText(headS, 8, IW).h, titleSize = fitSize(titleS, 12, IW, 40), titleH = measureText(titleS, titleSize, IW).h;
    const stripH = 6 + headH + 2 + titleH + 6;
    const bodyH = Math.max(28, measureText(text, 8, IW).h);
    const effText = this.fmt(mitigated && ev.mitigatedEffects ? ev.mitigatedEffects : ev.effects, IW);
    const effH = measureText(effText, 8, IW).h;
    const BTN = 44, rows = choices.slice(0, 3).map(c => measureText(this.fmt(c.effects, IW), 8, IW).h);
    const footerH = choices.length ? rows.reduce((s, h) => s + BTN + 6 + h + 10, 0) : effH + 12 + BTN + 2;
    const PH = 3 + stripH + 2 + 12 + bodyH + 14 + footerH + 14;
    const TOP = Math.max(12, Math.round((GAME_H - PH) / 2));
    dimmer(this, 0.7).setDepth(-2);
    const p = this.add.container(PX, TOP).setDepth(-1); const g = this.add.graphics(); p.add(g);
    drawFrame(g, 0, 0, PW, PH, { fill: PAL.night1, border: PAL.sun1, title: stripH, strip: PAL.night0 }); tagRect(p, 0, 0, PW, PH);
    // a small warning glyph either side of the strip: the GB "!" balloon
    for (const bx of [10, PW - 20]) { g.fillStyle(PAL.ink, 1).fillRect(bx, 9, 10, 12); g.fillStyle(PAL.sun1, 1).fillRect(bx + 1, 10, 8, 10); g.fillStyle(PAL.sun2, 1).fillRect(bx + 1, 10, 8, 1); g.fillStyle(PAL.ink, 1).fillRect(bx + 4, 12, 2, 4).fillRect(bx + 4, 17, 2, 2); }
    p.setScale(0.96); this.tweens.add({ targets: p, scaleX: 1, scaleY: 1, duration: 140, ease: 'Back.Out' });
    const header = txt(this, 180, TOP + 3 + 6, headS, 8, PAL.gray2, { align: 'center', wrap: IW }).setOrigin(0.5, 0);
    const title = txt(this, 180, TOP + 3 + 6 + headH + 2, titleS, titleSize, PAL.sun2, { align: 'center', wrap: IW }).setOrigin(0.5, 0);
    const bodyY = TOP + 3 + stripH + 2 + 12;
    const body = txt(this, PX + 3 + PAD + 8, bodyY, text, 8, PAL.white, { wrap: IW }); body.setText('');
    header.setDepth(1); title.setDepth(1); body.setDepth(1);
    const tw = typewrite(this, body, text, 60); this.input.once('pointerdown', () => tw.skip());
    tw.done.then(() => {
      let y = bodyY + bodyH + 14;
      if (choices.length) choices.slice(0, 3).forEach((c, i) => { const b = new Button(this, 180, y + BTN / 2, c.label, () => { const s = Sim.resolveChoice(getRun(this), ev.id, i); putRun(this, s); data.onDone(); }, { w: IW, h: BTN, fill: PAL.dusk0, size: 8 }); const eff = txt(this, 180, y + BTN + 6, this.fmt(c.effects, IW), 8, PAL.gray2, { align: 'center', wrap: IW }).setOrigin(0.5, 0); b.setAlpha(0); eff.setAlpha(0); this.tweens.add({ targets: [b, eff], alpha: 1, duration: 200, delay: i * 80 }); y += BTN + 6 + rows[i] + 10; });
      else { const eff = txt(this, 180, y, effText, 8, PAL.gray2, { align: 'center', wrap: IW }).setOrigin(0.5, 0);
        new Button(this, 180, y + effH + 12 + BTN / 2, 'CONTINUE', () => data.onDone(), { w: 200, h: BTN, fill: PAL.dusk0 }); }
    });
  }
  private choices: any[] = []; private onDone: () => void = () => {}; private evId = '';
  /** e2e/debug: resolve with the first choice (or just continue). */
  autoResolve() { if (this.choices.length) { const s = Sim.resolveChoice(getRun(this), this.evId, 0); putRun(this, s); } this.onDone(); }
  /** Effects as 'name value' pairs, packed into lines that fit maxW: a line never ends on a separator or splits a pair. */
  private fmt(e: Effects, maxW: number) {
    const parts: string[] = []; const s = (k: string, v?: number) => { if (v) parts.push(`${k} ${v > 0 ? '+' : ''}${v}`); };
    s('health', e.health); s('energy', e.energy); s('mood', e.mood); if (e.days) parts.push(`${e.days} day${e.days > 1 ? 's' : ''} lost`); if (e.bagLocked) parts.push(`bag locked ${e.bagLocked}d`); if (e.wheelBroken) parts.push('wheel destroyed'); if (e.backInjury) parts.push(`back injury ${e.backInjury}d`); if (e.sick) parts.push(`sick ${e.sick}d`); if (e.loseRandomItem || e.loseItemTag) parts.push('lose an item');
    return parts.length ? packParts(parts, 8, maxW) : 'no lasting effect';
  }
}
export { hex }; export default EventScene;
