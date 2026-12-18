import Phaser from 'phaser';
import { onTap } from './tap';
import type { RunState, Item } from '../core/types';
import { PAL, txt, type Label, MONTHS, SAFE_TOP, labelWidth, pixMetrics } from './theme';
import { Bar } from './Bar';
import { Sim, Data } from './simBridge';
import { Audio } from '../audio/synth';
import { buildIcons } from '../art/icons';
/** Top HUD strip used by CityScene and RouteScene (GBA status bar: darker date band, pip bars, a double rule under it).
 *  Call refresh(state) after each change. Status badges share the bottom-left slot with the bag weight and take turns with it
 *  (every 1.8 s); badges too long for one line beside the clean count take separate turns. */
export class Hud extends Phaser.GameObjects.Container {
  private day: Label; private money: Label; private bars: Record<'health' | 'energy' | 'mood', Bar>; private clothes: Label; private weight: Label; private badges: Label;
  private slot: string[] = []; private slotI = 0; private slotT?: Phaser.Time.TimerEvent;
  constructor(scene: Phaser.Scene) {
    super(scene, 0, SAFE_TOP);
    const g = scene.add.graphics();
    g.fillStyle(PAL.night1, 1).fillRect(0, -SAFE_TOP, 360, 62 + SAFE_TOP);
    g.fillStyle(PAL.night0, 1).fillRect(0, -SAFE_TOP, 360, SAFE_TOP + 20); g.fillStyle(PAL.night2, 1).fillRect(0, 20, 360, 1);   // date band
    g.fillStyle(PAL.night3, 1).fillRect(0, 60, 360, 1); g.fillStyle(PAL.ink, 1).fillRect(0, 61, 360, 2);                        // double rule
    for (const x of [3, 355]) { g.fillStyle(PAL.gray1, 1).fillRect(x, 2, 2, 2); g.fillStyle(PAL.ink, 1).fillRect(x + 1, 3, 1, 1); }   // rivets
    this.add(g); (this as any).__rect = { x: 0, y: -SAFE_TOP, w: 360, h: 62 + SAFE_TOP };
    this.day = txt(scene, 8, 4, '', 10, PAL.sun2); this.add(this.day as any);
    this.money = txt(scene, 352, 4, '', 10, PAL.neon).setOrigin(1, 0); this.add(this.money as any);
    this.bars = { health: new Bar(scene, 8, 24, 'HEALTH', 104), energy: new Bar(scene, 128, 24, 'ENERGY', 104), mood: new Bar(scene, 248, 24, 'MOOD', 104) };
    Object.values(this.bars).forEach(b => this.add(b));
    this.clothes = txt(scene, 327, 46, '', 8, PAL.gray2).setOrigin(1, 0); this.add(this.clothes as any);
    /* sound toggle, bottom-right of the strip; the whole game mutes through Audio */
    buildIcons(scene); const spk = scene.add.image(345, 51, Audio.muted ? 'ico_sound_off' : 'ico_sound_on').setScale(2).setInteractive({ hitArea: new Phaser.Geom.Rectangle(-2, -10.5, 16, 22.5), hitAreaCallback: Phaser.Geom.Rectangle.Contains, useHandCursor: true }); this.add(spk);   // art sits inside the strip (42..59), under the bars; the hit box is 32x45
    onTap(spk, () => { const m = Audio.toggleMuted(); spk.setTexture(m ? 'ico_sound_off' : 'ico_sound_on'); if (!m) Audio.playSfx('tap'); });
    this.weight = txt(scene, 8, 46, '', 8, PAL.gray2); this.add(this.weight as any);
    this.badges = txt(scene, 8, 46, '', 8, PAL.sun1); this.badges.setVisible(false); this.add(this.badges as any);
    this.setDepth(50); scene.add.existing(this);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.slotT?.remove());
  }
  refresh(s: RunState) {
    const m = Sim.monthOf(s.day); const left = 365 - s.day; const wd = WEEKDAYS[Sim.weekdayOf(s.day)];
    this.day.setText(`DAY ${s.day} · ${wd} ${MONTHS[m - 1]} · ${left} left`);
    const money = (s as any).money as number | undefined;
    if (typeof money === 'number') { this.money.setText('$' + Math.round(money).toLocaleString('en-US')); this.money.setTint?.(money < 800 ? PAL.red : PAL.neon); } else this.money.setText('');
    /* the date steps aside for a long balance: both stay on the band, 8px apart */
    if (labelWidth(this.day) + labelWidth(this.money) + 8 > 344) this.day.setText(`DAY ${s.day} · ${wd} ${MONTHS[m - 1]}`);
    this.bars.health.set(Math.round(s.health)); this.bars.energy.set(Math.round(s.energy)); this.bars.mood.set(Math.round(s.mood));
    this.clothes.setText(`${s.cleanClothes}/${s.maxClothes} clean`);
    const w = weights(s); this.weight.setText(`${w.checked.toFixed(1)} lb in the bag`);
    const b: string[] = []; if (s.bagLockedDays > 0) b.push(`BAG DELAYED ${s.bagLockedDays}d`); if (s.wheelBroken) b.push('WHEEL BROKEN'); if (s.backInjuryDays > 0) b.push(`BACK ${s.backInjuryDays}d`); if (s.sickDays > 0) b.push(`SICK ${s.sickDays}d`);
    this.badges.setText(b.join(' · '));
    /* the bottom-left slot: weight alone, or the badges (all at once if they fit beside the clothes count, else one at a time) */
    const room = 330 - labelWidth(this.clothes) - 8 - 8, adv = pixMetrics(8).adv;
    this.slot = !b.length ? [] : [...(b.join(' · ').length * adv <= room ? [b.join(' · ')] : b), ''];   // '' = the weight's turn
    this.slotT?.remove(); this.slotT = undefined; this.slotI = 0; this.showSlot();
    if (this.slot.length > 1) this.slotT = this.scene.time.addEvent({ delay: 1800, loop: true, callback: () => { this.slotI = (this.slotI + 1) % this.slot.length; this.showSlot(); } });
  }
  private showSlot() {
    const cur = this.slot[this.slotI] ?? ''; this.weight.setVisible(!cur); this.badges.setVisible(!!cur); if (cur) this.badges.setText(cur);
  }
}
export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export function weights(s: RunState) {
  const w: Record<string, number> = { checked: 0, backpack: 0 };
  for (const p of s.items) { const it = Data.item(p.id); if (it) w[p.bag] = (w[p.bag] ?? 0) + it.weightLb; }
  return w as { checked: number; backpack: number };
}
export function itemOf(id: string): Item | undefined { return Data.item(id); }
