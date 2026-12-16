import Phaser from 'phaser';
import { PAL } from '../core/palette';
import { GAME_W, GAME_H, SETTINGS_KEY } from '../core/types';
import type { RunState, City, Settings } from '../core/types';
import { renderShareCard, shareOrDownload, setShareFont } from './shareCard';
import { buildPixelFont } from '../art/font';
import { txt, drawFrame, tagRect, labelHeight, PAD } from '../ui/theme';
import { Button } from '../ui/Button';

/** Share: the run card at exactly 1 card pixel per game pixel (the 1080x1920 PNG at 1/4), in a dialog frame, with the hint and SHARE / SAVE / BACK below. */
export class ShareScene extends Phaser.Scene {
  private onBack?: () => void;
  constructor() { super('Share'); }
  private backKey?: string;
  init(d?: { onBack?: () => void; back?: string }) { this.onBack = d?.onBack; this.backKey = d?.back; }
  async create() {
    this.scene.bringToTop();
    buildPixelFont(this);
    // feed the share renderer the same glyph set as the bitmap font
    setShareFont((await import('../art/font')).__glyphs());
    this.add.rectangle(0, 0, GAME_W, GAME_H, PAL.night0).setOrigin(0);
    const run = this.registry.get('run') as RunState; const cities = (this.registry.get('cities') as City[]) || [];
    let settings: Settings | undefined; try { settings = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null') || undefined; } catch { /* ignore */ }
    const canvas = await renderShareCard(run, cities, settings);
    if (this.textures.exists('sharecard')) this.textures.remove('sharecard');
    this.textures.addCanvas('sharecard', canvas);
    const cw = canvas.width / 4, ch = canvas.height / 4, top = 8;   // 270 x 480: one card pixel per game pixel
    const fg = this.add.graphics(); drawFrame(fg, (GAME_W - cw) / 2 - 4, top - 4, cw + 8, ch + 8, { fill: PAL.night1, border: PAL.sun1, rivets: false }); tagRect(fg, (GAME_W - cw) / 2 - 4, top - 4, cw + 8, ch + 8);
    this.add.image(GAME_W / 2, top + ch / 2, 'sharecard').setScale(0.25);
    const hint = txt(this, GAME_W / 2, top + ch + 12, 'LONG-PRESS THE CARD TO SAVE ON IOS', 8, PAL.gray1, { align: 'center', wrap: GAME_W - 2 * PAD - 16 }).setOrigin(0.5, 0);
    const by = Math.max(top + ch + 12 + labelHeight(hint) + 32, GAME_H - 34);
    new Button(this, GAME_W / 2 - 116, by, 'SHARE', async () => { await shareOrDownload(canvas); }, { w: 104, h: 44, size: 8, fill: PAL.sea0, sfx: 'confirm' });
    new Button(this, GAME_W / 2, by, 'SAVE PNG', async () => { const url = canvas.toDataURL('image/png'); const a = document.createElement('a'); a.href = url; a.download = 'nomad-trail.png'; a.click(); }, { w: 104, h: 44, size: 8, fill: PAL.night2, sfx: 'confirm' });
    new Button(this, GAME_W / 2 + 116, by, 'BACK', () => { const cb = this.onBack; const back = this.backKey; this.scene.stop(); if (cb) cb(); else this.scene.start(back ?? 'End'); }, { w: 104, h: 44, size: 8, fill: PAL.dusk0, sfx: 'back' });
  }
}
