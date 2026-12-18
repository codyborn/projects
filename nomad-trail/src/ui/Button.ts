import Phaser from 'phaser';
import { pressedHere } from './tap';
import { Audio } from '../audio/synth';
import { PAL, txt, fitLabel, labelWidth, labelSize, pixMetrics, drawBevel, setLabelSize, type Label, type Size } from './theme';
export interface ButtonOpts { w?: number; h?: number; fill?: number; fillDown?: number; textColor?: number; size?: Size; disabled?: boolean; icon?: string; iconKey?: string; iconScale?: number;
  trigger?: 'up' | 'down'; sfx?: string | null; focus?: number; }   /* iconKey: a registered pixel texture drawn left of the label; iconScale 1 for a texture already drawn at final size.
  trigger: fire on pointerup (default) or pointerdown; sfx: tap sound (null = silent); focus: the pressed ring color */
/** Chunky bevelled pixel button (GBA menu style), min 44px tall: notched ink outline, lit top, dark base, drop shadow;
 *  pressed sinks onto its shadow with a focus ring; disabled goes flat and gray. The label auto-fits: it wraps to two
 *  lines inside the face and steps the font down (never below 'pix7' x1) rather than spill. */
export class Button extends Phaser.GameObjects.Container {
  private g: Phaser.GameObjects.Graphics; label: Label; private icon?: Phaser.GameObjects.Image; private iconX = 0; private labelX = 0; private opts: Required<Pick<ButtonOpts, 'w' | 'h' | 'fill' | 'fillDown' | 'textColor' | 'size' | 'focus'>>; private _disabled = false; private down = false;
  constructor(scene: Phaser.Scene, x: number, y: number, text: string, onTap: () => void, o: ButtonOpts = {}) {
    super(scene, x, y);
    this.opts = { w: o.w ?? 200, h: Math.max(44, o.h ?? 44), fill: o.fill ?? PAL.night3, fillDown: o.fillDown ?? o.fill ?? PAL.dusk0, textColor: o.textColor ?? PAL.white, size: o.size ?? 14, focus: o.focus ?? PAL.sun2 };
    this.g = scene.add.graphics(); this.add(this.g);
    this.label = txt(scene, 0, 0, (o.icon ? o.icon + ' ' : '') + text, this.opts.size, this.opts.textColor, { align: 'center' }).setOrigin(0.5); this.add(this.label as any);
    if (o.iconKey && scene.textures.exists(o.iconKey)) { const img = scene.add.image(0, 0, o.iconKey).setOrigin(0.5).setScale(o.iconScale ?? 2); this.add(img); this.icon = img; }
    this.layout();
    this.draw(false); this.setSize(this.opts.w, this.opts.h);
    (this as any).__rect = { x: -this.opts.w / 2 + 2, y: -this.opts.h / 2 + 1, w: this.opts.w - 4, h: this.opts.h - 2 };   /* text-fit audit: the label stays inside the face */
    // Phaser adds displayOrigin (w/2, h/2) to the local point before testing a Container's hit area, so the
    // rectangle must start at (0, 0) to cover the whole button. A centered rect only covers the top-left quarter.
    this.setInteractive(new Phaser.Geom.Rectangle(0, 0, this.opts.w, this.opts.h), Phaser.Geom.Rectangle.Contains);
    const fire = () => { if (o.sfx !== null) Audio.playSfx((o.sfx ?? 'tap') as any, 40); onTap(); };
    this.on('pointerdown', () => { if (this._disabled) return; this.draw(true); scene.tweens.add({ targets: this, scaleX: 0.97, scaleY: 0.94, duration: 60, yoyo: true }); if (o.trigger === 'down') fire(); });
    const here = pressedHere(this);
    this.on('pointerup', (ptr: Phaser.Input.Pointer) => { if (this._disabled) return; this.draw(false); if (o.trigger !== 'down' && here(ptr)) fire(); });
    this.on('pointerout', () => this.draw(false));
    if (o.disabled) this.setDisabled(true);
    scene.add.existing(this);
  }
  /** Fit the label (and icon) inside the face: wrap to the width left beside the icon, step down a tier while too tall. */
  private layout() {
    const { w, h, size } = this.opts; const img = this.icon; const gap = img && this.label.text ? 6 : 0; const iw = img ? img.displayWidth + gap : 0;
    setLabelSize(this.label, size); fitLabel(this.label, w - 16 - iw, h - 12, { steps: 3 });
    const tw = this.label.text ? labelWidth(this.label) : 0; const total = tw + iw;
    this.iconX = img ? -total / 2 + img.displayWidth / 2 : 0; this.labelX = img ? total / 2 - tw / 2 : 0;
  }
  private draw(down: boolean) {
    this.down = down; const { w, h, fill, fillDown, focus } = this.opts; const g = this.g; g.clear();
    const dy = drawBevel(g, 0, 0, w, h, down ? fillDown : fill, this._disabled ? 'off' : down ? 'down' : 'up', focus);
    const ly = Math.round(dy - 1.5 + 2 * pixMetrics(labelSize(this.label)).scale);   // caps centred on the face between its 2px lit top and 3px base
    this.label.setPosition(this.labelX, ly); this.icon?.setPosition(this.iconX, ly);
  }
  setDisabled(d: boolean) {
    this._disabled = d; (this.label as any).setTint?.(d ? PAL.gray1 : this.opts.textColor); this.icon?.setAlpha(d ? 0.45 : 1); this.setAlpha(1); this.draw(this.down && !d); return this;
  }
  get disabled() { return this._disabled; }
  setLabel(s: string) { this.label.setText(s); this.layout(); this.draw(this.down); return this; }
}
