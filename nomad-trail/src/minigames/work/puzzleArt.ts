import Phaser from 'phaser';
import { PAL } from '../../core/palette';
import { px, R as RR, P, outline, shadeRect, makeCanvas, lighter } from '../../art/pixel';

/** Small illustrated frame above a puzzle: procedural pixel art at 2 px per dot, drawn into a canvas texture.
 *  The room (wall, night window, desk) is the backdrop; the props sit on a separate layer that gets a 1px ink outline,
 *  lit from the top left. art: 'laptop' (default; a laptop with a pink unicorn sticker and a mug), 'pool' (two beakers and
 *  the x*y curve), 'chart' (candles), 'code' (a screen full of code), 'chain' (linked blocks), 'whiteboard' (boxes and arrows). */
export function drawPuzzleArt(scene: Phaser.Scene, x: number, y: number, w: number, h: number, art?: string) {
  const U = 2, cols = Math.floor(w / U), rows = Math.floor(h / U); const key = `wk_art2_${art ?? 'laptop'}_${cols}x${rows}`;
  if (!scene.textures.exists(key)) {
    /* the props layer, outlined on its own */
    const fg = makeCanvas(cols, rows, ctx => {
      const R = (px: number, py: number, pw: number, ph: number, c: number) => RR(ctx, px, py, pw, ph, c);
      const cx = Math.floor(cols / 2), desk = rows - 10;
      const mug = (mx: number) => { shadeRect(ctx, mx, desk - 10, 8, 10, PAL.white, PAL.white); R(mx, desk - 10, 1, 10, PAL.white); R(mx + 7, desk - 9, 1, 9, PAL.gray2); R(mx + 8, desk - 8, 3, 5, PAL.gray2); R(mx + 9, desk - 7, 1, 3, PAL.night1); R(mx + 1, desk - 10, 6, 2, PAL.earth1); R(mx + 2, desk - 6, 4, 2, PAL.sky1); };
      const plant = (px0: number) => { R(px0, desk - 7, 8, 7, PAL.sun0); R(px0, desk - 7, 8, 1, PAL.sun1); R(px0 + 6, desk - 6, 2, 6, PAL.dusk2); R(px0 + 3, desk - 15, 2, 8, PAL.grass1); R(px0, desk - 13, 3, 3, PAL.grass2); R(px0 + 5, desk - 16, 3, 3, PAL.grass1); R(px0 + 1, desk - 18, 3, 4, PAL.grass2); R(px0 + 5, desk - 11, 3, 2, PAL.grass0); };
      const lamp = (lx: number) => { R(lx, desk - 2, 8, 2, PAL.gray1); R(lx + 3, desk - 14, 2, 12, PAL.gray1); R(lx + 3, desk - 16, 8, 2, PAL.gray1); R(lx + 7, desk - 18, 7, 4, PAL.sun0); R(lx + 7, desk - 18, 7, 1, PAL.sun1); R(lx + 8, desk - 14, 5, 1, PAL.sun3); };
      const laptop = (lx: number) => {
        shadeRect(ctx, lx, desk - 24, 40, 24, PAL.gray1, PAL.gray0); R(lx + 2, desk - 22, 36, 20, PAL.night0);            // lid + screen
        for (let i = 0; i < 6; i++) R(lx + 4, desk - 20 + i * 3, 6 + ((i * 7) % 20), 1, i % 3 === 0 ? PAL.pink : i % 3 === 1 ? PAL.neon : PAL.sky2);   // code lines
        R(lx - 3, desk - 2, 46, 2, PAL.gray2); R(lx - 3, desk, 46, 1, PAL.gray0);              // base / keyboard
        R(lx + 30, desk - 12, 6, 6, PAL.pink); R(lx + 32, desk - 14, 1, 2, PAL.white); R(lx + 33, desk - 10, 1, 1, PAL.ink);   // unicorn sticker: pink blob, horn, eye
      };
      switch (art) {
        case 'pool': {
          // two beakers, one tall and thin (ETH), one short and wide (USDC), and the hyperbola on a card behind
          shadeRect(ctx, cx - 30, 4, 40, 30, PAL.sun3, PAL.gray2); for (let i = 0; i < 30; i++) { const px0 = cx - 26 + i; const py = 7 + Math.min(24, Math.round(60 / (i + 3))); R(px0, py, 1, 2, PAL.dusk3); } R(cx - 27, 6, 1, 26, PAL.gray1); R(cx - 27, 31, 34, 1, PAL.gray1);
          R(cx - 44, desk - 30, 12, 30, PAL.sky3); R(cx - 42, desk - 16, 8, 15, PAL.sky1); R(cx - 42, desk - 16, 8, 2, PAL.sky2); R(cx - 46, desk - 32, 16, 2, PAL.gray2); R(cx - 43, desk - 28, 1, 10, PAL.white);
          R(cx + 18, desk - 16, 26, 16, PAL.sky3); R(cx + 20, desk - 8, 22, 7, PAL.grass1); R(cx + 20, desk - 8, 22, 2, PAL.grass2); R(cx + 16, desk - 18, 30, 2, PAL.gray2); R(cx + 19, desk - 14, 1, 6, PAL.white);
          mug(6); plant(cols - 14); break; }
        case 'chart': {
          shadeRect(ctx, 8, 4, cols - 16, rows - 18, PAL.night2, PAL.gray0); R(10, 6, cols - 20, rows - 22, PAL.night0);
          for (let g = 0; g < 4; g++) R(11, 9 + g * 7, cols - 22, 1, PAL.night1);
          for (let i = 0; i < 12; i++) { const bx = 14 + i * Math.floor((cols - 28) / 12); const up = (i * 7) % 3 !== 0; const hgt = 6 + ((i * 5) % 12); const top = rows - 24 - hgt - ((i * 3) % 8); const c = up ? PAL.grass2 : PAL.red; R(bx + 1, top - 3, 1, hgt + 6, c); R(bx, top, 3, hgt, c); R(bx, top, 1, hgt, lighter(c)); }
          mug(cols - 22); break; }
        case 'code': {
          shadeRect(ctx, 6, 3, cols - 12, rows - 16, PAL.gray1, PAL.gray0); R(8, 5, cols - 16, rows - 20, PAL.night0); R(8, 5, cols - 16, 3, PAL.night2); P(ctx, 10, 6, PAL.red); P(ctx, 12, 6, PAL.sun2); P(ctx, 14, 6, PAL.grass2);
          for (let i = 0; i < 8; i++) { const ind = (i % 4) * 4; R(10 + ind, 10 + i * 3, 4, 1, PAL.dusk3); R(15 + ind, 10 + i * 3, 8 + ((i * 11) % 24), 1, i % 2 ? PAL.neon : PAL.sky2); }
          R(cols - 30, 10, 1, 20, PAL.pink); R(cx - 4, rows - 13, 8, 3, PAL.gray1); mug(cols - 20); break; }
        case 'chain': {
          for (let i = 0; i < 5; i++) { const bx = 10 + i * 24; shadeRect(ctx, bx, desk - 22, 16, 16, PAL.gray1); R(bx + 2, desk - 20, 12, 12, PAL.night3); R(bx + 4, desk - 17, 8, 1, PAL.neon); R(bx + 4, desk - 14, 6, 1, PAL.gray2); R(bx + 4, desk - 11, 4, 1, PAL.gray2); if (i < 4) { R(bx + 16, desk - 15, 8, 2, PAL.sun2); R(bx + 16, desk - 15, 8, 1, PAL.sun3); } }
          lamp(cols - 22); break; }
        case 'whiteboard': {
          shadeRect(ctx, 6, 3, cols - 12, rows - 17, PAL.white, PAL.gray1); R(6, rows - 15, cols - 12, 2, PAL.gray1);
          for (const bx of [14, 44, 74]) { R(bx, 11, 18, 10, PAL.sky0); R(bx + 2, 13, 14, 6, PAL.white); } R(32, 15, 12, 1, PAL.ink); R(62, 15, 12, 1, PAL.ink); P(ctx, 42, 14, PAL.ink); P(ctx, 42, 16, PAL.ink); P(ctx, 72, 14, PAL.ink); P(ctx, 72, 16, PAL.ink);
          R(30, 29, 40, 1, PAL.red); R(30, 29, 1, 10, PAL.red); for (let i = 0; i < 20; i++) R(32 + i * 2, 39 - Math.round(i * 0.45), 2, 1, PAL.dusk3);
          R(cols - 26, 24, 10, 3, PAL.red); R(cols - 26, 24, 3, 3, PAL.ink); R(cols - 14, rows - 13, 4, 3, PAL.sky1); plant(cols - 40); break; }
        default: laptop(cx - 20); mug(cx + 30); plant(12); lamp(cols - 24);
      }
      outline(ctx, cols, rows, PAL.ink);
    });
    px(scene, key, cols, rows, ctx => {
      /* the room: striped wallpaper, a night window with the city, a wooden desk with a lit edge and grain */
      RR(ctx, 0, 0, cols, rows, PAL.night1); for (let sx = 3; sx < cols; sx += 8) RR(ctx, sx, 0, 2, rows - 10, PAL.night2);
      const wx = Math.floor(cols / 2) - 24;
      if (art === 'chain' || art === 'pool') {   /* props fill the middle of the wall: no window behind them, a small wall clock above instead */
        const kx = Math.floor(cols / 2) - 5; RR(ctx, kx + 1, 2, 8, 10, PAL.ink); RR(ctx, kx, 3, 10, 8, PAL.ink); RR(ctx, kx + 2, 3, 6, 8, PAL.white); RR(ctx, kx + 1, 4, 8, 6, PAL.white); RR(ctx, kx + 2, 9, 6, 1, PAL.gray2); RR(ctx, kx + 4, 4, 1, 3, PAL.ink); RR(ctx, kx + 5, 6, 2, 1, PAL.ink); }
      else { RR(ctx, wx - 1, 3, 50, 25, PAL.gray0); RR(ctx, wx, 4, 48, 23, PAL.night0); RR(ctx, wx, 4, 48, 8, PAL.dusk0);
      for (let i = 0; i < 9; i++) { const bh = 6 + ((i * 7) % 11); RR(ctx, wx + i * 5 + 1, 27 - bh, 4, bh, PAL.night2); if (i % 2) P(ctx, wx + i * 5 + 2, 27 - bh + 2, PAL.sun2); } RR(ctx, wx + 23, 4, 2, 23, PAL.gray0); P(ctx, wx + 38, 7, PAL.sun3); }
      const d = rows - 10; RR(ctx, 0, d, cols, 10, PAL.earth1); RR(ctx, 0, d, cols, 1, PAL.earth3); RR(ctx, 0, d + 1, cols, 1, PAL.earth2); RR(ctx, 0, rows - 3, cols, 3, PAL.earth0);
      for (let gx = 6; gx < cols; gx += 17) RR(ctx, gx, d + 4, 7, 1, PAL.earth0);
      ctx.drawImage(fg, 0, 0);
    });
  }
  return scene.add.image(x, y, key).setOrigin(0, 0).setScale(U);
}

/** The READY card's hero: an open laptop with code on the screen and the pink unicorn sticker, a mug beside it (ink outline). */
export function buildWorkHero(scene: Phaser.Scene) {
  if (scene.textures.exists('wk_hero')) return 'wk_hero';
  return px(scene, 'wk_hero', 40, 24, ctx => {
    const R = (x: number, y: number, w: number, h: number, c: number) => RR(ctx, x, y, w, h, c);
    shadeRect(ctx, 3, 1, 26, 17, PAL.gray1, PAL.gray0); R(5, 3, 22, 13, PAL.night0); for (let i = 0; i < 4; i++) R(7 + (i % 2) * 2, 5 + i * 3, 6 + ((i * 5) % 9), 1, i % 2 ? PAL.neon : PAL.pink);
    R(21, 11, 4, 4, PAL.pink); P(ctx, 23, 10, PAL.white); R(1, 18, 30, 2, PAL.gray2); R(1, 20, 30, 1, PAL.gray0);
    R(31, 11, 6, 9, PAL.white); R(36, 11, 1, 9, PAL.gray2); R(37, 13, 2, 4, PAL.gray2); R(32, 11, 4, 2, PAL.earth1); R(33, 7, 1, 3, PAL.gray1); R(35, 6, 1, 3, PAL.gray1);
    outline(ctx, 40, 24, PAL.ink);
  });
}
