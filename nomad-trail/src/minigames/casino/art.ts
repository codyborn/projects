import Phaser from 'phaser';
import { PAL } from '../../core/palette';
import { px, P, R, outline, circle } from '../../art/pixel';
import { WHEEL, pocketColor } from './tables';

/** Casino pixel art (all procedural, palette only, crisp): the roulette wheel (rotated as one image), the ball, poker chips,
 *  slot symbols (16 x 16, ink outline, drawn at 3x) and a slot-machine silhouette for the back wall. */
export const WHEEL_R = 62;
function sprite(scene: Phaser.Scene, key: string, rows: string[], map: Record<string, number>) {
  if (scene.textures.exists(key)) return key; const w = Math.max(...rows.map(r => r.length)) + 2, h = rows.length + 2;
  return px(scene, key, w, h, ctx => { rows.forEach((r, y) => [...r].forEach((c, x) => { if (map[c] !== undefined) P(ctx, x + 1, y + 1, map[c]); })); outline(ctx, w, h, PAL.ink); });
}
export function buildCasinoArt(scene: Phaser.Scene) {
  /* the wheel: computed per pixel (angle -> pocket, radius -> ring) so every edge is a hard pixel edge. Pocket i spans
     [i, i + 1) x step clockwise from 3 o'clock, the same convention the spin maths uses; the image rotates by wheelA. */
  if (!scene.textures.exists('cs_wheel')) {
    const Rr = WHEEL_R, S = (Rr + 9) * 2 + 1, c = Rr + 9, n = WHEEL.length, step = (Math.PI * 2) / n;
    px(scene, 'cs_wheel', S, S, ctx => {
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const dx = x - c, dy = y - c, r = Math.hypot(dx, dy); if (r > Rr + 8.5) continue;
        let a = Math.atan2(dy, dx); if (a < 0) a += Math.PI * 2; const lit = Math.cos(a + Math.PI * 0.75);   // light from the top left
        let col: number;
        if (r > Rr + 7.5) col = PAL.ink;
        else if (r > Rr + 3.5) col = lit > 0.55 ? PAL.earth2 : lit < -0.55 ? PAL.earth0 : PAL.earth1;      // the wooden bowl
        else if (r > Rr + 1.5) col = lit > 0.3 ? PAL.sun3 : PAL.sun1;                                     // brass ring
        else if (r > Rr * 0.62) { const f = a / step, i = Math.floor(f) % n, edge = f - Math.floor(f) < 0.09; const pc = pocketColor(WHEEL[i]);
          col = edge ? PAL.sun2 : pc === 'green' ? PAL.grass1 : pc === 'red' ? (r > Rr - 4 ? PAL.sun0 : PAL.red) : (r > Rr - 4 ? PAL.night1 : PAL.ink); }   // pockets, a lit outer lip, brass frets
        else if (r > Rr * 0.6) col = PAL.ink;
        else if (r > Rr * 0.3) { const band = Math.floor(r / 4) % 2; col = lit > 0.5 ? (band ? PAL.earth2 : PAL.earth1) : band ? PAL.earth1 : PAL.earth0; }   // the cone
        else if (r > Rr * 0.14) col = lit > 0 ? PAL.sun2 : PAL.sun1;
        else col = lit > 0 ? PAL.sun3 : PAL.sun2;                                                          // the turret
        P(ctx, x, y, col);
      }
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; for (let t = Rr * 0.14; t < Rr * 0.36; t++) P(ctx, Math.round(c + Math.cos(a) * t), Math.round(c + Math.sin(a) * t), PAL.sun2, 2, 2); }   // turret spokes
    });
  }
  sprite(scene, 'cs_ball', ['.ww.', 'wwww', 'wwwg', '.gg.'], { w: PAL.white, g: PAL.gray2 });
  /* chips: $25 green, $50 blue, $100 black, edge spots and a lit top */
  const chip = (key: string, face: number, lite: number, dark: number) => sprite(scene, key, [
    '....dddddd....', '..ddwLLLLwdd..', '.dLLLLLLLLLLd.', '.wLLffffffLLw.', 'dLLffLLLLffLLd', 'dLfLLLLLLLLfLd', 'dLfLLLLLLLLfLd', 'dLfLLLLLLLLfLd', 'dLLffLLLLffLLd', '.wLLffffffLLw.', '.dLLLLLLLLLLd.', '..ddwddddwdd..', '....dddddd....',
  ].map(r => r.replace(/L/g, 'l')), { l: face, f: lite, d: dark, w: PAL.white });
  chip('cs_chip0', PAL.grass1, PAL.grass2, PAL.grass0); chip('cs_chip1', PAL.sky0, PAL.sky1, PAL.night3); chip('cs_chip2', PAL.night1, PAL.sun2, PAL.ink);   // black with a gold inlay ring, so it reads on the navy button
  /* slot symbols */
  const M = { r: PAL.red, R: PAL.sun0, d: PAL.dusk1, g: PAL.grass1, G: PAL.grass2, p: PAL.pink, P: PAL.sun3, q: PAL.dusk3, w: PAL.white, s: PAL.gray2, k: PAL.ink, y: PAL.sun2, Y: PAL.sun3, o: PAL.sun1, b: PAL.earth1, B: PAL.earth0, c: PAL.earth2, n: PAL.neon };
  sprite(scene, 'cs_cherry', ['..........GG..', '........GGg...', '.......Gg.g...', '......g...g...', '.....g.....g..', '....g......g..', '..RRr.....g...', '.RwRrr..RRrr..', '.RRrrr.RwRrrr.', '.Rrrrd.RRrrrr.', '..rrd..Rrrrrd.', '.......rrrrd..', '........ddd...'], M);
  sprite(scene, 'cs_uni', ['.........Y....', '........Yy....', '.......Yy.....', '....ppppp.....', '...pppPpppq...', '..ppwkpppppq..', '..ppppppppppq.', '...qqppppppppq', '.......ppppppq', '.......pppqpq.', '.......pq.pq..', '.......pq.pq..', '.......qq.qq..'], M);
  sprite(scene, 'cs_seven', ['RRRRRRRRRRRR', 'RrrrrrrrrrrD', 'RrrrrrrrrrrD', 'dddddddRrrrD', '......RrrrD.', '.....RrrrD..', '....RrrrD...', '...RrrrD....', '...RrrD.....', '..RrrrD.....', '..RrrD......', '..dddd......'], { ...M, D: PAL.dusk1 });
  sprite(scene, 'cs_bar', ['YYYYYYYYYYYYYYYYY', 'YyyyyyyyyyyyyyyyB', 'YykkkkkkkkkkkkkyB', 'YykYYkkkYkkYYkkyB', 'YykYkYkYkYkYkYkyB', 'YykYYkkYYYkYYkkyB', 'YykYkYkYkYkYkYkyB', 'YykYYkkYkYkYkYkyB', 'YykkkkkkkkkkkkkyB', 'YyyyyyyyyyyyyyyyB', 'BBBBBBBBBBBBBBBBB'], { ...M, B: PAL.sun1 });   // 3 x 5 letters, 1px apart: B, A, R read at 3x
  sprite(scene, 'cs_coffee', ['...s...s....', '..s...s.....', '...s...s....', 'wwwwwwwwww..', 'wcccccccsw..', 'wbbbbbbbbwss', 'wbbbbbbbbw.s', 'wbbbbbbbbw.s', 'wbbbbbbbbwss', '.wbbbbbbw...', '..wwwwww....', 'ssssssssssss'], { ...M, c: PAL.earth2, b: PAL.earth1 });
  /* a slot machine for the back wall (40 x 56): cabinet, glowing screen, a lit top light */
  if (!scene.textures.exists('cs_machine')) px(scene, 'cs_machine', 40, 58, ctx => {
    R(ctx, 2, 6, 36, 52, PAL.ink); R(ctx, 3, 7, 34, 50, PAL.dusk0); R(ctx, 3, 7, 34, 2, PAL.dusk1); R(ctx, 3, 7, 2, 50, PAL.dusk1);
    circle(ctx, 20, 4, 4, PAL.ink); circle(ctx, 20, 4, 3, PAL.sun2); P(ctx, 19, 2, PAL.sun3, 2, 2);
    R(ctx, 7, 12, 26, 18, PAL.ink); R(ctx, 8, 13, 24, 16, PAL.night2); for (let i = 0; i < 3; i++) { R(ctx, 9 + i * 8, 15, 6, 12, PAL.white); R(ctx, 10 + i * 8, 19, 4, 4, [PAL.red, PAL.sun2, PAL.red][i]); }
    R(ctx, 7, 34, 26, 4, PAL.dusk2); R(ctx, 10, 42, 20, 3, PAL.night0); R(ctx, 3, 50, 34, 2, PAL.ink); R(ctx, 37, 14, 2, 14, PAL.gray1); circle(ctx, 38, 13, 2, PAL.red);
  });
}
