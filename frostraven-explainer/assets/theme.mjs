// Canonical FrostRaven visual tokens. Copied unchanged into each portable skill.
export const FONT_SANS = '"Plus Jakarta Sans","Inter","MiSans","HarmonyOS Sans SC","Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif';
export const FONT_MONO = 'ui-monospace,"SF Mono","Cascadia Code",Menlo,Consolas,monospace';
export const THEMES = {
  light: {
    page: '#faf8f4', surface: '#fffdf9', ink: '#262421', ink2: '#57534c', muted: '#6e685f',
    line: '#e7e1d6', soft: '#f5efe3', accent: '#9a561a', onAccent: '#fffdf9',
    success: '#477366', error: '#a54f39',
    shades: ['#d5cbbb', '#e3d9c9', '#eee6da', '#f6f0e6'],
    mid: '#8c8271', low: '#beb4a4', accentTop: '#e7bf7a', accentSide: '#c59452',
    shell: '#d8cdbd', metal: '#a6a29b', graphite: '#45413b', ceramic: '#f0e8dc', floor: '#ede6da',
  },
  dark: {
    page: '#0f1624', surface: '#141d2e', ink: '#e4e8ec', ink2: '#aab4c0', muted: '#8794a3',
    line: '#26354c', soft: '#1c2a40', accent: '#e0b27a', onAccent: '#141d2e',
    success: '#9bc3ad', error: '#e6a28d',
    shades: ['#101725', '#172236', '#1d2b41', '#26364c'],
    mid: '#8290a3', low: '#53647c', accentTop: '#d4af79', accentSide: '#927047',
    shell: '#65758c', metal: '#8795a8', graphite: '#28364b', ceramic: '#a3acb7', floor: '#172236',
  },
};
for (const value of Object.values(THEMES)) { Object.freeze(value.shades); Object.freeze(value); }
Object.freeze(THEMES);
export function palette(theme = 'light') {
  if (!Object.hasOwn(THEMES, theme)) throw new RangeError('Theme must be light or dark');
  return THEMES[theme];
}
const variableName = name => name.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
function declarations(theme) {
  return Object.entries(palette(theme)).filter(([, value]) => typeof value === 'string')
    .map(([name, value]) => '--fr-' + variableName(name) + ':' + value).join(';');
}
export function getAnatomyCss(theme) {
  const p = palette(theme);
  const values = {
    page: p.page, card: p.surface, paper: p.surface, face: p.surface, top: p.surface,
    text: p.ink2, strong: p.ink, muted: p.muted, hi: p.ink, mid: p.mid, lo: p.low,
    faint: p.line, lit: p.accent, 'lit-top': p.accentTop, 'lit-shade': p.accentSide,
    halo: p.graphite, 'halo-opacity': theme === 'light' ? '.12' : '.2', dot: p.ink,
    red: p.error, green: p.success, blue: p.mid, weight: '.85px', mono: FONT_MONO,
  };
  p.shades.forEach((color, index) => { values['shade-' + index] = color; });
  return '.fr-visual.iso[data-theme="' + theme + '"]{' +
    Object.entries(values).map(([name, value]) => '--anatomy-' + name + ':' + value).join(';') + '}';
}
export function getVisualCss(engine = 'shared') {
  if (!['shared', 'anatomy', 'teardown'].includes(engine)) throw new RangeError('Unknown renderer');
  return [
    '.fr-visual{' + declarations('light') + ';--fr-font:' + FONT_SANS + ';--fr-mono:' + FONT_MONO + ';--fr-radius:12px;--fr-space:20px;color-scheme:light}',
    '.fr-visual[data-theme="dark"]{' + declarations('dark') + ';color-scheme:dark}',
    '.fr-visual{margin:0;background:var(--fr-page);color:var(--fr-ink);font:15px/1.75 var(--fr-font);-webkit-font-smoothing:antialiased}',
    '.fr-visual *{box-sizing:border-box}.fr-visual [hidden]{display:none!important}',
    '.fr-visual main{width:min(1120px,100% - 64px);margin:48px auto 60px}',
    '.fr-visual .fr-topline{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:18px;flex-wrap:wrap}',
    '.fr-visual .fr-eyebrow{font:11px/1.5 var(--fr-mono);letter-spacing:.1em;color:var(--fr-accent)}',
    '.fr-visual .fr-badge{border:1px solid var(--fr-line);border-radius:99px;padding:3px 11px;color:var(--fr-muted);font-size:12px}',
    '.fr-visual h1{font-size:clamp(25px,3.3vw,39px);line-height:1.4;letter-spacing:-.025em;margin:0 0 12px}',
    '.fr-visual .fr-intro{color:var(--fr-muted);margin:0 0 28px;max-width:740px}',
    '.fr-visual .fr-card{background:var(--fr-surface);border:1px solid var(--fr-line);border-radius:var(--fr-radius);min-width:0}',
    '.fr-visual .fr-card-head{display:flex;justify-content:space-between;gap:12px;padding:16px 22px;border-bottom:1px solid var(--fr-line);font-size:12px;color:var(--fr-muted);flex-wrap:wrap}',
    '.fr-visual .fr-controls{padding:20px 22px}.fr-visual .fr-buttons{display:flex;gap:8px;flex-wrap:wrap}',
    '.fr-visual button,.fr-visual select{font:14px/1.5 var(--fr-font);background:var(--fr-surface);border:1px solid var(--fr-line);color:var(--fr-ink2);border-radius:6px;min-height:44px;padding:9px 14px}',
    '.fr-visual button{cursor:pointer;transition:border-color .16s ease,background .16s ease}.fr-visual button:hover{border-color:var(--fr-accent)}',
    '.fr-visual button.fr-primary,.fr-visual button[aria-pressed="true"]{background:var(--fr-accent);color:var(--fr-on-accent);border-color:var(--fr-accent)}',
    '.fr-visual :is(button,input,select):focus-visible{outline:2px solid var(--fr-accent);outline-offset:3px}',
    '.fr-visual input{font-family:var(--fr-mono);accent-color:var(--fr-accent);color:var(--fr-ink);background:var(--fr-surface);border:1px solid var(--fr-line);border-radius:5px}',
    '.fr-visual input[type="number"]{padding:8px;width:70px;min-height:44px;font-size:14px}',
    '.fr-visual label{font-size:13px;color:var(--fr-ink2)}.fr-visual .fr-label{font-size:12px;color:var(--fr-muted)}',
    '.fr-visual .fr-note{font-size:12px;color:var(--fr-muted)}.fr-visual a{color:var(--fr-accent);text-underline-offset:3px}',
    '.fr-visual .fr-numeric{font-family:var(--fr-mono);font-variant-numeric:tabular-nums}',
    '@media(max-width:760px){.fr-visual main{width:calc(100% - 28px);margin:24px auto}.fr-visual .fr-card-head,.fr-visual .fr-controls{padding:15px}.fr-visual .fr-topline{align-items:flex-start}.fr-visual .fr-intro{font-size:14px}.fr-visual .fr-buttons button{flex:1 1 auto}}',
    '@media(prefers-reduced-motion:reduce){.fr-visual *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}',
    engine === 'anatomy' ? getAnatomyCss('light') + getAnatomyCss('dark') : '',
  ].join('\n');
}
export function materialSpec(role = 'shell', theme = 'light') {
  const p = palette(theme);
  const roles = { shell: p.shell, metal: p.metal, graphite: p.graphite, ceramic: p.ceramic, active: p.accent, floor: p.floor };
  if (!Object.hasOwn(roles, role)) throw new RangeError('Unknown material role');
  return { color: roles[role], roughness: role === 'metal' ? 0.6 : 0.76, metalness: role === 'metal' ? 0.24 : 0.06, envMapIntensity: 0.42 };
}
export function applyMaterialRole(material, role, theme = 'light') {
  const spec = materialSpec(role, theme);
  if (!material || typeof material.color?.set !== 'function') throw new TypeError('Expected a color material');
  material.color.set(spec.color);
  for (const name of ['roughness', 'metalness', 'envMapIntensity']) if (name in material) material[name] = spec[name];
  if ('clearcoat' in material) material.clearcoat = 0;
  // Clipping, opacity, depth, geometry, transforms and semantic light colors stay intact.
  return material;
}
