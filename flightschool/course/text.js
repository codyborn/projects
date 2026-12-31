// The course library (widgets.js, figures.js) looks its strings up through these. English only. Units.text writes them in US or metric units.
window.t = s => s === undefined || s === null ? s : window.Units.text(String(s));
window.tf = (s, v) => window.t(s).replace(/\{(\w+)\}/g, (m, k) => (v && k in v ? v[k] : m));
window.tn = (n, forms) => (n === 1 ? forms[0] : forms[1]);
