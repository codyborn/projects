/**
 * One wave model shared by the ocean shader, the route ribbons and buoyancy,
 * so anything floating sits on exactly the surface that is drawn. Heights are
 * a sum of directional sines (no horizontal Gerstner displacement) so the CPU
 * side can sample them exactly.
 */
interface Wave {
  dirX: number;
  dirZ: number;
  amplitude: number;
  /** Radians per world unit. */
  frequency: number;
  /** Radians per second. */
  speed: number;
}

const GRAVITY = 9.8;
/** Real dispersion at this world scale reads as frantic; slow time keeps the toy-ocean calm. */
const TIME_SCALE = 0.3;

/**
 * Speed follows deep-water dispersion (ω = √(g·k)), so long swells outrun short
 * chop the way real ones do. That coherence is what makes the surface read as
 * one body of water rather than unrelated ripples.
 */
function wave(angleDeg: number, amplitude: number, wavelength: number): Wave {
  const a = (angleDeg * Math.PI) / 180;
  const frequency = (2 * Math.PI) / wavelength;
  return {
    dirX: Math.cos(a),
    dirZ: Math.sin(a),
    amplitude,
    frequency,
    speed: TIME_SCALE * Math.sqrt(GRAVITY * frequency),
  };
}

/** A swell from one prevailing wind (90° rolls down the screen), spread a little so crests don't line up. */
export const WAVES: Wave[] = [
  wave(96, 0.055, 9.0),
  wave(80, 0.028, 5.3),
  wave(110, 0.014, 3.2),
];

export function waterHeight(x: number, z: number, t: number): number {
  let h = 0;
  for (const w of WAVES) {
    h += w.amplitude * Math.sin((w.dirX * x + w.dirZ * z) * w.frequency + t * w.speed);
  }
  return h;
}

const f = (n: number) => n.toFixed(5);

/** Defines `float waveHeight(vec2 p, float t)` and `vec3 waveNormal(vec2 p, float t)`. */
export const WAVES_GLSL = /* glsl */ `
float waveHeight(vec2 p, float t) {
  float h = 0.0;
  ${WAVES.map(
    (w) =>
      `h += ${f(w.amplitude)} * sin(dot(vec2(${f(w.dirX)}, ${f(w.dirZ)}), p) * ${f(w.frequency)} + t * ${f(w.speed)});`,
  ).join('\n  ')}
  return h;
}

vec3 waveNormal(vec2 p, float t) {
  float dx = 0.0;
  float dz = 0.0;
  ${WAVES.map((w) => {
    const k = w.amplitude * w.frequency;
    return `{
    float c = cos(dot(vec2(${f(w.dirX)}, ${f(w.dirZ)}), p) * ${f(w.frequency)} + t * ${f(w.speed)});
    dx += ${f(k * w.dirX)} * c;
    dz += ${f(k * w.dirZ)} * c;
  }`;
  }).join('\n  ')}
  return normalize(vec3(-dx, 1.0, -dz));
}
`;
