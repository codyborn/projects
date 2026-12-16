// Passport spread: stamps per visited city (plain/gold), then a final BADGES page, swipe (or PREV / NEXT) to flip. Reads registry 'run' and 'cities'.
// Round 102: the run had been recording two dozen achievements since the beginning and nothing in the game ever showed
// one. They live in the career store now (settings.career.badges) and get the last page of the book.
import Phaser from 'phaser';
import { getSettings } from '../ui/simBridge';
import { PAL } from '../core/palette';
import { GAME_W, GAME_H } from '../core/types';
import type { RunState, City } from '../core/types';
import { stampTexture, STAMP_SIZE, buildStatIcons } from '../art/sprites';
import { buildPixelFont } from '../art/font';
import { px, R, P, rng, seedOf, checker } from '../art/pixel';
import { txt, labelHeight, tagRect, PAD } from '../ui/theme';
import { Panel } from '../ui/Panel';
import { Button } from '../ui/Button';
import { Audio } from '../audio/synth';
import strings from '../data/strings.json';

/* book geometry: a leather cover with two cream pages either side of the spine */
const BX = 8, BY = 58, BW = 344, BH = 500, HALF = BW / 2;
const PAGE_W = HALF - 11, PAGES_X = [BX + 8, BX + HALF + 3] as const, PAGE_TOP = BY + 8, PAGE_BOT = BY + BH - 8;
const ROW_H = 66, ROWS = 6;
/* the writable column of each page, clear of the gutter shade by the spine */
const COL_X = [PAGES_X[0], PAGES_X[1] + 10] as const, COL_W = PAGE_W - 14;
/* where a stamp row's text may run to: the gutter shade on the left page, the outer page edge on the right */
const COL_END = [PAGES_X[0] + PAGE_W - 10, PAGES_X[1] + PAGE_W] as const;

export class PassportScene extends Phaser.Scene {
  private page = 0; private pageObjs: Phaser.GameObjects.GameObject[] = []; private onClose?: () => void; private backKey?: string;
  constructor() { super('Passport'); }
  init(d?: { onClose?: () => void; back?: string }) { this.onClose = d?.onClose; this.backKey = d?.back; this.page = 0; }
  create() {
    this.scene.bringToTop();
    buildPixelFont(this); if (!this.textures.exists('ic_gold')) buildStatIcons(this);
    const run = this.registry.get('run') as RunState | undefined; const cities = (this.registry.get('cities') as City[] | undefined) || [];
    this.add.rectangle(0, 0, GAME_W, GAME_H, PAL.night0, 1).setOrigin(0).setInteractive();
    px(this, 'pp_book2', BW, BH, ctx => {
      // cover: ink rim, leather with a lit top-left edge, a dark base, stitched border
      R(ctx, 1, 0, BW - 2, BH, PAL.ink); R(ctx, 0, 1, BW, BH - 2, PAL.ink); R(ctx, 1, 1, BW - 2, BH - 2, PAL.dusk0);
      R(ctx, 2, 1, BW - 4, 2, PAL.dusk1); R(ctx, 1, 2, 2, BH - 4, PAL.dusk1); R(ctx, 2, BH - 4, BW - 4, 3, PAL.night1);
      for (let x = 5; x < BW - 5; x += 4) { P(ctx, x, 4, PAL.dusk2); P(ctx, x, BH - 6, PAL.dusk2); } for (let y = 6; y < BH - 6; y += 4) { P(ctx, 4, y, PAL.dusk2); P(ctx, BW - 5, y, PAL.dusk2); }
      // page block: stacked page edges, then the pages
      for (const [i, x0] of PAGES_X.entries()) { const x = x0 - BX, y = PAGE_TOP - BY, h = PAGE_BOT - PAGE_TOP;
        R(ctx, x - 1, y - 1, PAGE_W + 2, h + 4, PAL.ink); R(ctx, x, y + h, PAGE_W, 2, PAL.gray2); R(ctx, x, y + h + 1, PAGE_W, 1, PAL.gray1);
        R(ctx, x, y, PAGE_W, h, PAL.white);
        // faint guilloche: two interleaved sine waves of security dots
        for (let yy = 20; yy < h - 20; yy += 22) for (let xx = 2; xx < PAGE_W - 2; xx += 2) { P(ctx, x + xx, y + yy + Math.round(Math.sin(xx / 9) * 4), PAL.sky3); P(ctx, x + xx, y + yy + Math.round(Math.cos(xx / 7) * 3) + 8, PAL.sky3); }
        // gutter shade towards the spine (banded, dithered seam), page-curl at the outer bottom corner
        const sx = i === 0 ? x + PAGE_W - 6 : x; R(ctx, sx, y, 6, h, PAL.gray2); checker(ctx, i === 0 ? sx - 4 : sx + 6, y, 4, h, PAL.gray2); R(ctx, i === 0 ? sx + 4 : sx, y, 2, h, PAL.gray1);
        const cx = i === 0 ? x : x + PAGE_W - 8; for (let k = 0; k < 8; k++) R(ctx, i === 0 ? cx + k : cx + 7 - k, y + h - 8 + k, 1, 8 - k, PAL.gray2);
      }
      R(ctx, HALF - 1, PAGE_TOP - BY - 2, 2, PAGE_BOT - PAGE_TOP + 6, PAL.ink);   // spine
      const r = rng(5); for (let i = 0; i < 260; i++) { const x = r.int(16, BW - 16), y = r.int(14, BH - 14); if ((x + y) % 5 === 0 && Math.abs(x - HALF) > 10) P(ctx, x, y, PAL.gray2); }   // paper fleck
    });
    const book = this.add.image(BX, BY, 'pp_book2').setOrigin(0); tagRect(book, 0, 0, BW, BH);
    // title strip with the close button
    const HW = BW - 50, head = new Panel(this, 8, 6, HW, 44, { fill: PAL.dusk0, border: PAL.dusk2 });   // the strip stops short of the X, which sits on its own
    head.add(txt(this, HW / 2, 22, 'PASSPORT', 16, PAL.sun3, { align: 'center' }).setOrigin(0.5) as any);
    /* the passport is a career document: every city ever stamped, with this run's stamps folded in live */
    const career = getSettings(this).career ?? { stamps: {}, dishes: {} };
    const stamps: Record<string, 'plain' | 'gold'> = { ...career.stamps };
    for (const [id, k] of Object.entries(run?.stamps ?? {})) if (k === 'gold' || !stamps[id]) stamps[id] = k as 'plain' | 'gold';
    const visited = Object.keys(stamps);
    const entries = visited.map(id => cities.find(c => c.id === id)).filter((c): c is City => !!c);
    /* badges: this run's, folded into everything earned in earlier runs */
    const BADGE_NAMES = strings.badges as Record<string, string>;
    const earned: Record<string, true> = { ...(career as { badges?: Record<string, true> }).badges };
    for (const a of (run?.achievements ?? [])) if (!a.startsWith('_') && !a.startsWith('gold_')) earned[a] = true;
    const badges = Object.keys(earned).filter(id => BADGE_NAMES[id]).sort((a, b) => BADGE_NAMES[a].localeCompare(BADGE_NAMES[b]));
    const perPage = ROWS * 2; const stampPages = Math.max(1, Math.ceil(entries.length / perPage));
    const pages = stampPages + (badges.length ? 1 : 0);
    const push = <T extends Phaser.GameObjects.GameObject>(o: T) => { this.pageObjs.push(o); return o; };
    const footer = (left: string) => {   // the foot of each page, sat on the bottom padding: the tally (one fact per line) on the left, the page number on the right
      const t = push(txt(this, COL_X[0] + COL_W / 2, 0, left, 8, PAL.gray0, { align: 'center', wrap: COL_W - 2 * PAD - 8 }).setOrigin(0.5, 0) as any);
      const fy = PAGE_BOT - 2 * PAD - Math.ceil(labelHeight(t)); t.setY(fy);
      const n = push(txt(this, COL_X[1] + COL_W / 2, 0, `${this.page + 1} / ${pages}`, 8, PAL.gray1, { align: 'center' }).setOrigin(0.5, 0) as any);
      n.setY(fy + Math.round((labelHeight(t) - labelHeight(n)) / 2));
    };
    const renderBadges = () => {
      push(txt(this, COL_X[0] + COL_W / 2, PAGE_TOP + 10, 'BADGES', 16, PAL.gray0, { align: 'center' }).setOrigin(0.5, 0) as any);
      const ys = [PAGE_TOP + 40, PAGE_TOP + 16];
      badges.slice(0, 24).forEach((id, i) => {
        const side = i < 12 ? 0 : 1, x = COL_X[side] + 22, y = ys[side];
        if (y > PAGE_BOT - 44) return;
        push(this.add.image(COL_X[side] + 8, y + 1, 'ic_gold').setOrigin(0));
        const t = push(txt(this, x, y, BADGE_NAMES[id], 8, PAL.gray0, { wrap: COL_W - 22 - PAD }) as any); t.setAlpha(0);
        this.tweens.add({ targets: t, alpha: 1, duration: 160, delay: i * 30 });
        ys[side] = y + Math.ceil(labelHeight(t)) + 8;
      });
      footer(`${badges.length} OF ${Object.keys(BADGE_NAMES).filter(k => k !== '_note').length}`);
    };
    const render = () => {
      this.pageObjs.forEach(o => o.destroy()); this.pageObjs = [];
      if (badges.length && this.page === pages - 1) { renderBadges(); return; }
      const slice = entries.slice(this.page * perPage, (this.page + 1) * perPage);
      // each page: one column of six rows; the stamp on the left, the city and day wrapped beside it
      slice.forEach((c, i) => {
        const side = Math.floor(i / ROWS), row = i % ROWS, x0 = COL_X[side], y0 = PAGE_TOP + 12 + row * ROW_H;
        const r = rng(seedOf(c.id + 'rot')), jx = r.int(-2, 2), jy = r.int(-2, 2);
        const gold = stamps[c.id] === 'gold'; const key = stampTexture(this, c, gold);
        const img = push(this.add.image(x0 + 6 + jx + STAMP_SIZE / 2, y0 + jy + STAMP_SIZE / 2, key).setAlpha(0).setScale(1.5));
        this.tweens.add({ targets: img, alpha: 1, scale: 1, duration: 160, delay: i * 40, ease: 'Quad.In' });
        const day = run?.log?.find(l => l.city === c.id)?.day;
        const tx = x0 + 6 + STAMP_SIZE + 5, tw = COL_END[side] - PAD - tx;   // >= 80px: the longest one-word city (CASABLANCA) fits whole
        const name = push(txt(this, tx, y0 + 4, c.name.toUpperCase(), 8, gold ? PAL.sun0 : PAL.gray0, { wrap: tw }) as any);
        if (day) push(txt(this, tx, y0 + 4 + Math.ceil(labelHeight(name)) + 4, `DAY ${day}`, 8, PAL.gray1, { wrap: tw }) as any);
      });
      if (!entries.length) push(txt(this, COL_X[0] + COL_W / 2, (PAGE_TOP + PAGE_BOT) / 2, 'NO STAMPS YET. GO SOMEWHERE.', 8, PAL.gray1, { align: 'center', wrap: COL_W - 2 * PAD - 8 }).setOrigin(0.5) as any);
      footer(`${entries.length} CITIES\n${Object.values(stamps).filter(s => s === 'gold').length} GOLD`);
    };
    render();
    const flip = (dir: number) => { const np = Phaser.Math.Clamp(this.page + dir, 0, pages - 1); if (np !== this.page) { this.page = np; Audio.playSfx('page'); render(); sync(); } };
    let sx = 0; this.input.on('pointerdown', (p: Phaser.Input.Pointer) => { sx = p.x; });
    this.input.on('pointerup', (p: Phaser.Input.Pointer) => { const dx = p.x - sx; if (Math.abs(dx) > 40) flip(dx < 0 ? 1 : -1); });
    const close = new Button(this, BX + BW - 22, 28, 'X', () => { const cb = this.onClose; const back = this.backKey; this.scene.stop(); if (cb) cb(); else if (back) this.scene.start(back); else this.scene.start('Title'); }, { w: 44, h: 44, size: 12, fill: PAL.dusk1, sfx: 'back' });
    void close;
    const prev = new Button(this, 92, 600, '< PREV', () => flip(-1), { w: 140, h: 44, size: 8, fill: PAL.night2, sfx: null });
    const next = new Button(this, GAME_W - 92, 600, 'NEXT >', () => flip(1), { w: 140, h: 44, size: 8, fill: PAL.night2, sfx: null });
    const sync = () => { prev.setVisible(pages > 1).setDisabled(this.page === 0); next.setVisible(pages > 1).setDisabled(this.page === pages - 1); };
    sync();
    this.cameras.main.fadeIn(200, 11, 15, 26);
  }
}
