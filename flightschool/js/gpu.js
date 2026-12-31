// Getting a 3D drawing context, and saying what went wrong when the browser refuses one.
// The attributes that three.js itself asks for, best first. A browser can refuse one set and accept the next.
const BASE = { alpha: true, depth: true, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, failIfMajorPerformanceCaveat: false };
const TRIES = [{ antialias: true, powerPreference: 'high-performance' }, { antialias: true, powerPreference: 'default' }, { antialias: false, powerPreference: 'low-power' }];
const rest = ms => new Promise(r => setTimeout(r, ms));

// Leaves a working context on the canvas and returns the settings it took. Throws with the browser's own reason.
// A graphics process that has just crashed needs a moment to come back, so the round is run three times.
export async function openContext(canvas) {
  let reason = ''; const heard = e => { reason = e.statusMessage || reason; };
  canvas.addEventListener('webglcontextcreationerror', heard);
  try {
    for (const pause of [0, 400, 1200]) {
      if (pause) await rest(pause);
      for (const t of TRIES) { const gl = canvas.getContext('webgl2', { ...BASE, ...t }); if (gl && !gl.isContextLost()) return t; if (gl) break; }
    }
  } finally { canvas.removeEventListener('webglcontextcreationerror', heard); }
  throw new Error(reason || (window.WebGL2RenderingContext ? 'The browser returned no WebGL 2 context' : 'This browser has no WebGL 2'));
}

export function browserName(ua = navigator.userAgent) {
  const m = /(Edg|OPR|Firefox|Chrome)\/(\d+)/.exec(ua.replace(/Chrome\/\d+(?=.*(Edg|OPR)\/)/, '')), s = /Version\/([\d.]+).*Safari/.exec(ua);
  return m ? [{ Edg: 'Edge', OPR: 'Opera' }[m[1]] || m[1], m[2]] : s ? ['Safari', s[1]] : ['Browser', ''];
}
export function steps(name) {
  if (name === 'Safari') return ['Quit Safari with Command Q, open it again, and come back to this page.', 'If your Mac is in Lockdown Mode, 3D is off for every site. In Safari, open Settings, then Websites, then Lockdown Mode, and turn it off for this site.', 'If it still fails, try Chrome or Firefox.'];
  if (name === 'Firefox') return ['Quit Firefox completely, open it again, and come back to this page.', 'Open about:config, search for webgl.disabled, and check that it says false.', 'If it still fails, try Chrome or Safari.'];
  return [`Quit ${name === 'Browser' ? 'the browser' : name} completely, not just the window (Command Q on a Mac), then open it again. After a graphics crash 3D can stay off until you do this, even with graphics acceleration turned on.`, 'Install any waiting browser update.', 'If it still fails, try a different browser, such as Safari or Firefox.'];
}

// Replaces the loading line with what happened, what to do, and a line worth sending to whoever shared the game.
export function showTrouble(title, list, detail) {
  const l = document.getElementById('load'), el = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
  document.getElementById('trouble')?.remove(); const box = el('div', '', ''); box.id = 'trouble'; box.setAttribute('role', 'alert');
  const ol = document.createElement('ol'); ol.append(...list.map(t => el('li', t)));
  const again = el('button', 'Try again', 'go'); again.onclick = () => location.reload();
  box.append(el('h2', title), ol, again, el('p', `Details: ${detail}. ${browserName().join(' ').trim()}.`, 'detail'));
  document.getElementById('loadText').textContent = ''; l.append(box); l.hidden = false; l.style.transition = 'none'; l.style.opacity = 1;
}
export const hideTrouble = () => document.getElementById('trouble')?.remove();
