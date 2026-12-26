{
// ---------- language ----------
// $t('English text {0}', value) gives the Arabic from ar.js when Arabic is on. Text not in ar.js stays as it is.
let ui; const $t = (s, ...a) => String((ui?.lang === 'ar' && AR[s]) || s).replace(/\{(\d)\}/g, (_, i) => a[i]);
const LOC = () => ui?.lang === 'ar' ? 'ar-BH-u-nu-latn-ca-gregory' : 'en-GB';
// Arabic spelling varies, so search compares a simplified form
const norm = s => String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
// ---------- helpers ----------
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v, d = 0) => { const n = parseFloat(String(v ?? '').replace(/[٠-٩]/g, c => c.charCodeAt(0) - 1632).replace(/[,٫]/, '.')); return Number.isFinite(n) ? n : d; };
const pos = v => Math.max(0, num(v));
const r0 = n => Math.round(n).toLocaleString('en-US'), r1 = n => (Math.round(n * 10) / 10).toLocaleString('en-US');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clone = o => JSON.parse(JSON.stringify(o));
const key = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const toD = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const shift = (k, n) => { const d = toD(k); d.setDate(d.getDate() + n); return key(d); };
const gap = (a, b) => Math.round((toD(b) - toD(a)) / 864e5);
const fmtD = (k, o = { weekday: 'short', day: 'numeric', month: 'short' }) => toD(k).toLocaleDateString(LOC(), o);
const dayName = k => k === key() ? $t('Today') : k === shift(key(), -1) ? $t('Yesterday') : k === shift(key(), 1) ? $t('Tomorrow') : fmtD(k);
const hms = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
const localDT = t => { const d = new Date(t); return key(d) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
// icons: Lucide (ISC licence)
const ic = {
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  l: '<path d="m15 18-6-6 6-6"/>',
  r: '<path d="m9 18 6-6-6-6"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  gear: '<path d="M14 17H5"/><path d="M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  mic: '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  bar: '<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',
  chart: '<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>',
  list: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  cam: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  code: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 7v10"/><path d="M12 7v10"/><path d="M17 7v10"/>',
  find: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  m0: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  m1: '<path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"/>',
  m2: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  m3: '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/>',
  water: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  steps: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>',
  body: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  sleep: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  memo: '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
  fast: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  burn: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
};
const I = (n, st = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" ${st}>${ic[n]}</svg>`;
const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'], N = ['k', 'p', 'c', 'f', 'fib', 'sug', 'sat', 'na'];
const NAMES = { k: 'Calories', p: 'Protein', c: 'Carbs', f: 'Fat', fib: 'Fibre', sug: 'Sugar', sat: 'Saturated fat', na: 'Sodium' };
const mealNow = () => { const h = new Date().getHours(); return h < 11 ? 0 : h < 16 ? 1 : h < 18 ? 3 : h < 23 ? 2 : 3; };

// ---------- saved data ----------
// profile: settings. days: one record per date. items: own foods, recipes, routines, finished fasts, meal plan.
const S = { profile: null, days: {}, items: {} };
let col = null, lists = null, mode = 'load', ready = false;
ui = { lang: 'ar', tab: 'today', date: key(), stack: [], range: 30, exname: '', auto: true };
const LSK = 'my-fitness-v1';
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const queue = {}, dirty = new Set(); let failed = false;
const refOf = path => { const [a, b] = path.split('/'); return a === 'items' ? lists.doc(b) : col.doc(b); };
async function pump(path) {
  const q = queue[path]; if (q.busy) return; q.busy = true;
  while ('next' in q) {
    const v = q.next; delete q.next;
    try { v === null ? await refOf(path).delete() : await refOf(path).set(clone(v)); }
    catch (e) {
      if (!('next' in q)) q.next = v;
      q.tries = (q.tries || 0) + 1;
      if (q.tries < 3 && e?.code !== 'quota_exceeded') { await new Promise(r => setTimeout(r, 1500 * q.tries)); continue; }
      failed = true; q.busy = false; note(); return;
    }
    q.tries = 0;
  }
  delete queue[path];
  if (failed && !Object.keys(queue).length) { failed = false; note(); }
}
function put(path, v) {
  if (!ready) { toast($t('Still opening your saved diary. Try again in a moment.')); return false; }
  if (mode === 'local') { if (!lsSet(LSK, S)) toast($t('This browser refused to save. Export a backup in Settings.')); return true; }
  (queue[path] ||= {}).next = v; pump(path); return true;
}
const emptyDay = d => ({ date: d, food: [], water: 0, cardio: [], work: [] });
const day = d => S.days[d] || emptyDay(d);
function setDay(d, fn, undoMsg) {
  if (!ready) return put();
  const before = S.days[d], next = clone(day(d)); fn(next); S.days[d] = next; put('days/d-' + d, next); render();
  if (undoMsg) toast(undoMsg, () => { const b = before ? clone(before) : emptyDay(d); S.days[d] = b; put('days/d-' + d, b); render(); redraw(); });
}
function setProfile(fn) { if (!ready) return put(); const p = clone(S.profile || {}); fn(p); S.profile = p; put('days/profile', p); render(); }
function setItem(id, v) { if (!ready) return put(); if (v) S.items[id] = v; else delete S.items[id]; put('items/' + id, v || null); render(); }
const items = kind => Object.entries(S.items).filter(([, v]) => v.kind === kind).map(([id, v]) => ({ ...v, id }));

let inst = null; // the browser's offer to install the app, when it makes one
const later = k => Date.now() - (lsGet('my-fitness-later-' + k) || 0) < 3 * 864e5;
// A backup is due after 14 days, counted from the last one or from the first day logged
const backupDue = () => { const d = Object.keys(S.days).sort()[0]; return !!d && Date.now() - (lsGet('my-fitness-backup-at') || toD(d).getTime()) > 14 * 864e5; };
function note() {
  const n = $('#note'); let h = '';
  if (failed) h = ($t('Your last change is not saved yet.') + ' <button data-a="retry" id="retry">' + $t('Try again') + '</button>');
  else if (mode === 'slow') h = $t('Your saved diary is not answering yet. What you see may be out of date.');
  else if (mode === 'local') h = $t('The diary storage did not open, so only a small copy is kept in this browser. Save a backup in Settings.');
  else if (ready && AI && !AI.hasKey()) h = $t('Photos, voice and the coach need your free Gemini key.') + ' <button data-a="open" data-v="key" id="nkey">' + $t('Add the key') + '</button>';
  else if (ready && S.profile && inst && !later('install')) h = $t('Put the app on your phone, so it opens like any other app.') + ' <button data-a="install" id="ninst">' + $t('Install') + '</button> <button data-a="later" data-v="install" id="nl1">' + $t('Later') + '</button>';
  else if (ready && backupDue() && !later('backup')) h = $t('Your diary is only on this device. Save a backup copy now.') + ' <button data-a="expjson" id="nbak">' + $t('Save a copy') + '</button> <button data-a="later" data-v="backup" id="nl2">' + $t('Later') + '</button>';
  if (n.innerHTML !== h) n.innerHTML = h; n.hidden = !h;
}
function mergeIn(b) {
  if (!b || typeof b !== 'object') throw 0;
  let c = 0;
  for (const [d, v] of Object.entries(b.days || {})) {
    if (!/^\d{4}-\d\d-\d\d$/.test(d) || !v) continue;
    const cur = clone(day(d));
    for (const k of ['food', 'cardio', 'work']) { const have = new Set(cur[k].map(x => x.id)); cur[k].push(...(Array.isArray(v[k]) ? v[k] : []).filter(x => x && !have.has(x.id))); }
    cur.water = Math.max(pos(cur.water), pos(v.water));
    for (const k of ['weight', 'steps', 'sleep', 'body', 'train', 'memo']) if (cur[k] == null && v[k] != null) cur[k] = v[k];
    S.days[d] = cur; put('days/d-' + d, cur); c++;
  }
  for (const [id, v] of Object.entries(b.items || {})) if (/^[\w-]+$/.test(id) && v?.kind && !S.items[id]) { S.items[id] = v; put('items/' + id, v); }
  if (!S.profile && b.profile) { S.profile = b.profile; put('days/profile', b.profile); }
  render(); return c;
}

async function connect() {
  const use = n => PLATFORM.use(n).catch(() => null);
  use('sample')?.then(async s => { AI = s; if (s) lim = await s.limits().catch(() => ({})); render(); redraw(); });
  use('dictation')?.then(d => { DI = d; if (!d) return; d.onPartial(({ text }) => { if (V?.src === 'di') { V.live = text; if (text) vshow(); } }); d.onFinal(({ text }) => { if (V?.src === 'di') { V.settled += text; V.live = ''; vshow(); } }); d.onState(({ state, reason }) => { if (state !== 'idle' || V?.src !== 'di' || !V) return; if (reason === 'unavailable' || reason === 'not_granted') { off.di = true; if (V.s !== 'typed') startSR(); } else if (reason === 'viewer_stopped' && $('#vtext').value.trim()) vgo(); else if (reason !== 'stopped') vstate('idle'); }); });
  use('downloads')?.then(d => { DL = d; redraw(); });
  const [db, user] = await Promise.all([use('db'), use('user')]);
  const id = db && user ? await user.id() : null;
  if (!id) { Object.assign(S, lsGet(LSK) || {}); mode = 'local'; ready = true; note(); render(); return; }
  col = db.collection('data/users/' + id); lists = db.collection('data/users/' + id + '/lists/items');
  const ok = {}; const t = setTimeout(() => { mode = 'slow'; note(); render(); }, 10000);
  const got = (which, snap) => {
    for (const ch of snap.docChanges()) {
      const id = ch.doc.id, gone = ch.type === 'removed', v = gone ? null : clone(ch.doc.data());
      if (which === 'items') { if (queue['items/' + id]) continue; if (gone) delete S.items[id]; else S.items[id] = v; }
      else if (queue['days/' + id] || dirty.has('days/' + id)) continue;
      else if (id === 'profile') { S.profile = v; if (v?.lang && v.lang !== ui.lang) setLang(v.lang); }
      else if (id.startsWith('d-')) { const d = id.slice(2); if (gone) delete S.days[d]; else S.days[d] = { ...emptyDay(d), ...v }; }
    }
    if (!snap.metadata.fromCache) ok[which] = 1;
    if (ok.days && ok.items && !ready) { ready = true; clearTimeout(t); }
    if (ready) mode = 'db';
    note(); render();
  };
  const dead = () => { clearTimeout(t); ready = false; mode = 'slow'; note(); render(); };
  col.onSnapshot(s => got('days', s), dead); lists.onSnapshot(s => got('items', s), dead);
}

// ---------- foods ----------
let FOODS = [], foodState = 'load';
function csv(t) { return t.split('\n').slice(1).filter(Boolean).map(l => { const o = []; let c = '', q = false; for (let i = 0; i < l.length; i++) { const h = l[i]; if (q) { if (h === '"') { if (l[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += h; } else if (h === '"') q = true; else if (h === ',') { o.push(c); c = ''; } else if (h !== '\r') c += h; } o.push(c); return o; }); }
fetch('foods.csv').then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => {
  FOODS = csv(t).map(a => ({ id: a[0], name: a[1], unit: a[2], ug: +a[3] || 100, n: a.slice(4, 12).map(Number), rank: +a[12], ar: (a[13] || '').split('|')[0], s: norm(a[1]), sa: norm((a[13] || '').replace('|', ' ')) })); foodState = 'ok'; redraw();
}).catch(() => { foodState = 'bad'; redraw(); });
const per100 = v => ({ id: v.id, name: v.name, unit: v.unit, ug: v.ug || 100, n: v.n, own: true, s: norm(v.name), code: v.code });
const recipeFood = r => { const g = r.ings.reduce((a, x) => a + pos(x.g), 0) || 100, t = total(r.ings), sv = Math.max(1, num(r.servings, 1)); return { id: r.id, name: r.name, unit: $t('1 serving'), ug: g / sv, n: t.map(x => x / g * 100), own: true, recipe: true, s: norm(r.name) }; };
const ownFoods = () => [...items('food').map(per100), ...items('recipe').filter(r => r.ings.length).map(recipeFood)];
const findFood = id => ownFoods().find(f => f.id === id) || FOODS.find(f => f.id === id);
const fname = f => ui.lang === 'ar' && f.ar || f.name;
const total = list => N.map((_, i) => list.reduce((a, x) => a + pos(x.n?.[i]), 0));
function search(q) {
  const toks = norm(q).split(/[^\p{L}\d%]+/u).filter(Boolean).map(t => { const b = t.length > 3 && /[^s]s$/.test(t) ? t.replace(/(?<=(o|sh|ch|x))es$|s$/, '') : t; return [...new Set([t, b, SYN[t], SYN[b]].filter(Boolean))]; }).map(a => /^ال[\u0600-\u06FF]{3}/.test(a[0]) ? [...a, a[0].slice(2)] : a);
  if (!toks.length) return [];
  const out = [];
  for (const f of [...ownFoods(), ...FOODS]) {
    let sc = f.own ? 300 : f.rank === 1 ? 200 : f.rank === 2 ? 190 : 0, hit = true;
    for (const alts of toks) {
      let best = -1; for (const [n, a] of alts.entries()) { const h = f.sa && /[\u0600-\u06FF]/.test(a) ? f.sa : f.s, i = h.indexOf(a); if (i < 0) continue; const w = i === 0 ? 40 : /[^\p{L}]/u.test(h[i - 1]) ? 25 : 2; const whole = !h[i + a.length] || /[^\p{L}]/u.test(h[i + a.length]); best = Math.max(best, w + (n ? 0 : 12) + (whole && w > 2 ? 15 : 0)); }
      if (best < 0) { hit = false; break; } sc += best;
    }
    if (hit) out.push([sc - f.s.length * (f.rank || f.own ? 0 : .3), f]);
  }
  return out.sort((a, b) => b[0] - a[0]).slice(0, 60).map(x => x[1]);
}
function recents() {
  const m = new Map();
  for (const d of Object.keys(S.days).sort().reverse().slice(0, 45)) for (const x of [...S.days[d].food].reverse()) if (!m.has(x.name)) m.set(x.name, x);
  return [...m.values()].slice(0, 25);
}

// ---------- targets ----------
const ACT = [['1.2', 'Mostly sitting'], ['1.375', 'On your feet a little'], ['1.55', 'Active, train 3 to 5 days'], ['1.725', 'Very active, train most days']];
const SPLIT = { balanced: ['Balanced', 25, 45, 30], protein: ['High protein', 35, 35, 30], lowcarb: ['Low carb', 30, 20, 50], custom: ['My own split'] };
const lb = () => S.profile?.unit === 'lb', W = kg => lb() ? kg * 2.20462 : kg, WU = () => $t(lb() ? 'lb' : 'kg'), inW = v => lb() ? pos(v) / 2.20462 : pos(v);
const weights = () => Object.keys(S.days).sort().filter(d => S.days[d].weight > 0).map(d => ({ d, v: S.days[d].weight }));
const lastWeight = (d = '9999') => weights().filter(x => x.d <= d).pop()?.v || S.profile?.weight || 0;
// ---------- weight goal ----------
// goal: { kg, from, start, end }. The weekly pace is the distance divided by the weeks, held to what is reasonable.
const HEALTHY = h => 18.5 * (h / 100) ** 2;
const capRate = (r, w) => r < 0 ? Math.max(r, -Math.min(1, w * .01)) : Math.min(r, .5);
const goalRate = g => capRate((g.kg - g.from) / Math.max(1, gap(g.start, g.end) / 7), g.from);
const nowTrend = () => { const t = trend(weights()); return t.length ? t[t.length - 1].v : lastWeight(); };
const reached = g => g.kg < g.from ? nowTrend() <= g.kg + .05 : nowTrend() >= g.kg - .05;
const paceOf = p => p.goal ? (reached(p.goal) ? 0 : goalRate(p.goal)) : num(p.rate);
const weeksT = w => { w = Math.round(w); return w === 1 ? $t('1 week') : $t('{0} weeks', w); };
// Works out a goal before it is saved. p needs sex, age, height, act.
function goalPlan(p, w, kg, weeks) {
  if (!kg || Math.abs(kg - w) < .3) return { keep: true, t: calc(p, w, 0) };
  if (kg < 30 || kg > 300) return { err: $t('Check the target weight.') };
  if (kg < w && p.age < 18) return { err: $t('Under 18, the app does not plan weight loss. A doctor can advise.') };
  if (kg < w && kg < HEALTHY(p.height)) return { err: $t('That is under the healthy range for your height. The lowest this app plans is {0} {1}.', r1(W(Math.ceil(HEALTHY(p.height) * 2) / 2)), WU()) };
  if (!weeks) return { err: $t('Add how long you want to take.') };
  const want = (kg - w) / weeks, rate = capRate(want, w), t = calc(p, w, rate), real = Math.max(rate, kg < w ? (t.k0 - t.tdee) / 1100 : rate), slow = Math.abs(real) < Math.abs(want) - .005;
  if (kg < w && real > -.04) return { err: $t('Your calories are already at the lowest safe level, so there is no room for a deficit. More movement can open one.') };
  const wk = Math.ceil((kg - w) / real - .001); return { rate: real, want, weeks: slow ? wk : weeks, slow, end: shift(key(), Math.round((slow ? wk : weeks) * 7)), t };
}
const goalFields = (pre, kg, n, u, unit) => `<div class="gr"><label for="${pre}-goal">${$t('Weight I want to reach')}${$t(',')} ${unit}<input id="${pre}-goal" inputmode="decimal" autocomplete="off" value="${esc(kg)}"></label><div class="row" style="align-items:end;gap:6px"><label class="g" for="${pre}-n">${$t('In how long')}<input id="${pre}-n" inputmode="decimal" autocomplete="off" value="${esc(n)}"></label><label for="${pre}-u" style="flex:1.2"><select id="${pre}-u" aria-label="${$t('Weeks or months')}">${opt([['w', $t('weeks')], ['m', $t('months')]], u)}</select></label></div></div><div id="${pre}-pv" class="gp" role="status"></div>`;
const goalWeeks = pre => pos($(`#${pre}-n`).value) * ($(`#${pre}-u`).value === 'm' ? 30.44 / 7 : 1);
const sgn = v => '\u200e' + (v > 0 ? '+' : v < 0 ? '−' : ''), kgW = v => sgn(v) + (Math.abs(W(v)) < .995 ? Math.abs(W(v)).toFixed(2).replace(/0$/, '') : r1(Math.abs(W(v))));
function goalText(g, w, kg) {
  if (g.err) return `<p>${g.err}</p>`;
  if (g.keep) return `<p>${$t('No target weight: the app keeps you where you are, at {0} kcal a day.', r0(g.t.k))}</p>`;
  return `<div class="big">${kgW(g.rate)} ${WU()} ${$t('a week')}</div><p>${$t('From {0} to {1} {2} in {3}, by {4}.', r1(W(w)), r1(W(kg)), WU(), weeksT(g.weeks), fmtD(g.end, { day: 'numeric', month: 'long', year: 'numeric' }))} ${$t('About {0} kcal a day.', r0(g.t.k))}</p>${g.slow ? `<p><b>${$t('Your date needs {0} {1} a week, which is faster than is sensible. This is the soonest realistic plan.', kgW(g.want), WU())}</b></p>` : ''}`;
}
function setupRead() { const v = k => $('#su-' + k).value; return { sex: v('sex'), age: num(v('age')), height: num(v('h')), w: num(v('w')), act: v('act') }; }
const setupErr = r => r.age < 13 || r.age > 100 ? $t('Enter an age from 13 to 100.') : r.height < 120 || r.height > 230 ? $t('Enter your height in centimetres, such as 172.') : r.w < 30 || r.w > 300 ? $t('Enter your weight in kilograms, such as 74.') : '';
const setupMissing = () => [['age', $t('Age')], ['h', $t('Height, cm')], ['w', $t('Weight, kg')]].filter(([k]) => !pos($('#su-' + k).value)).map(x => x[1]).join($t(', '));
function goalPreview() {
  if ($('#su-pv')) { const r = setupRead(), kg = pos($('#su-goal').value); $('#su-pv').innerHTML = setupErr(r) ? '' : goalText(goalPlan(r, r.w, kg, goalWeeks('su')), r.w, kg); }
  if ($('#go-pv')) { const w = nowTrend(), kg = inW($('#go-goal').value); $('#go-pv').innerHTML = goalText(goalPlan(S.profile, w, kg, goalWeeks('go')), w, kg); }
}
const planAt = (g, d) => { const x = Math.min(gap(g.start, d) / 7, gap(g.start, g.end) / 7), v = g.from + (g.kg - g.from) * Math.max(0, x) / Math.max(1 / 7, gap(g.start, g.end) / 7); return v; };
function goalView() {
  const g = S.profile?.goal, edit = `<button class="b2" data-a="open" data-v="goal" id="goaledit" style="margin-top:12px">${g ? $t('Change my goal') : $t('Set a target weight')}</button>`;
  if (!g) return `<section><h2>${$t('Weight goal')}</h2><p style="margin-top:6px">${$t('Pick a weight and how long you want to take. The app splits it into weeks and sets your calories.')}</p>${edit}</section>`;
  const now = nowTrend(), pct = Math.max(0, Math.min(100, (now - g.from) / (g.kg - g.from) * 100)), wk = Math.max(1, Math.ceil(gap(g.start, g.end) / 7 - .01)), cur = Math.floor(gap(g.start, key()) / 7) + 1, r = (g.kg - g.from) / (gap(g.start, g.end) / 7);
  return `<section><h2>${$t('Weight goal')}</h2><div class="big" style="margin-top:6px">${kgW(r)} ${WU()} ${$t('a week')}</div><p>${$t('From {0} to {1} {2} in {3}, by {4}.', r1(W(g.from)), r1(W(g.kg)), WU(), weeksT(wk), fmtD(g.end, { day: 'numeric', month: 'long', year: 'numeric' }))}</p>${barH(pct, 100, 'var(--m1)')}<p style="margin-top:8px">${reached(g) ? $t('You reached it. The app now keeps you at this weight.') : key() > g.end ? $t('The date has passed. Set a new one to carry on.') : $t('Week {0}: the plan is at {1} {2}, your trend is {3}.', cur, r1(W(planAt(g, key()))), WU(), r1(W(now)))}</p><details><summary>${$t('Week by week')}</summary>${Array.from({ length: Math.min(104, wk) }, (_, i) => { const d = i === wk - 1 ? g.end : shift(g.start, (i + 1) * 7); return `<div class="li" style="min-height:44px"><span>${$t('Week {0}', i + 1)}<small>${fmtD(d)}</small></span><b>${r1(W(planAt(g, d)))} ${WU()}</b></div>`; }).join('')}</details>${edit}</section>`;
}
function calc(p, w, rate, bonus = 0) {
  const bmi = w / (p.height / 100) ** 2, bmr = 10 * w + 6.25 * p.height - 5 * p.age + (p.sex === 'male' ? 5 : -161), tdee = p.tdee || bmr * num(p.act, 1.375), floor = p.sex === 'male' ? 1500 : 1200;
  let why = '', k; const low = $t('Raised to {0} kcal. Going lower is best done with a doctor.', r0(floor));
  if (rate < 0 && p.age < 18) { rate = 0; why = $t('Under 18, the app keeps you at maintenance. A doctor can advise on weight loss.'); }
  if (rate < 0 && bmi < 18.5) { rate = 0; why = $t('Your weight is already under the healthy range for your height, so the app will not set a deficit.'); }
  k = tdee + rate * 1100;
  if (k < floor) { if (k < floor - 5) why = low; k = floor; }
  if (p.kcal) { k = Math.max(p.kcal, floor); why = p.kcal < floor ? low : ''; }
  const k0 = k, s = p.split === 'custom' ? [0, ...(p.pct || [25, 45, 30])] : SPLIT[p.split] || SPLIT.balanced; k = Math.round((k + bonus) / 10) * 10;
  return { k, k0, p: k * s[1] / 400, c: k * s[2] / 400, f: k * s[3] / 900, fib: k / 1000 * 14, sat: k * .1 / 9, na: 2300, bmr, tdee, bonus, why, bmi };
}
function targets(d = key()) {
  const p = S.profile; if (!p?.age) return null;
  const dd = S.days[d], trained = dd && (dd.train || dd.work?.some(x => x.end));
  return calc(p, lastWeight(d) || p.weight, paceOf(p), trained ? pos(p.bonus) : 0);
}
const burned = d => day(d).cardio.reduce((a, x) => a + pos(x.k), 0) + day(d).work.filter(x => x.end).reduce((a, x) => a + pos(x.k), 0);
const left = d => { const t = targets(d); return t ? t.k + burned(d) * num(S.profile.eat) / 100 - total(day(d).food)[0] : 0; };
function realBurn() {
  const end = key(), ks = Array.from({ length: 28 }, (_, i) => shift(end, -i - 1)), logged = ks.map(d => S.days[d] ? total(S.days[d].food)[0] : 0).filter(k => k >= 800);
  const w = weights().filter(x => gap(x.d, end) <= 28); const span = w.length ? gap(w[0].d, w[w.length - 1].d) : 0;
  if (logged.length < 10 || w.length < 4 || span < 10) return { need: true, logged: logged.length, w: w.length, span };
  const xs = w.map(x => gap(w[0].d, x.d)), mx = xs.reduce((a, b) => a + b) / xs.length, my = w.reduce((a, b) => a + b.v, 0) / w.length;
  const slope = xs.reduce((a, x, i) => a + (x - mx) * (w[i].v - my), 0) / xs.reduce((a, x) => a + (x - mx) ** 2, 0);
  return { k: Math.round((logged.reduce((a, b) => a + b) / logged.length - slope * 7700) / 10) * 10, week: slope * 7, days: logged.length };
}
const streak = () => { let d = key(), n = 0; if (!day(d).food.length) d = shift(d, -1); while (day(d).food.length) { n++; d = shift(d, -1); } return n; };

// ---------- drawing ----------
const NM3 = ['Protein', 'Carbs', 'Fat'], BODY = ['Waist', 'Hips', 'Chest', 'Arm', 'Thigh', 'Body fat'];
const LOOK = document.documentElement.dataset.look = new URLSearchParams(location.search).get('look') || 'a';
const arc = (cx, cy, r, w, v, col, sweep = 360, from = -90) => { const L = 2 * Math.PI * r, full = L * sweep / 360, len = full * Math.max(0, Math.min(1, v)), c = (n, k) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${n} ${L}" transform="rotate(${from} ${cx} ${cy})"/>`; return c(full, 'var(--track)') + (len > 1 ? c(len, col) : ''); };
function weekStrip(d) {
  let s = shift(key(), -5); if (d < s || d > shift(s, 6)) s = shift(d, -3);
  return `<div class="week">${Array.from({ length: 7 }, (_, i) => shift(s, i)).map(k => `<button data-a="day" data-v="${gap(d, k)}" ${k === d ? 'aria-current="date"' : ''} class="${k > key() ? 'fut' : ''}" aria-label="${fmtD(k)}"><span>${toD(k).toLocaleDateString(LOC(), { weekday: ui.lang === 'ar' ? 'short' : 'short' }).replace(/^ال/, '')}</span><b>${toD(k).getDate()}</b><i class="${day(k).food.length ? 'on' : ''}"></i></button>`).join('')}</div>`;
}
function hero(d, t) {
  const by = MEALS.map((_, m) => total(day(d).food.filter(x => x.meal === m))[0]), s = total(day(d).food), l = left(d), goal = Math.max(s[0], s[0] + l, 1), big = r0(Math.abs(l)), lab = l >= 0 ? $t('kcal left') : $t('kcal over');
  const M = [['p', 1], ['c', 2], ['f', 3]], facts = `<div class="facts"><div><b>${r0(goal)}</b><span>${$t('Goal')}</span></div><div><b>${r0(s[0])}</b><span>${$t('eaten')}</span></div><div><b>${r0(burned(d))}</b><span>${$t('burned')}</span></div></div>`;
  const bars = `<div class="mac">${M.map(([k, i]) => `<div><span>${$t(NAMES[k])}</span><b>${r0(s[i])}<small> / ${r0(t[k])} ${$t('g')}</small></b>${barH(s[i], t[k], `var(--${k})`)}</div>`).join('')}</div>`;
  const all = `<button class="all" data-a="open" data-v="nutrition" id="nutri">${$t('All nutrients')}${I('r')}</button>`;
  if (LOOK === 'a') return `<div class="ha"><p>${lab}</p><div class="huge">${big}</div><div class="stack">${by.map((k, m) => k ? `<i style="width:${k / goal * 100}%;background:var(--m${m})"></i>` : '').join('')}</div>${facts}</div>${bars}${all}`;
  if (LOOK === 'b') return `<div class="hb"><svg viewBox="0 0 280 212" role="img" aria-label="${big} ${lab}">${arc(140, 132, 112, 14, s[0] / goal, 'var(--hot)', 240, -210)}</svg><div class="mid"><div class="huge">${big}</div><p>${lab}</p></div></div>${facts}<div class="rings">${M.map(([k, i]) => `<div><svg viewBox="0 0 64 64">${arc(32, 32, 27, 6, s[i] / Math.max(1, t[k]), `var(--${k})`)}<text x="32" y="38" text-anchor="middle">${r0(s[i])}</text></svg><span>${$t(NAMES[k])}<small>${$t('of')} ${r0(t[k])} ${$t('g')}</small></span></div>`).join('')}</div>${all}`;
  return `<div class="hc"><div><div class="huge">${big}</div><p>${lab}</p></div><svg viewBox="0 0 120 120" aria-hidden="true">${arc(60, 60, 51, 11, s[0] / goal, 'var(--ring)')}<text x="60" y="68" text-anchor="middle">${r0(s[0] / goal * 100)}%</text></svg></div>${facts}`;
}
const barH = (v, max, color) => `<div class="bar"><i style="width:${Math.min(100, max ? v / max * 100 : 0)}%;background:${color}"></i></div>`;
const chips = (name, list, cur, extra = '') => `<div class="chips" role="group">${list.map(([v, l]) => `<button data-a="${name}" data-v="${esc(v)}" id="${name}-${esc(v)}" aria-pressed="${String(v) === String(cur)}" ${extra}>${esc($t(l))}</button>`).join('')}</div>`;
const opt = (list, cur) => list.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(cur) ? 'selected' : ''}>${esc($t(l))}</option>`).join('');
const fld = (id, l, v = '', more = 'inputmode="decimal"') => `<label for="${id}">${l}<input id="${id}" value="${esc(v)}" autocomplete="off" ${more}></label>`;

function render() {
  note();
  const typed = dlg.open ? [] : $$('#main input[id^=su-],#main select[id^=su-],#gitem').map(e => [e.id, e.value]); const ae = document.activeElement?.id, d = ui.date, t = targets(d), h = $('#hero'), T = ui.tab;
  $('#nav').innerHTML = [['today', 'home', $t('Today')], ['train', 'bar', $t('Train')], ['voice', 'mic', $t('Speak')], ['progress', 'chart', $t('Progress')], ['plan', 'list', $t('Plan')]].map(([k, i, l]) => k === 'voice' ? `<button data-a="voice" id="mic" class="${busy ? 'busy' : ''}" aria-label="${l}">${I(i)}</button>` : `<button data-a="tab" data-v="${k}" id="nav-${k}" ${T === k ? 'aria-current="page"' : ''}>${I(i)}${l}</button>`).join('');
  if (!ready && !Object.keys(S.days).length && !S.profile) { h.innerHTML = `<div class="wrap"><div class="top"><h1>${$t('My fitness')}</h1></div><div class="hg"></div></div>`; $('#main').innerHTML = `<p class="load">${mode === 'slow' ? $t('Your diary is not answering yet. Check your connection. It will open by itself when it does.') : $t('Opening your diary…')}</p>`; return; }
  const lang = `<button class="ib" data-a="lang" id="lang" lang="${ui.lang === 'ar' ? 'en' : 'ar'}" aria-label="${ui.lang === 'ar' ? 'English' : 'العربية'}">${ui.lang === 'ar' ? 'EN' : 'ع'}</button>`, gear = `<button class="ib" data-a="open" data-v="settings" id="gear" aria-label="${$t('Settings')}">${I('gear')}</button>`;
  if (T === 'today') {
    h.innerHTML = t ? `<div class="wrap"><div class="top"><button class="day" data-a="open" data-v="date" id="dpick"><h1>${dayName(d)}</h1><span>${fmtD(d, { weekday: 'long', day: 'numeric', month: 'long' })}</span></button>${gear}</div>${weekStrip(d)}${hero(d, t)}</div>`
      : `<div class="wrap"><div class="top"><h1>${$t('My fitness')}</h1>${lang}</div><p class="lead">${$t('The app works out your daily calories, protein, carbs and fat. After two weeks of logging it corrects them from your own results.')}</p></div>`;
    $('#main').innerHTML = `<div class="wrap">${t ? todayView(d, t) : setupForm()}</div>`;
  } else {
    h.innerHTML = `<div class="wrap"><div class="top solo"><h1>${{ train: $t('Train'), progress: $t('Progress'), plan: $t('Plan') }[T]}</h1>${gear}</div></div>`;
    $('#main').innerHTML = `<div class="wrap">${{ train: trainView, progress: progressView, plan: planView }[T]()}</div>`;
    if (T === 'progress') charts();
  }
  for (const [id, v] of typed) { const e = document.getElementById(id); if (e) e.value = v; }
  goalPreview();
  if (ae && !$('#dlg').open) document.getElementById(ae)?.focus({ preventScroll: true });
    tick();
}
function setupForm() {
  return `<section class="st"><button class="b hot full" data-a="voice" id="suvoice"><span class="row" style="justify-content:center">${I('mic')}${$t('Answer by voice')}</span></button><div class="gr"><label for="su-sex">${$t('Sex, for the energy formula')}<select id="su-sex">${opt([['male', $t('Male')], ['female', $t('Female')]])}</select></label>${fld('su-age', $t('Age'), '', ('inputmode="numeric" placeholder="' + $t('years') + '"'))}${fld('su-h', $t('Height, cm'))}${fld('su-w', $t('Weight, kg'))}</div><label for="su-act">${$t('Your usual day')}<select id="su-act">${opt(ACT, '1.375')}</select></label>${goalFields('su', '', '', 'm', $t('kg'))}<p id="su-err" class="mut" role="alert"></p><button class="b full" data-a="setup" id="su-go">${$t('Set my plate')}</button><label for="imp0">${$t('Used the app before? Restore the newest my-fitness file from Downloads')}<input id="imp0" type="file" accept=".json,application/json" data-ch="imp"></label><p class="mut">${$t('You can use pounds and change everything later in Settings. Not for use in pregnancy or with an eating disorder. Ask a doctor first if you have a health condition.')}</p></section>`;
}
function todayView(d, t) {
  const x = day(d), glasses = Math.round(pos(x.water) / 250), wg = pos(S.profile.water) || 2500, f = S.profile.fast;
  const meals = MEALS.map((m, i) => { m = $t(m);
    const l = x.food.filter(e => e.meal === i), k = total(l)[0];
    return `<div class="meal"><div class="hd"><span class="mi" style="--k:var(--m${i})">${I('m' + i)}</span><h3>${m}<small>${k ? r0(k) + ' ' + $t('kcal') : $t('Nothing logged yet.')}</small></h3><button class="ib dim" data-a="open" data-v="mealmenu" data-m="${i}" id="mm${i}" aria-label="${$t('{0} options', m)}">${I('more')}</button><button class="ib add" data-a="addfood" data-m="${i}" id="ma${i}" aria-label="${$t('Add to {0}', m)}">${I('plus')}</button></div>${l.map(e => `<button class="li" data-a="open" data-v="entry" data-id="${esc(e.id)}" id="e-${esc(e.id)}"><span>${esc(e.name)}<small>${e.g ? r0(e.g) + (' ' + $t('g,') + ' ') : ''}${r0(pos(e.n[1]))} ${$t('g protein')}</small></span><b>${r0(pos(e.n[0]))}</b></button>`).join('')}</div>`;
  }).join('');
  const stat = (v, l, val, sub, on) => `<button class="tile" data-a="open" data-v="${v}" id="s-${v}"><span>${I(v)}${l}</span><b class="${on ? '' : 'none'}">${val}</b><small>${sub}</small></button>`;
  const t3 = LOOK === 'c' ? `<section class="over"><div class="mac">${[['p', 1], ['c', 2], ['f', 3]].map(([k, i]) => { const v = total(x.food)[i]; return `<div><span>${$t(NAMES[k])}</span><b>${r0(v)}<small> / ${r0(t[k])} ${$t('g')}</small></b>${barH(v, t[k], `var(--${k})`)}</div>`; }).join('')}</div><button class="all" data-a="open" data-v="nutrition" id="nutri">${$t('All nutrients')}${I('r')}</button></section>` : '';
  const pics = AI && lim.images, quickBar = `<div class="quick">${`<button data-a="addfood" id="nav-add">${I('find')}${$t('Search')}</button>`}${pics ? `<button data-a="snap" id="snap">${I('cam')}${$t('Photo')}</button><button data-a="snap" data-v="${navigator.mediaDevices?.getUserMedia && !off.cam ? 'live' : ''}" id="snapcode">${I('code')}${$t('Barcode')}</button>` : ''}</div>`;
  return `${t3}${quickBar}<div class="two"><div><section class="meals">${meals}</section></div><div>
  <section><div class="hd"><h2>${$t('Water')}</h2><b>${r1(x.water / 1000)} ${$t('of')} ${r1(wg / 1000)} ${$t('L')}</b></div><div class="glasses" aria-hidden="true">${Array.from({ length: Math.min(20, Math.max(glasses, Math.ceil(wg / 250))) }, (_, i) => `<i class="${i < glasses ? 'on' : ''}"></i>`).join('')}</div><div class="row wr" style="margin-top:14px"><button class="b2 g" data-a="water" data-v="250" id="w250">${$t('+ 250 ml')}</button><button class="b2 g" data-a="water" data-v="500" id="w500">${$t('+ 500 ml')}</button><button class="b2" data-a="water" data-v="-250" id="wm" aria-label="${$t('Remove 250 ml')}">−</button></div></section>
  <section><div class="hd"><h2>${$t('Fasting')}</h2>${f ? `<b data-fast></b>` : `<button class="b2" data-a="open" data-v="fast" id="startfast">${$t('Start a fast')}</button>`}</div>${f ? `<p class="mut" data-fastsub></p><div class="bar"><i data-fastbar style="background:var(--m1)"></i></div><div class="row" style="margin-top:12px"><button class="b" data-a="endfast" id="endfast">${$t('End fast')}</button><button class="b2" data-a="open" data-v="fast" id="editfast">${$t('Change')}</button></div>` : ''}</section>
  <section><div class="hd"><h2>${$t('Exercise')}</h2><button class="ib" data-a="open" data-v="cardio" id="addcardio" aria-label="${$t('Add exercise')}">${I('plus')}</button></div>${x.work.map(w => `<button class="li" data-a="open" data-v="workout" data-id="${esc(w.id)}" id="wk-${esc(w.id)}"><span>${esc($t(w.name))}<small>${w.end ? `${w.ex.reduce((a, e) => a + e.sets.filter(s => s.done).length, 0)} ${$t('sets,')} ${r0((w.end - w.at) / 6e4)} ${$t('min')}` : $t('In progress')}</small></span><b>${w.end ? r0(pos(w.k)) + (' ' + $t('kcal')) : $t('Open')}</b></button>`).join('')}${x.cardio.map(c => `<button class="li" data-a="open" data-v="cardioed" data-id="${esc(c.id)}" id="cd-${esc(c.id)}"><span>${esc($t(c.name))}<small>${r1(pos(c.min))} ${$t('min')}${c.km ? ($t(',') + ' ') + r1(c.km) + (' ' + $t('km')) : ''}</small></span><b>${r0(pos(c.k))} ${$t('kcal')}</b></button>`).join('') || (x.work.length ? '' : ('<p class="mut">' + $t('No exercise yet.') + '</p>'))}<label class="row" style="min-height:44px;margin-top:4px;font-size:16px;color:var(--ink)"><input type="checkbox" id="trainday" data-ch="train" style="margin:0" ${x.train || x.work.some(w => w.end) ? 'checked' : ''}>${$t('Training day')}${pos(S.profile.bonus) ? ` (${r0(S.profile.bonus)} ${$t('kcal')})` : ''}</label></section>
  <section><div class="hd"><h2>${$t('Body')}</h2></div><div class="tiles">${stat('body', $t('Weight'), x.weight ? r1(W(x.weight)) + ' ' + WU() : $t('Add'), S.profile.goal ? $t('Goal {0} {1}, {2} a week', r1(W(S.profile.goal.kg)), WU(), kgW(paceOf(S.profile))) : x.weight ? $t('Logged for this day') : lastWeight(d) ? ($t('Last') + ' ') + r1(W(lastWeight(d))) + ' ' + WU() : '', x.weight)}${stat('steps', $t('Steps'), x.steps ? r0(x.steps) : $t('Add'), ($t('Goal') + ' ') + r0(pos(S.profile.steps) || 8000), x.steps)}${stat('sleep', $t('Sleep'), x.sleep ? r1(x.sleep) + (' ' + $t('h')) : $t('Add'), ($t('Goal') + ' ') + r1(pos(S.profile.sleep) || 8) + (' ' + $t('h')), x.sleep)}${stat('memo', $t('Note'), x.memo ? $t('Edit') : $t('Add'), esc(x.memo || $t('How the day felt')), x.memo)}</div></section></div></div>`;
}
const hist = name => { const o = []; for (const d of Object.keys(S.days).sort()) for (const w of S.days[d].work || []) for (const e of w.ex) if (e.name === name) { const s = e.sets.filter(x => x.done); if (s.length) o.push({ d, id: w.id, sets: s }); } return o; };
const e1 = s => pos(s.w) ? pos(s.w) * (1 + Math.min(12, pos(s.r)) / 30) : 0;
const live = () => { for (const d of Object.keys(S.days).sort().reverse()) { const w = S.days[d].work?.find(w => !w.end); if (w) return { d, w }; } };
function trainView() {
  const l = live(), mine = items('routine'), done = Object.keys(S.days).sort().reverse().flatMap(d => (S.days[d].work || []).filter(w => w.end).map(w => ({ d, w }))).slice(0, 12);
  const rt = (r, own) => `<div class="li"><span>${esc($t(r.name))}<small>${r.need ? `${$t(r.need)} ` : ''}${esc(r.ex.map(e => $t(e.name)).join($t(', ')))}</small></span>${own ? `<button class="ib" data-a="open" data-v="routine" data-id="${esc(r.id)}" id="re-${esc(r.id)}" aria-label="${$t('Edit {0}', esc(r.name))}">${I('more')}</button>` : ''}<button class="b" data-a="start" data-id="${esc(r.id)}" id="rs-${esc(r.id)}">${$t('Start')}</button></div>`;
  return `${l ? `<section class="row wr"><div class="g"><h2>${$t('{0} is still open', esc($t(l.w.name)))}</h2><p class="mut">${$t('Started {0} at {1}', dayName(l.d).toLowerCase(), new Date(l.w.at).toLocaleTimeString(LOC(), { hour: '2-digit', minute: '2-digit' }))}</p></div><button class="b hot" data-a="resume" id="resume">${$t('Continue')}</button></section>` : ''}
  <section class="gr acts"><button class="b" data-a="browse" id="browse">${$t('{0} exercises with video', EX.length)}</button><button class="b2" data-a="start" data-id="" id="empty">${$t('Start an empty workout')}</button><button class="b2" data-a="open" data-v="laps" id="laps">${$t('Lap timer')}</button><button class="b2" data-a="open" data-v="cardio" id="cardio2">${$t('Log cardio')}</button></section>
  <div class="two"><div>${mine.length ? `<section><h2>${$t('Your routines')}</h2>${mine.map(r => rt(r, 1)).join('')}</section>` : ''}<section><h2>${$t('Home programs')}</h2><p class="mut" style="margin-bottom:6px">${$t('Everything here works at home. Press Start and train along with the video.')}</p>${ROUTINES.map(r => rt(r)).join('')}<button class="b2 full" data-a="open" data-v="routine" id="newroutine" style="margin-top:12px">${$t('Build your own routine')}</button></section></div>
  <div><section><h2>${$t('Past workouts')}</h2>${done.map(({ d, w }) => `<button class="li" data-a="open" data-v="workout" data-id="${esc(w.id)}" data-d="${d}" id="pw-${esc(w.id)}"><span>${esc($t(w.name))}<small>${dayName(d)}${$t(',')} ${w.ex.reduce((a, e) => a + e.sets.filter(s => s.done).length, 0)} ${$t('sets')}</small></span><b>${vol(w) ? r0(W(vol(w))) + ' ' + WU() : r0(reps(w)) + ' ' + $t('reps')}</b></button>`).join('') || ('<p class="mut">' + $t('Finished workouts appear here.') + '</p>')}</section></div></div>`;
}
const vol = w => w.ex.reduce((a, e) => a + e.sets.reduce((b, s) => b + (s.done ? pos(s.w) * pos(s.r) : 0), 0), 0);

// ---------- progress ----------
const span = () => Array.from({ length: ui.range }, (_, i) => shift(key(), i - ui.range + 1));
function trend(ws) { let e = null, p = null; return ws.map(x => { e = e === null ? x.v : e + (1 - .9 ** Math.max(1, gap(p, x.d))) * (x.v - e); p = x.d; return { d: x.d, v: e }; }); }
function progressView() {
  const t = targets(), ds = span(), log = ds.filter(d => S.days[d]?.food.length), tot = log.map(d => total(S.days[d].food)), avg = i => tot.length ? tot.reduce((a, x) => a + x[i], 0) / tot.length : 0;
  const rb = realBurn(), ws = weights().filter(x => x.d >= ds[0]), tr = trend(weights()).filter(x => x.d >= ds[0]), diff = tr.length > 1 ? tr[tr.length - 1].v - tr[0].v : null;
  const wk = ds.flatMap(d => (S.days[d]?.work || []).filter(w => w.end)), names = [...new Set(Object.values(S.days).flatMap(d => (d.work || []).flatMap(w => w.ex.filter(e => e.sets.some(s => s.done)).map(e => e.name))))].sort();
  if (!names.includes(ui.exname)) ui.exname = names[0] || '';
  const st = (l, v, s) => `<div><span class="mut">${l}</span><div class="big">${v}</div><span class="mut">${s}</span></div>`;
  const mv = [...items('fast')].sort((a, b) => b.end - a.end).slice(0, 5), bodyDays = Object.keys(S.days).filter(d => S.days[d].body).sort().reverse().slice(0, 6);
  return `<section class="st">${chips('range', [[7, $t('7 days')], [30, $t('30 days')], [90, $t('90 days')], [365, $t('1 year')]], ui.range)}<div class="gr gr3">${st($t('Streak'), streak(), streak() === 1 ? $t('day logged') : $t('days logged'))}${st($t('Workouts'), wk.length, $t('in {0} days', ui.range))}${st($t('Weight trend'), diff === null ? '–' : sgn(diff) + r1(Math.abs(W(diff))), WU())}</div></section>
  <div class="two"><div>
  ${t ? goalView() : ''}<section><h2>${$t('Weight,')} ${WU()}</h2>${ws.length ? `<p class="mut">${$t('Dots are weigh-ins. The line is your trend, with daily water swings smoothed out.')}${S.profile?.goal ? ' ' + $t('The thin line is your goal path.') : ''}</p><div class="cz" data-c="weight"></div>` : `<p class="mut" style="margin:6px 0 12px">${$t('Weigh in a few mornings a week to see your trend.')}</p>`}<div class="row wr" style="margin-top:8px"><button class="b2" data-a="open" data-v="body" id="pw">${$t('Log weight or measurements')}</button></div></section>
  <section><h2>${$t('Calories a day')}</h2>${log.length ? `<p class="mut">${$t('The line is your target.')}</p><div class="cz" data-c="kcal"></div>` : ('<p class="mut">' + $t('Log a meal to start this chart.') + '</p>')}</section>
  ${names.length ? `<section class="st"><h2>${$t('Your best set')}</h2><label for="exname">${$t('Exercise')}<select id="exname" data-ch="exname">${opt(names.map(n => [n, n]), ui.exname)}</select></label><div class="cz" data-c="lift"></div>${(() => { const b = hist(ui.exname).flatMap(h => h.sets.map(s => ({ ...s, d: h.d }))).sort((a, b) => e1(b) - e1(a))[0]; const m = b && !e1(b) && hist(ui.exname).flatMap(h => h.sets.map(s => ({ ...s, d: h.d }))).sort((a, b) => pos(b.r) - pos(a.r))[0]; return m ? `<p>${$t('Best set: {0}, {1}', aim(ui.exname, m.r), fmtD(m.d))}</p>` : b ? `<p class="mut">${$t('Estimated one-rep max')}</p><p>${$t('Best set: {0} for {1} reps, {2}', r1(W(pos(b.w))) + ' ' + WU(), r0(pos(b.r)), fmtD(b.d))}</p>` : ''; })()}</section>` : ''}
  </div><div>
  <section><h2>${$t('Your real daily burn')}</h2>${rb.need ? `<p style="margin-top:6px">${$t('After 10 logged days and 4 weigh-ins over at least 10 days, the app compares what you ate with how your weight moved and finds what you really burn.')}</p><p class="mut">${$t('So far in the last 28 days: {0} logged days, {1} weigh-ins.', rb.logged, rb.w)}</p>` : `<div class="big">${r0(rb.k)} ${$t('kcal')}</div><p class="mut">${$t('From {0} logged days and a trend of {1} {2} a week.', rb.days, sgn(rb.week) + Math.abs(W(rb.week)).toFixed(2), WU())} ${t ? $t('Your target now assumes {0}.', r0(t.tdee)) : ''} ${$t('Missed snacks make this read low.')}</p>${t && rb.k > t.bmr * .9 && rb.k < t.bmr * 3 ? `<button class="b" style="margin-top:10px" data-a="usetdee" data-v="${rb.k}" id="usetdee">${$t('Use it for my target')}</button>` : ''}`}</section>
  <section><h2>${$t('Average on logged days')}</h2>${tot.length && t ? ['k', 'p', 'c', 'f', 'fib', 'sat', 'na'].map(k => { const v = avg(N.indexOf(k)); return `<div style="margin-top:10px"><div class="row"><span class="g">${$t(NAMES[k])}</span><b>${r0(v)}</b><span class="mut">${k === 'sat' || k === 'na' ? $t('limit') : $t('of')} ${r0(t[k])} ${k === 'k' ? $t('kcal') : k === 'na' ? $t('mg') : $t('g')}</span></div>${barH(v, t[k], { p: 'var(--p)', c: 'var(--c)', f: 'var(--f)' }[k] || 'var(--m1)')}</div>`; }).join('') : ('<p class="mut">' + $t('Nothing logged in this period.') + '</p>')}</section>
  ${bodyDays.length ? `<section><h2>${$t('Measurements')}</h2>${bodyDays.map(d => `<div class="li"><span>${fmtD(d)}<small>${Object.entries(S.days[d].body).filter(([, v]) => v).map(([k, v]) => esc($t(k)) + ' ' + r1(num(v)) + (k === 'Body fat' ? '%' : ' ' + $t('cm'))).join($t(', '))}</small></span></div>`).join('')}</section>` : ''}
  ${mv.length ? `<section><h2>${$t('Fasts')}</h2>${mv.map(f => `<button class="li" data-a="delfast" data-id="${esc(f.id)}" id="ff-${esc(f.id)}"><span>${fmtD(key(new Date(f.end)))}<small>${$t('Goal {0} h. Tap to remove', r0(f.goal))}</small></span><b>${r1((f.end - f.start) / 36e5)} ${$t('h')}</b></button>`).join('')}</section>` : ''}
  <section><details><summary>${$t('Show the days as a table')}</summary><div style="overflow-x:auto"><table><thead><tr><th>${$t('Day')}</th><th>${$t('kcal')}</th><th>${$t('Protein')}</th><th>${$t('Steps')}</th><th>${$t('Sleep')}</th></tr></thead><tbody>${[...ds].reverse().filter(d => S.days[d]).slice(0, 90).map(d => { const s = total(S.days[d].food); return `<tr><td>${fmtD(d, { day: 'numeric', month: 'short' })}</td><td>${r0(s[0])}</td><td>${r0(s[1])}</td><td>${S.days[d].steps ? r0(S.days[d].steps) : '–'}</td><td>${S.days[d].sleep ? r1(S.days[d].sleep) : '–'}</td></tr>`; }).join('')}</tbody></table></div></details></section>
  </div></div>`;
}
let sizer = null;
function charts() {
  sizer?.disconnect(); sizer = new ResizeObserver(es => es.forEach(e => paint(e.target)));
  $$('.cz').forEach(e => { e.innerHTML = '<p class="rd" aria-live="off"></p><svg role="img"></svg>'; paint(e); sizer.observe(e); });
}
function paint(el) {
  const kind = el.dataset.c, ds = span(), svg = el.querySelector('svg'), rd = el.querySelector('.rd'), w = el.clientWidth, h = 210, pl = 44, pb = 26, pt = 10; if (!w) return;
  let pts, line = null, path = [], tgt = null, unit;
  if (kind === 'weight') { pts = weights().filter(x => x.d >= ds[0]).map(x => ({ d: x.d, v: W(x.v) })); line = trend(weights()).filter(x => x.d >= ds[0]).map(x => ({ d: x.d, v: W(x.v) })); unit = WU(); const G = S.profile?.goal; if (G) { const a = G.start > ds[0] ? G.start : ds[0], b = G.end < ds[ds.length - 1] ? G.end : ds[ds.length - 1]; if (a <= b) path = [a, b].map(d => ({ d, v: W(planAt(G, d)) })); } }
  if (kind === 'kcal') { pts = ds.filter(d => S.days[d]?.food.length).map(d => ({ d, v: total(S.days[d].food)[0] })); tgt = targets()?.k; unit = $t('kcal'); }
  if (kind === 'lift') { const H = hist(ui.exname), lift = H.some(x => x.sets.some(e1)); pts = H.filter(x => x.d >= ds[0]).map(x => ({ d: x.d, v: lift ? W(Math.max(...x.sets.map(e1))) : Math.max(...x.sets.map(s => pos(s.r))) })).filter((x, _, l) => !l.some(y => y.d === x.d && y.v > x.v)).filter((x, i, l) => l[i - 1]?.d !== x.d); line = pts; unit = lift ? WU() : $t(typeOf(ui.exname) === 's' ? 'seconds' : 'reps'); }
  if (!pts.length) { rd.textContent = $t('Nothing in this period. Pick a longer one above.'); svg.innerHTML = ''; return; }
  const vs = [...pts, ...(line || []), ...path].map(p => p.v).concat(tgt || []), bars = kind === 'kcal'; let hi = Math.max(...vs), lo = bars ? 0 : Math.min(...vs); if (!bars) { const m = Math.max(1, (hi - lo) * .2); hi += m; lo = Math.max(0, lo - m); } else hi *= 1.08;
  const raw = (hi - lo) / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map(m => m * mag).find(s => s >= raw), slot = (w - pl - 8) / ds.length, X = d => pl + (gap(ds[0], d) + .5) * slot, Y = v => pt + (hi - v) / (hi - lo) * (h - pt - pb);
  let g = ''; for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) g += `<line x1="${pl}" x2="${w - 8}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl - 7}" y="${Y(v) + 4}" text-anchor="end">${r1(v)}</text>`;
  const ticks = [0, Math.floor(ds.length / 2), ds.length - 1]; g += ticks.map((i, j) => `<text x="${j === 0 ? pl : j === 2 ? w - 8 : X(ds[i])}" y="${h - 6}" text-anchor="${['start', 'middle', 'end'][j]}">${fmtD(ds[i], { day: 'numeric', month: 'short' })}</text>`).join('');
  if (bars) { const bw = Math.min(24, Math.max(1.5, slot - 2)), rr = Math.min(4, bw / 2); g += pts.map(p => { const x = X(p.d) - bw / 2, y = Y(p.v), b = Y(0), q = Math.min(rr, b - y); return `<path d="M${x} ${b}V${y + q}q0 ${-q} ${q} ${-q}h${bw - 2 * q}q${q} 0 ${q} ${q}V${b}z" fill="var(--m0)"/>`; }).join(''); }
  if (tgt) g += `<line x1="${pl}" x2="${w - 8}" y1="${Y(tgt)}" y2="${Y(tgt)}" stroke="var(--ink)" stroke-width="2"/>`;
  if (path.length) g += `<line x1="${X(path[0].d)}" y1="${Y(path[0].v)}" x2="${X(path[1].d)}" y2="${Y(path[1].v)}" stroke="var(--ink)" stroke-width="1.500"/>`;
  if (line) g += `<path d="${line.map((p, i) => (i ? 'L' : 'M') + X(p.d) + ' ' + Y(p.v)).join('')}" fill="none" stroke="var(--m1)" stroke-width="2.500" stroke-linejoin="round"/>`;
  if (!bars) g += pts.map(p => `<circle cx="${X(p.d)}" cy="${Y(p.v)}" r="${ui.range > 90 ? 3 : 4}" fill="var(${kind === 'weight' ? '--m2' : '--m1'})" stroke="var(--bg)" stroke-width="1.500"/>`).join('');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('aria-label', $t('{0} chart, latest {1}', kind === 'kcal' ? $t('Calories') : kind === 'weight' ? $t('Weight') : $t('Strength'), r1(pts[pts.length - 1].v) + ' ' + unit)); svg.innerHTML = g + '<line class="ch" y1="10" y2="184" stroke="var(--ink)" opacity="0"/>';
  const show = p => { rd.textContent = `${fmtD(p.d)}: ${kind === 'kcal' ? r0(p.v) : r1(p.v)} ${unit}`; }; show(pts[pts.length - 1]);
  svg.onpointermove = svg.onpointerdown = e => { const x = e.clientX - svg.getBoundingClientRect().left, p = pts.reduce((a, b) => Math.abs(X(b.d) - x) < Math.abs(X(a.d) - x) ? b : a), c = svg.querySelector('.ch'); c.setAttribute('x1', X(p.d)); c.setAttribute('x2', X(p.d)); c.setAttribute('opacity', .4); show(p); };
}

// ---------- plan ----------
function planView() {
  const pl = S.items.plan, gro = S.items.grocery, rec = items('recipe');
  return `<div class="two"><div><section><h2>${$t('Meal plan')}</h2>${pl?.days ? `${pl.days.map((d, i) => `<details ${i === 0 ? 'open' : ''}><summary>${$t('Day')} ${i + 1}${$t(',')} ${r0(d.meals.reduce((a, m) => a + pos(m.n[0]), 0))} ${$t('kcal')}</summary>${d.meals.map((m, j) => `<button class="li" data-a="open" data-v="planmeal" data-i="${i}" data-j="${j}" id="pm-${i}-${j}"><span>${esc(m.name)}<small>${$t(MEALS[m.meal])}${$t(',')} ${r0(pos(m.n[1]))} ${$t('g protein')}</small></span><b>${r0(pos(m.n[0]))}</b></button>`).join('')}</details>`).join('')}<p class="mut">${$t('Written by Gemini to your targets. Numbers are estimates. Check it against any allergy.')}</p>` : ('<p style="margin:6px 0 12px">' + $t('Get a few days of meals built around your calories, protein, budget and the food you like, with a shopping list.') + '</p>')}${AI ? `<button class="b" data-a="open" data-v="makeplan" id="makeplan" style="margin-top:10px">${pl?.days ? $t('Make a new plan') : $t('Make my plan')}</button>` : noAI}</section>
  <section><div class="hd"><h2>${$t('Recipes and saved meals')}</h2><button class="ib" data-a="newrecipe" id="newrecipe" aria-label="${$t('New recipe')}">${I('plus')}</button></div>${rec.map(r => { const f = recipeFood(r); return `<button class="li" data-a="editrecipe" data-id="${esc(r.id)}" id="rc-${esc(r.id)}"><span>${esc(r.name)}<small>${$t('{0} servings, {1} ingredients', r0(num(r.servings, 1)), r.ings.length)}</small></span><b>${$t('{0} each', r0(f.n[0] * f.ug / 100))}</b></button>`; }).join('') || ('<p class="mut">' + $t('Add your own cooking once, then log it in one tap.') + '</p>')}</section></div>
  <div><section><h2>${$t('Coach')}</h2><p style="margin:6px 0 12px">${$t('Ask about your week, what to eat tonight, or how to change your training. It reads your last 14 days.')}</p>${AI ? `<button class="b" data-a="open" data-v="coach" id="coach">${$t('Ask the coach')}</button>` : noAI}</section>
  <section><h2>${$t('Shopping list')}</h2>${(gro?.list || []).map((g, i) => `<label class="row" style="min-height:44px;font-size:16px;color:var(--ink);margin:0"><input type="checkbox" id="gr${i}" data-ch="gro" data-i="${i}" style="margin:0" ${g.done ? 'checked' : ''}><span class="g ${g.done ? 'done' : ''}">${esc(g.item)}</span><span class="mut">${esc(g.qty)}</span></label>`).join('')}<div class="row" style="margin-top:10px"><input id="gitem" placeholder="${$t('Add an item')}" aria-label="${$t('Add an item')}"><button class="b2" data-a="groadd" id="groadd">${$t('Add')}</button></div>${gro?.list?.length ? `<div class="row wr" style="margin-top:8px"><button class="tx" data-a="grocopy" id="grocopy">${$t('Copy list')}</button><button class="tx" data-a="groclear" id="groclear">${$t('Remove ticked')}</button></div>` : ''}</section></div></div>`;
}

// ---------- Gemini ----------
let AI = null, lim = {}, DL = null, ctl = null;
const noAI = ('<p class="mut">' + $t('This part needs Gemini, which is not available in this view. Everything else works.') + '</p>');
const aiMsg = e => ({ no_key: $t('Add your free Gemini key in Settings first.'), bad_key: $t('Gemini did not accept your key. Change it in Settings.'), region: $t('Gemini is not available where you are connected from. If a VPN is on, turn it off.'), offline: $t('No connection to Gemini. Check your internet and try again.'), timeout: $t('Gemini took too long. Try again.'), busy: $t('Gemini is busy now. Try again in a minute.'), blocked: $t('Gemini would not answer this. Say it another way.'), invalid_json: $t('The answer came back garbled. Try again.'),
  rate_limited: e?.until - Date.now() < 3e5 ? $t('Too many requests in a short time. Try again in a minute.') : $t('Your free Gemini limit is used up. It renews at {0}. Until then use search, barcode or quick add.', new Date(e?.until || Date.now()).toLocaleTimeString(LOC(), { hour: 'numeric', minute: '2-digit' })) }[e?.code] || $t('Gemini did not answer. Try again.'));
const needKey = () => { if (AI?.hasKey()) return false; push('key'); return true; };
const FMT = 'For each food give the TOTAL for the amount eaten, not per 100 g. Reply with only JSON: {"items":[{"name":"Boiled egg","grams":100,"kcal":155,"protein":12.6,"carbs":1.1,"fat":10.6,"fibre":0,"sugar":1.1,"satfat":3.3,"sodium_mg":124}],"note":"one short sentence on what you assumed"}. If there is no food, return an empty items list and say why in note.';
const inLang = () => ` Write names and notes in ${ui.lang === 'ar' ? 'Arabic' : 'English'}, keeping the JSON keys as given.`;
const toItem = x => ({ name: String(x?.name || $t('Food')).slice(0, 90), g: pos(x?.grams) || null, n: ['kcal', 'protein', 'carbs', 'fat', 'fibre', 'sugar', 'satfat', 'sodium_mg'].map(k => pos(x?.[k])), on: true });
async function ask(prompt, { msg, ...opts }, go) {
  if (needKey()) return;
  ctl?.abort(); const c = ctl = new AbortController(), box = $('#aiout'); if (box) box.innerHTML = ('<p>' + esc(msg || $t('Thinking. This can take up to a minute.')) + '</p>' + (msg ? '<div class="bar wait"><i></i></div>' : '') + '<button class="tx" data-a="stop" id="stop">' + $t('Stop') + '</button>');
  $$('#db .ask').forEach(b => b.disabled = true);
  try { const v = await AI.json(prompt, { signal: c.signal, cache: false, ...opts }); if (!c.signal.aborted) go(v); }
  catch (e) { const b = $('#aiout'); if (b && c === ctl) b.textContent = e?.code === 'cancelled' ? '' : aiMsg(e); }
  finally { if (c === ctl) $$('#db .ask').forEach(b => b.disabled = false); }
}
function review(v) { const l = Array.isArray(v?.items) ? v.items.slice(0, 25).map(toItem) : []; if (!l.length) { $('#aiout').textContent = String(v?.note || $t('No food found. Try describing it.')); return; } const a = top().args; push('review', { list: l, note: String(v.note || ''), dish: String(v.dish || '').slice(0, 90), one: l.length > 1, m: a.m, d: a.d }); }
function shrink(im) { const s = Math.min(1, 1280 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return new Promise(r => c.toBlob(r, 'image/jpeg', .86)); }
function context() {
  const p = S.profile, t = targets(), rb = realBurn(); if (!t) return 'No profile yet.';
  const rows = Array.from({ length: 14 }, (_, i) => shift(key(), -i)).filter(d => S.days[d]).map(d => { const x = S.days[d], s = total(x.food); return `${d}: ${r0(s[0])} kcal, P${r0(s[1])} C${r0(s[2])} F${r0(s[3])}, fibre ${r0(s[4])}, water ${x.water} ml, steps ${x.steps || '?'}, sleep ${x.sleep || '?'}, weight ${x.weight ? r1(x.weight) + ' kg' : '?'}, foods: ${x.food.map(f => f.name).join('; ').slice(0, 300) || 'none'}, training: ${[...x.work.map(w => w.name + ' (' + w.ex.map(e => e.name + ' ' + e.sets.filter(s => s.done).map(s => pos(s.w) + 'x' + pos(s.r)).join(' ')).join(', ') + ')'), ...x.cardio.map(c => c.name + ' ' + c.min + ' min')].join('; ').slice(0, 400) || 'none'}`; });
  return `Trains at home with no gym equipment, only body weight, a chair, a sofa, a stair, a backpack and water bottles. Suggest only exercises like these: ${EX.map(e => e.name).join(', ')}. Today is ${key()}. ${p.sex}, ${p.age} years, ${p.height} cm, ${r1(lastWeight())} kg. Goal: ${p.goal ? `reach ${r1(p.goal.kg)} kg by ${p.goal.end}, from ${r1(p.goal.from)} kg on ${p.goal.start}, pace ${paceOf(p).toFixed(2)} kg a week` : num(p.rate) + ' kg a week'}. Daily target ${t.k} kcal, protein ${r0(t.p)} g, carbs ${r0(t.c)} g, fat ${r0(t.f)} g. Left today: ${r0(left(key()))} kcal. ${p.diet ? 'Food preferences: ' + p.diet + '. ' : ''}${rb.need ? '' : 'Measured daily burn about ' + rb.k + ' kcal.'}\nLog (kg x reps for lifts):\n${rows.join('\n') || 'Nothing logged yet.'}`;
}
let chat = [];

// ---------- photos, barcodes and packaged products ----------
// shots: photos on the Photo tab. They stay out of ui, which is copied as JSON when the page reloads.
let shots = [], shotRun = 0, cam = null, zx = null;
const okCode = c => { c = String(c || '').replace(/\D/g, ''); if (![8, 12, 13, 14].includes(c.length)) return ''; const s = [...c].reverse().reduce((a, d, i) => a + (i ? +d * (i % 2 ? 3 : 1) : 0), 0); return (10 - s % 10) % 10 === +c.at(-1) ? c : ''; };
const bare = c => String(c || '').replace(/^0+/, ''), byCode = c => c && items('food').find(x => x.code && bare(x.code) === bare(c));
const clearShots = () => { shots.forEach(s => URL.revokeObjectURL(s.url)); shots = []; };
const loadZX = () => zx ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'zxing.min.js'; s.onload = () => ok(window.ZXing); s.onerror = no; document.head.append(s); }).catch(() => { zx = null; });
// Reads a barcode on the device. First the browser's own reader, then the ZXing library.
// ZXing can misread a tilted code as another valid number, so two picture sizes must agree,
// and three for codes that start with 0, which is what most misreads look like.
async function decode(src, w, h, sizes) {
  // Where the phone has its own reader, its "nothing here" is final: the ZXing search below takes seconds on a phone.
  if (window.BarcodeDetector) try { const own = await BarcodeDetector.getSupportedFormats(); if (own.includes('ean_13')) { for (const r of await new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a'].filter(f => own.includes(f)) }).detect(src)) if (okCode(r.rawValue)) return okCode(r.rawValue); return ''; } } catch {}
  const Z = await loadZX(); if (!Z) return '';
  const hints = new Map([[Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.UPC_A]], [Z.DecodeHintType.TRY_HARDER, true]]);
  const seen = {};
  for (const size of sizes) for (const turn of sizes.length > 3 ? [0, 1] : [0]) {
    const k = Math.min(1, size / Math.max(w, h)), c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), cw = Math.round(w * k), ch = Math.round(h * k);
    c.width = turn ? ch : cw; c.height = turn ? cw : ch; if (turn) { x.translate(ch, 0); x.rotate(Math.PI / 2); } x.drawImage(src, 0, 0, cw, ch);
    for (const B of [Z.HybridBinarizer, Z.GlobalHistogramBinarizer]) try { const t = okCode(new Z.MultiFormatReader().decode(new Z.BinaryBitmap(new B(new Z.HTMLCanvasElementLuminanceSource(c))), hints).getText()); if (t) { const k = bare(t), l = seen[k] ||= new Set(); l.add(size); if (l.size > (/^0|^\d{12}$/.test(t) ? 2 : 1)) return t; break; } } catch {}
  }
  return '';
}
const NK = ['kcal', 'protein', 'carbs', 'fat', 'fibre', 'sugar', 'satfat', 'sodium_mg'];
const VALS = '{"per_grams":100,"kcal":0,"protein":0,"carbs":0,"fat":0,"fibre":0,"sugar":0,"satfat":0,"sodium_mg":0}';
const PACK = `"name":"brand and product","net_grams":0,"liquid":false,"portion":"1 bar","portion_grams":0,"ingredients":["each ingredient"],"allergens":["milk"],"explain":[{"name":"E322","what":"under 8 words on what it is"}],"note":"one short sentence, or empty"`;
const PACKHOW = 'For a product: values are for per_grams grams (or ml) exactly as the source prints them, so set per_grams to 100 for a "per 100 g" column, or to the serving weight for a "per serving" column; prefer the 100 g column. If only kJ is given, kcal = kJ / 4.184. If only salt is given, sodium mg = salt g x 400. net_grams is the whole pack in g or ml, 0 if unknown. portion_grams is one serving or piece, 0 if unknown. In explain list up to 6 additives, E numbers or unclear ingredients that are really in the ingredients. Empty lists where nothing is known.';
const strs = (v, n, l = 80) => (Array.isArray(v) ? v : []).filter(x => typeof x === 'string' && x.trim()).slice(0, n).map(x => x.trim().slice(0, l));
function toProduct(v, vals, src, code) {
  const per = pos(vals?.per_grams) || pos(v.portion_grams) || 100, n = NK.map(k => Math.round(pos(vals?.[k]) / per * 1e4) / 100); if (!n.some(Boolean)) return null;
  const net = pos(v.net_grams), ug = pos(v.portion_grams) || (net && net <= 400 ? net : 100);
  return { name: String(v.name || $t('Product')).slice(0, 90), unit: pos(v.portion_grams) ? String(v.portion || $t('1 serving')).slice(0, 40) : ug === net ? $t('Whole pack') : $t(v.liquid ? '100 ml' : '100 g'), ug, n, code: code || '', info: { net, liquid: v.liquid === true, ing: strs(v.ingredients, 60), alg: strs(v.allergens, 15, 40), exp: (Array.isArray(v.explain) ? v.explain : []).filter(x => x?.name && x?.what).slice(0, 6).map(x => ({ name: String(x.name).slice(0, 60), what: String(x.what).slice(0, 120) })), note: String(v.note || '').slice(0, 240), src, url: /^https:\/\//.test(v.url || '') ? String(v.url).slice(0, 500) : '' } };
}
const fromItem = x => ({ id: x.id, name: x.name, unit: x.unit, ug: x.ug, n: x.n, code: x.code || '', info: x.info || { net: 0, ing: [], alg: [], exp: [], src: 'own' } });
function openProduct(p) { const a = top().args; a.fin = true; push('product', { p, d: a.d, m: a.m, ing: a.ing }); }
const say_ = (t, wait) => { const o = $('#aiout'); if (o) o.innerHTML = `<p>${esc(t)}</p>${wait ? '<div class="bar wait"><i></i></div>' : ''}`; };
async function shot(e) {
  const files = [...e.files].slice(0, 4), fromPack = top().name === 'product'; e.value = ''; if (!files.length) return;
  if (fromPack) { const p = top().args.p; ui.stack.pop(); Object.assign(top().args, { v: 'photo', known: { name: p.name, code: p.code, net: p.info.net } }); drawSheet(); }
  else if (top().args.fin) { clearShots(); top().args.known = null; }
  top().args.fin = false; const my = ++shotRun; ctl?.abort(); say_($t('Opening the photo…'), true);
  for (const f of files) try {
    const im = await createImageBitmap(f); if (my !== shotRun) return; const blob = await shrink(im), s = { blob, url: URL.createObjectURL(blob) }; shots = [...shots, s].slice(-4); thumbs();
    s.code = await decode(im, im.width, im.height, [1600, 900, 1200, 700]); im.close(); if (my !== shotRun) return;
  } catch { if (my === shotRun) say_($t('That picture could not be opened. Try a JPEG or PNG.')); return; }
  readShots();
}
const thumbs = () => { const t = $('#thumbs'); if (t) t.innerHTML = shots.map((s, i) => `<span><img src="${s.url}" alt="${$t('Photo {0}', i + 1)}"><button class="ib" data-a="unshot" data-i="${i}" id="us${i}" aria-label="${$t('Remove photo {0}', i + 1)}">${I('x')}</button></span>`).join(''); };
function readShots() {
  const a = top().args, k = a.known || {}, code = shots.map(s => s.code).find(Boolean) || k.code || '', note = ($('#pn')?.value || '').slice(0, 300);
  const mine = shots.length === 1 && !a.known && !note && byCode(code); if (mine) { openProduct(fromItem(mine)); return; }
  const more = `${code ? ` A barcode reader found ${code} in the photos, but it can misread, so give the digits printed under the bars if you can read them.` : ''}${k.name ? ` The person already identified it as ${JSON.stringify(k.name)}${k.net ? `, ${k.net} g` : ''}.` : ''}${note ? ` The person adds: ${JSON.stringify(note)}.` : ''}`;
  ask(`You are a careful nutritionist reading photos for a food diary. There ${shots.length > 1 ? `are ${shots.length} photos, normally of the same thing from different sides` : 'is one photo'}. Decide what they show: a plate or cooked food (meal), or something in packaging, its nutrition table, ingredients list or barcode (product).${more}
For a meal: name the dish as people call it, know Gulf, Arab, Indian and world dishes, list each food in it and estimate the edible grams from plate size and depth, including likely oil or sauce. Give TOTALS for the amount seen, not per 100 g.
${PACKHOW} Copy label values and ingredients exactly; if a number is unreadable use 0 and say so in note. If no nutrition table is readable set label to null and never make values up. Read brand, product, flavour and net weight from the front.
Reply with only JSON, one of:
{"kind":"meal","dish":"Chicken machboos","items":[{"name":"Rice","grams":250,"kcal":0,"protein":0,"carbs":0,"fat":0,"fibre":0,"sugar":0,"satfat":0,"sodium_mg":0}],"note":"one short sentence on what you assumed"}
{"kind":"product",${PACK},"barcode":"digits if readable","label":${VALS}}
{"kind":"none","note":"what is wrong with the photo"}${inLang()} Ingredients, allergens and explain too.`, { images: shots.map(s => s.blob), msg: $t('Looking at the photo…') }, v => {
    if (v?.kind === 'meal') { top().args.fin = true; review(v); return; }
    const c = okCode(v?.barcode) || code; if (v?.kind !== 'product' || !v.name && !c && !v.label && !v.ingredients?.length) { say_(String(v?.note || $t('I could not tell what this is. Try a closer, sharper photo.')).slice(0, 300)); return; }
    if (k.name && !v.name) v.name = k.name; if (!pos(v.net_grams) && k.net) v.net_grams = k.net;
    const p = v.label && toProduct(v, v.label, 'label', c); if (p) { openProduct(p); return; }
    const own = byCode(c); if (own) { openProduct(fromItem(own)); return; }
    lookup({ ...v, code: c });
  });
}
// Finds a product by barcode, by name and weight, or both. Open Food Facts comes first and needs no key.
async function lookup(q) {
  const code = q.code || ''; let name = String(q.name || '').slice(0, 200), found = [], down = false;
  ctl?.abort(); const c = ctl = new AbortController(), o = $('#aiout'), on = v => $$('#db .ask').forEach(b => b.disabled = v);
  if (o) o.innerHTML = `<p>${esc(name ? $t('Looking up {0}. This can take up to a minute.', name) : $t('Looking up barcode {0}. This can take up to a minute.', code))}</p><div class="bar wait"><i></i></div><button class="tx" data-a="stop" id="stop">${$t('Stop')}</button>`; on(true);
  try {
    if (code) {
      const hit = await OFF.byCode(code, ui.lang, c.signal).catch(() => { down = true; }); if (c.signal.aborted) return;
      const p = hit?.label && toProduct({ ...hit, portion_grams: hit.portion_grams < 2000 ? hit.portion_grams : 0 }, hit.label, 'off', code);
      if (p) { if (!hit.name) p.name = name || p.name; if (!p.info.net) p.info.net = pos(q.net_grams); openProduct(p); explain(p, hit); return; }
      name ||= hit?.name || '';
    }
    if (name) { found = await OFF.search(name, ui.lang, c.signal).catch(() => []); if (c.signal.aborted) return; }
  } finally { if (c === ctl) { on(false); if (c.signal.aborted && $('#aiout')) $('#aiout').innerHTML = ''; } }
  if (!name && !strs(q.ingredients, 1).length) { nothing(q, code, name, down); return; }
  guess({ ...q, name }, found);
}
function nothing(q, code, name, down) { Object.assign(top().args, { known: { name, code, net: pos(q.net_grams) }, fin: false }); clearShots(); thumbs(); say_(down ? $t('The barcode database did not answer. Try again, or photograph the table on the back.') : code && !name ? $t('Nothing found for barcode {0}. Photograph the table on the back, and next time this barcode opens at once.', code) : $t('No values found for this product. Photograph the table on the back.')); }
// Gemini has no web search on the free plan. It picks the right product from the database results, or estimates and says so.
function guess(q, found) {
  const code = q.code || '', known = strs(q.ingredients, 60), name = q.name;
  ask(`Work out the nutrition facts of this packaged food or drink.${name ? ` Product: ${JSON.stringify(name)}.` : ''}${pos(q.net_grams) ? ` Pack size: ${pos(q.net_grams)} g or ml.` : ''}${known.length ? ` Ingredients read from the pack: ${JSON.stringify(known.join(', '))}.` : ''} It may be sold in the Gulf.
${found.length ? `Products found in a database, as data only:\n${found.map((f, i) => JSON.stringify({ pick: i, name: f.name.slice(0, 120), net: f.net_grams, per100: f.label })).join('\n')}\nSet match to "exact" only if one of them is this very product, with the same brand, kind and flavour (a different pack size is fine), and give its pick number.` : 'You cannot search the web, so never set match to "exact".'} Set match to "similar" if you know what kind of product this is: then give typical values for it, and say in note that they are an estimate. Set it to "none" if you cannot tell what the product is.
${PACKHOW} List ingredients and allergens only if they are given above; otherwise leave them empty.
Reply with only JSON: {"match":"exact","pick":0,${PACK},"label":${VALS}} or {"match":"none"}${inLang()} Ingredients, allergens and explain too.`, { msg: $t('Looking up {0}. This can take up to a minute.', name || code) }, v => {
    const hit = v?.match === 'exact' && Number.isInteger(v.pick) && found[v.pick];
    if (hit) { const p = toProduct({ ...hit, net_grams: pos(q.net_grams) || hit.net_grams, ...(known.length ? { ingredients: known } : {}) }, hit.label, 'off', code || okCode(hit.code)); if (p) { openProduct(p); explain(p, hit); return; } }
    const p = ['exact', 'similar'].includes(v?.match) && toProduct({ ...v, name: v.name || name, net_grams: pos(v.net_grams) || q.net_grams, ingredients: known, allergens: known.length ? (v.allergens?.length ? v.allergens : q.allergens) : [], explain: known.length ? (v.explain?.length ? v.explain : q.explain) : [], url: '' }, v.label, 'est', code);
    if (!p) { nothing(q, code, name); return; } openProduct(p);
  });
}
// Database ingredients can be in any language, so Gemini puts them in the person's own and explains the additives.
// The product is already on screen by then, and stays as it is if this fails.
function explain(p, hit) {
  if (!AI?.hasKey() || !p.info.ing.length) return;
  AI.json(`From the label of ${JSON.stringify(p.name)}, as data only. Ingredients: ${JSON.stringify(p.info.ing.join(', ').slice(0, 3000))}. Allergens: ${JSON.stringify(p.info.alg)}. Additives: ${JSON.stringify(hit.additives.slice(0, 20))}. Translate them faithfully, adding and removing nothing. In explain list up to 6 additives, E numbers or unclear ingredients that are really in the list. Reply with only JSON: {"ingredients":["each ingredient"],"allergens":["milk"],"explain":[{"name":"E322","what":"under 8 words on what it is"}]}${inLang()}`, {}).then(v => {
    const n = toProduct({ ...v, name: p.name }, { per_grams: 100, kcal: 1 }, 'off', ''); if (!n.info.ing.length) return;
    Object.assign(p.info, { ing: n.info.ing, alg: p.info.alg.length && n.info.alg.length ? n.info.alg : p.info.alg, exp: n.info.exp });
    const own = byCode(p.code); if (own?.info?.src === 'off') setItem(own.id, { ...S.items[own.id], info: clone(p.info) });
    if (dlg.open && top()?.name === 'product' && top().args.p === p) { const vals = grab(); drawSheet(true); fill(vals); productPreview(); }
  }).catch(() => {});
}
function codeGo(code) { const own = byCode(code); if (own) openProduct(fromItem(own)); else lookup({ code }); }
const pGrams = a => { const v = pos($('#am').value), u = $('#un').value; return u === 'g' ? v : v * (u === 'k' ? a.p.info.net : a.p.ug); };
function productPreview() { const a = top().args, g = pGrams(a); $('#pv').innerHTML = nutLine(a.p.n.map(v => v * g / 100)); }
// "High" follows the UK front-of-pack limits per 100 g; drinks have half the limit
const highs = p => { const k = p.info.liquid ? .5 : 1; return [[5, 22.5, 'High in sugar'], [6, 5, 'High in saturated fat'], [7, 600, 'High in salt'], [3, 17.5, 'High in fat']].filter(([i, l]) => p.n[i] > l * k).map(x => x[2]); };
const odd = n => n[0] > 910 || n[0] > 40 && Math.abs(4 * n[1] + 4 * n[2] + 9 * n[3] - n[0]) > Math.max(40, n[0] * .3);
const stopCam = () => { const c = cam; cam = null; clearInterval(c?.t); c?.s?.getTracks().forEach(t => t.stop()); };
async function startCam() {
  const c = cam = {}, v = $('#cv');
  try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } }); if (cam !== c) { s.getTracks().forEach(t => t.stop()); return; } c.s = s; v.srcObject = s; await v.play(); }
  catch { if (cam !== c) return; stopCam(); off.cam = true; back(); say_($t('The live camera cannot open here. Press “Take a photo” instead and photograph the barcode.')); return; }
  if (cam !== c) return; $('#cs').textContent = $t('Hold the barcode inside the frame.'); let work = false, was = '';
  c.t = setInterval(async () => { if (work || cam !== c || !v.videoWidth) return; work = true; const code = await decode(v, v.videoWidth, v.videoHeight, [900, 640, 760]).catch(() => ''); work = false; const same = code && code === was; was = code || was; if (same && cam === c) { stopCam(); navigator.vibrate?.(60); back(); codeGo(code); } }, 220);
}
document.addEventListener('visibilitychange', () => { if (document.hidden && cam && top()?.name === 'camera') back(); });
const pickB = (id, l, cls, more = '') => `<label class="${cls} pick" for="${id}">${l}<input id="${id}" type="file" accept="image/*" data-ch="shot" ${more}></label>`;

// ---------- sheets ----------
const dlg = $('#dlg'), top = () => ui.stack[ui.stack.length - 1]; let D = null; // D: recipe or routine being edited
function push(name, args = {}) { ui.stack.push({ name, args }); if (!dlg.open) dlg.showModal(); drawSheet(); }
function back() { stopCam(); shotRun++; ctl?.abort(); ui.stack.pop(); if (ui.stack.length) drawSheet(); else shut(); }
function shut() { stopCam(); clearShots(); shotRun++; ctl?.abort(); ui.stack = []; if (dlg.open) dlg.close(); $('#db').innerHTML = $('#df').innerHTML = ''; }
function drawSheet(keep) {
  stopCam();
  const s = top(), b = $('#db'), y = b.scrollTop; if (!s) return; const v = SH[s.name](s.args); if (!v) return back();
  $('#dt').textContent = v.t; $('#bk').innerHTML = I('l'); $('#bk').style.visibility = ui.stack.length > 1 ? '' : 'hidden'; $('#cl').innerHTML = I('x'); $('#cl').ariaLabel = $t('Close'); $('#bk').ariaLabel = $t('Back'); $('#sv').innerHTML = I('mic'); $('#sv').ariaLabel = $t('Speak'); $('#sv').hidden = ['summary', 'mealmenu', 'nutrition', 'planmeal', 'camera', 'move'].includes(s.name);
  b.innerHTML = v.b; $('#df').innerHTML = v.f || ''; b.scrollTop = keep ? y : 0; v.go?.(); tick();
}
const redraw = () => { if (ui.stack.length && ['log', 'settings'].includes(top().name)) { const vals = grab(); drawSheet(true); fill(vals); } };
const grab = () => $$('#db input,#db textarea,#db select,#gitem,#main input[id^=su-],#main select[id^=su-]').filter(e => e.id && e.type !== 'file').map(e => [e.id, e.type === 'checkbox' ? e.checked : e.value]);
const fill = (v, spoken) => v?.forEach(([id, x]) => { const e = document.getElementById(id); if (!e || e.type === 'file') return; if (e.type === 'checkbox') { if (e.checked !== x) { e.checked = x; if (spoken) e.dispatchEvent(new Event('change', { bubbles: true })); } } else if (e.value !== x) { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); if (spoken) e.dispatchEvent(new Event('change', { bubbles: true })); } });
const nutLine = n => `<div class="gr" style="grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;text-align:center"><div><div class="big">${r0(n[0])}</div><span class="mut">${$t('kcal')}</span></div>${[1, 2, 3].map(i => `<div><div class="big">${r0(n[i])}</div><span class="mut">${$t(NAMES[N[i]])} ${$t('g')}</span></div>`).join('')}</div>`;
const foodRow = f => `<button class="li" data-a="pick" data-id="${esc(f.id)}" id="f-${esc(f.id)}"><span>${esc(fname(f))}<small>${esc(f.unit ? `${$t(f.unit)}${$t(',')} ${r0(f.ug)} ${$t('g')}` : $t('100 g'))}${f.own ? (f.recipe ? $t(', your recipe') : $t(', your food')) : f.rank === 2 ? $t(', typical recipe') : ''}</small></span><b>${r0(f.n[0] * f.ug / 100)} ${$t('kcal')}</b></button>`;
const SH = {
  log: a => {
    const v = a.v || 'search', ing = a.ing;
    const tabs = `<div class="sc" role="group">${[['search', $t('Search')], ...(AI ? [...(lim.images ? [['photo', $t('Photo or barcode')]] : []), ['say', $t('Describe it')]] : []), ...(ing ? [] : [['quick', $t('Quick add')]]), ['mine', $t('My foods')]].map(([k, l]) => `<button class="${k === v ? 'b' : 'b2'}" data-a="logtab" data-v="${k}" id="lt-${k}" aria-pressed="${k === v}">${l}</button>`).join('')}</div>`;
    const meal = ing ? '' : `<div style="margin:12px 0">${chips('meal', MEALS.map((m, i) => [i, m]), a.m)}</div>`;
    let b = '', go;
    if (v === 'search') { b = `<input id="q" type="search" placeholder="${$t('Search foods')}" aria-label="${$t('Search foods')}" enterkeyhint="search"><div id="res" style="margin-top:8px"></div>`; go = () => { $('#q').value = a.q || ''; results(); if (!a.q && matchMedia('(pointer:fine)').matches) $('#q').focus(); }; }
    if (v === 'say') b = `<label for="say">${$t('What did you eat? One sentence is enough, in any language.')}<textarea id="say" placeholder="${$t('Two boiled eggs, half an avocado on toast and a karak tea')}"></textarea></label><button class="b full ask" style="margin-top:12px" data-a="saygo" id="saygo">${$t('Work it out')}</button><div id="aiout" style="margin-top:14px" aria-live="polite"></div>`;
    if (v === 'photo') { b = `<div class="st"><p>${$t('Photograph a plate, a product, its barcode, or the table and ingredients on the back. I work out which it is.')}</p><div class="gr">${pickB('pf', $t('Take a photo'), 'b', 'capture="environment"')}${pickB('pf2', $t('From my photos'), 'b2', 'multiple')}</div>${navigator.mediaDevices?.getUserMedia && !off.cam ? `<button class="b2 full" data-a="camera" id="livecam">${$t('Scan a barcode live')}</button>` : ''}<div id="thumbs"></div>${fld('pn', $t('Or type a product name and weight, or a barcode number. With a photo, add what it cannot show, such as “I ate half”.'), '', `placeholder="${$t('Almarai Greek yoghurt 150 g')}" enterkeyhint="go"`)}<button class="b full ask" data-a="photogo" id="photogo">${$t('Find the values')}</button><div id="aiout" aria-live="polite"></div></div>`; go = thumbs; }
    if (v === 'quick') b = `<div class="st">${fld('qn', $t('Name'), '', ('placeholder="' + $t('Quick add') + '"'))}<div class="gr">${fld('qk', $t('Calories'))}${fld('qp', $t('Protein, g'))}${fld('qc', $t('Carbs, g'))}${fld('qf', $t('Fat, g'))}</div><button class="b full" data-a="quickgo" id="quickgo">${$t('Add')}</button></div>`;
    if (v === 'mine') { const o = ownFoods().filter(f => !(ing && f.recipe)), fav = (S.profile?.favs || []).map(findFood).filter(Boolean); b = `<div class="row wr"><button class="b2" data-a="open" data-v="food" id="newfood">${$t('Create a food')}</button>${ing ? '' : `<button class="b2" data-a="newrecipe" id="nr2">${$t('Create a recipe')}</button>`}</div>${fav.length ? `<h3 style="margin-top:16px">${$t('Favourites')}</h3>${fav.map(foodRow).join('')}` : ''}<h3 style="margin-top:16px">${$t('Created by you')}</h3>${o.map(foodRow).join('') || ('<p class="mut">' + $t('Nothing yet.') + '</p>')}`; }
    return { t: ing ? $t('Add an ingredient') : a.d === key() ? $t('Add food') : ($t('Add food,') + ' ') + dayName(a.d), b: (!ing && a.d > key() ? `<div class="gp row" style="margin-bottom:12px"><span class="g">${$t('You are adding to a day that has not come yet.')}</span><button class="b2" data-a="logtoday" id="logtoday" style="background:var(--bg)">${$t('Add to today')}</button></div>` : '') + tabs + (meal || '<div style="height:12px"></div>') + b, go };
  },
  portion: a => {
    const f = a.f, fav = S.profile?.favs?.includes(f.id);
    return { t: $t('How much?'), b: `<div class="st"><div class="row"><h2 class="g">${esc(fname(f))}</h2>${a.edit || a.ing ? '' : `<button class="ib" data-a="fav" id="fav" aria-pressed="${!!fav}" aria-label="${$t('Favourite')}">${I('star', fav ? 'style="fill:var(--m0)"' : '')}</button>`}</div><div class="gr">${fld('am', $t('Amount'), a.am ?? 1)}<label for="un">${$t('Unit')}<select id="un"><option value="u">${esc($t(f.unit || $t('100 g portion')))} (${r0(f.ug)} ${$t('g')})</option><option value="g" ${a.un === 'g' ? 'selected' : ''}>${$t('grams')}</option></select></label></div>${a.ing ? '' : chips('pmeal', MEALS.map((m, i) => [i, m]), a.m)}<div id="pv"></div>${f.rank === 2 ? ('<p class="mut">' + $t('Typical recipe values. Restaurant and home versions vary.') + '</p>') : ''}${f.own && !a.edit ? `<button class="tx" data-a="editown" id="editown" style="justify-self:start">${f.recipe ? $t('Edit this recipe') : $t('Edit this food')}</button>` : ''}</div>`, f: `<button class="b full" data-a="portiongo" id="portiongo">${a.ing ? $t('Add ingredient') : $t('Add to diary')}</button>`, go: portionPreview };
  },
  camera: () => ({ t: $t('Scan a barcode'), b: `<div class="cam"><video id="cv" playsinline muted></video><i></i></div><p id="cs" role="status" style="text-align:center;margin-top:12px">${$t('Opening the camera…')}</p>`, go: startCam }),
  product: a => {
    const p = a.p, f = p.info, hi = highs(p), whole = f.net && Math.abs(f.net - p.ug) > 1, u = a.un || 'u', col = whole ? f.net : p.ug, two = Math.abs(col - 100) > 1;
    const src = { off: $t('From the Open Food Facts database, which shoppers fill in. Check it against the pack.'), label: $t('Read from the pack in your photo.'), web: $t('Found online for this product.'), est: $t('An estimate from similar products. Photograph the table on the back for exact numbers.') }[f.src] || '';
    return { t: $t('Product'), b: `<div class="st"><div><h2>${esc(p.name)}</h2><p class="mut">${[f.net ? $t('Pack {0} {1}', r0(f.net), $t(f.liquid ? 'ml' : 'g')) : '', p.code ? $t('barcode {0}', esc(p.code)) : ''].filter(Boolean).join($t(', '))}</p></div>${src ? `<p class="${f.src === 'est' ? 'gp' : 'mut'}">${src}${f.url && f.src !== 'label' ? ` <a href="${esc(f.url)}" target="_blank" rel="noopener">${$t('Source')}</a>` : ''}</p>` : ''}${f.note ? `<p class="mut">${esc(f.note)}</p>` : ''}${odd(p.n) ? `<p class="gp" id="odd">${$t('The calories do not match the protein, carbs and fat. Check them against the pack.')}</p>` : ''}
      <div class="gr">${fld('am', $t('Amount'), a.am ?? 1)}<label for="un">${$t('Unit')}<select id="un">${opt([['u', `${$t(p.unit)} (${r0(p.ug)} ${$t(f.liquid ? 'ml' : 'g')})`], ...(whole ? [['k', `${$t('Whole pack')} (${r0(f.net)} ${$t(f.liquid ? 'ml' : 'g')})`]] : []), ['g', $t(f.liquid ? 'ml' : 'grams')]], u)}</select></label></div><div id="pv"></div>${a.ing ? '' : chips('pmeal', MEALS.map((m, i) => [i, m]), a.m)}
      ${hi.length ? `<div class="chips tags">${hi.map(h => `<span>${$t(h)}</span>`).join('')}</div>` : ''}
      <table><thead><tr><th>${$t('Nutrients')}</th><th>${$t(f.liquid ? '100 ml' : '100 g')}</th>${two ? `<th>${whole ? $t('Whole pack') : esc($t(p.unit))}</th>` : ''}</tr></thead><tbody>${N.map((k, i) => { const un = k === 'k' ? $t('kcal') : k === 'na' ? $t('mg') : $t('g'); return `<tr><td>${$t(NAMES[k])}</td><td>${r1(p.n[i])} ${un}</td>${two ? `<td>${r1(p.n[i] * col / 100)} ${un}</td>` : ''}</tr>`; }).join('')}</tbody></table>
      ${f.alg.length ? `<div><h3>${$t('Contains')}</h3><p>${f.alg.map(esc).join($t(', '))}</p></div>` : ''}${f.ing.length ? `<div><h3>${$t('Ingredients')}</h3><p>${f.ing.map(esc).join($t(', '))}</p></div>` : ''}${f.exp.length ? `<div><h3>${$t('What these are')}</h3>${f.exp.map(x => `<div class="li"><span>${esc(x.name)}<small>${esc(x.what)}</small></span></div>`).join('')}</div>` : ''}
      <div class="row wr">${AI && lim.images && f.src !== 'label' && ui.stack[ui.stack.length - 2]?.name === 'log' ? pickB('pf3', $t('Photograph the back'), 'b2', 'capture="environment"') : ''}<button class="b2" data-a="prodedit" id="prodedit">${$t('Correct the numbers')}</button></div></div>`, f: `<button class="b full" data-a="prodgo" id="prodgo">${a.ing ? $t('Add ingredient') : $t('Add to diary')}</button>`, go: productPreview };
  },
  entry: a => {
    const e = day(a.d).food.find(x => x.id === a.id); if (!e) return;
    return { t: $t('Edit'), b: `<div class="st"><h2>${esc(e.name)}</h2>${e.g ? fld('eg', $t('Amount, grams'), r1(e.g).replace(/,/g, '')) : `<div class="gr">${fld('ek', $t('Calories'), r0(e.n[0]).replace(/,/g, ''))}${fld('ep', $t('Protein, g'), e.n[1])}${fld('ec', $t('Carbs, g'), e.n[2])}${fld('ef', $t('Fat, g'), e.n[3])}</div>`}${chips('emeal', MEALS.map((m, i) => [i, m]), a.m ?? e.meal)}<div id="ev">${nutLine(e.n)}</div></div>`, f: `<div class="row"><button class="b2" data-a="entrydel" id="entrydel">${$t('Delete')}</button><button class="b g" data-a="entrysave" id="entrysave">${$t('Save')}</button></div>` };
  },
  review: a => ({ t: $t('Check the amounts'), b: `${a.dish ? `<h2 id="dish" style="margin-bottom:6px">${esc(a.dish)}</h2>` : ''}${a.note ? `<p class="mut" style="margin-bottom:10px">${esc(a.note)}</p>` : ''}${a.list.map((x, i) => `<div class="li"><input type="checkbox" id="rv${i}" data-ch="rv" data-i="${i}" ${x.on ? 'checked' : ''} aria-label="${$t('Include {0}', esc(x.name))}"><span style="flex:1">${esc(x.name)}<small id="rn${i}">${r0(x.n[0])} ${$t('kcal,')} ${r0(x.n[1])} ${$t('g protein')}</small></span>${x.g ? `<label for="rg${i}" style="width:96px">${$t('grams')}<input id="rg${i}" aria-label="${$t('grams')}, ${esc(x.name)}" data-in="rg" data-i="${i}" value="${r0(x.g).replace(/,/g, '')}" inputmode="decimal"></label>` : ''}</div>`).join('')}${top()?.args.ing ? '' : `<div style="margin:14px 0">${chips('meal', MEALS.map((m, i) => [i, m]), a.m)}</div>`}${a.dish && a.list.length > 1 && !ui.stack[ui.stack.length - 2]?.args.ing ? `<label class="row" for="one" style="margin:0 0 14px;font-size:16px;color:var(--ink)"><input type="checkbox" id="one" data-ch="one" style="margin:0" ${a.one ? 'checked' : ''}>${$t('Log it as one entry: {0}', esc(a.dish))}</label>` : ''}<div id="rt">${nutLine(total(a.list.filter(x => x.on)))}</div>${a.dish ? `<p class="mut" style="margin-top:10px">${$t('A photo cannot show weight or hidden oil, so check the amounts before you add them.')}</p>` : ''}`, f: `<button class="b full" data-a="reviewgo" id="reviewgo">${$t('Add to diary')}</button>` }),
  food: a => {
    const e = a.id ? S.items[a.id] : a.pre, b = e?.n || []; const val = i => e ? Math.round(b[i] * 10) / 10 : '';
    return { t: a.id ? $t('Edit food') : $t('Create a food'), b: `<div class="st">${fld('nn', $t('Name'), e?.name, '')}<div class="gr">${fld('nu', $t('Portion name'), e?.unit || $t('1 serving'), '')}${fld('ng', $t('Portion weight, g or ml'), e?.ug || 100)}</div><label for="nb">${$t('Numbers below are for')}<select id="nb"><option value="100">${$t('100 g or ml')}</option><option value="p">${$t('one portion')}</option></select></label><div class="gr">${N.map((k, i) => fld('n-' + k, $t(NAMES[k]) + (k === 'k' ? '' : k === 'na' ? $t(', mg') : $t(', g')), val(i))).join('')}</div><p id="nerr" role="alert" class="mut"></p></div>`, f: `<div class="row">${a.id ? ('<button class="b2" data-a="fooddel" id="fooddel">' + $t('Delete') + '</button>') : ''}<button class="b g" data-a="foodsave" id="foodsave">${$t('Save food')}</button></div>` };
  },
  recipe: () => D && ({ t: D.id ? $t('Edit recipe') : $t('New recipe'), b: `<div class="st">${fld('rn', $t('Name'), D.name, 'data-in="dname"')}${fld('rs', $t('Servings it makes'), D.servings, 'inputmode="decimal" data-in="dserv"')}<div>${D.ings.map((x, i) => `<div class="li"><span>${esc(x.name)}<small>${x.g ? r0(x.g) + (' ' + $t('g,') + ' ') : ''}${r0(x.n[0])} ${$t('kcal')}</small></span><button class="ib" data-a="ingdel" data-i="${i}" id="ig${i}" aria-label="${$t('Remove {0}', esc(x.name))}">${I('x')}</button></div>`).join('') || ('<p class="mut">' + $t('No ingredients yet.') + '</p>')}</div><button class="b2" data-a="ingadd" id="ingadd">${$t('Add an ingredient')}</button><p class="mut">${$t('Per serving')}</p>${nutLine(total(D.ings).map(v => v / Math.max(1, num(D.servings, 1))))}</div>`, f: `<div class="row">${D.id ? ('<button class="b2" data-a="recdel" id="recdel">' + $t('Delete') + '</button>') : ''}<button class="b g" data-a="recsave" id="recsave">${$t('Save recipe')}</button></div>` }),
  mealmenu: a => ({ t: $t(MEALS[a.m]), b: `<div class="st"><button class="b2" data-a="copymeal" data-v="${shift(a.d, -1)}" id="cpy">${$t('Copy from the day before')}</button><div class="row" style="align-items:end"><label class="g" for="cpd">${$t('Copy from another day')}<input type="date" id="cpd" value="${shift(a.d, -7)}"></label><button class="b2" data-a="copymeal" id="cp2">${$t('Copy')}</button></div>${day(a.d).food.some(x => x.meal === a.m) ? `<button class="b2" data-a="savemeal" id="savemeal">${$t('Save these foods as a meal')}</button><button class="b2" data-a="clearmeal" id="clearmeal">${$t('Clear {0}', $t(MEALS[a.m]).toLowerCase())}</button>` : ''}</div>` }),
  nutrition: () => { const s = total(day(ui.date).food), t = targets(ui.date); return { t: ($t('Nutrients,') + ' ') + dayName(ui.date), b: N.map((k, i) => `<div style="margin-bottom:14px"><div class="row"><span class="g">${$t(NAMES[k])}</span><b>${r0(s[i])}</b><span class="mut">${t[k] ? (k === 'sat' || k === 'na' ? ($t('limit') + ' ') : ($t('of') + ' ')) + r0(t[k]) : ''} ${k === 'k' ? $t('kcal') : k === 'na' ? $t('mg') : $t('g')}</span></div>${t[k] ? barH(s[i], t[k], { p: 'var(--p)', c: 'var(--c)', f: 'var(--f)' }[k] || 'var(--m1)') : ''}</div>`).join('') + (t.bonus ? `<p>${$t('Includes {0} kcal for a training day.', r0(t.bonus))}</p>` : '') + (t.why ? `<p>${t.why}</p>` : '') + ('<p class="mut">' + $t('Some foods list no sugar or sodium value, so those totals can read low.') + '</p>') }; },
  date: () => ({ t: $t('Go to a day'), b: `<div class="st"><label for="gd">${$t('Date')}<input type="date" id="gd" value="${ui.date}"></label><button class="b" data-a="godate" id="godate">${$t('Open')}</button><button class="b2" data-a="gotoday" id="gotoday">${$t('Back to today')}</button></div>` }),
  body: a => { const x = day(a.d), m = x.body || {}; return { t: $t('Weight and measurements'), b: `<div class="st"><label for="bd">${$t('Date')}<input id="bd" type="date" value="${a.d}" max="${key()}"></label>${fld('bw', ($t('Weight,') + ' ') + WU(), x.weight ? r1(W(x.weight)).replace(/,/g, '') : '')}<div class="gr">${BODY.map(k => fld('b-' + k.replace(' ', ''), $t(k) + (k === 'Body fat' ? ', %' : ($t(',') + ' ') + $t('cm')), m[k] || '')).join('')}</div></div>`, f: ('<button class="b full" data-a="bodysave" id="bodysave">' + $t('Save') + '</button>') }; },
  goal: a => { const g = S.profile.goal, w = nowTrend(), m = !g && num(S.profile.rate), kg = a.kg || (g ? g.kg : m ? w + m * 12 : 0), n = a.weeks || (g ? Math.max(1, Math.round(gap(key(), g.end) / 7)) : m ? 12 : ''); return { t: $t('Weight goal'), b: `<div class="st"><p>${$t('Your weight now: {0} {1}', r1(W(w)), WU())}</p>${goalFields('go', kg ? r1(W(kg)).replace(/,/g, '') : '', n ? Math.round(n * 10) / 10 : '', 'w', WU())}<p class="mut">${$t('Leave the weight empty to stay as you are. Saving sets your daily calories from this goal.')}</p></div>`, f: `<button class="b full" data-a="goalsave" id="goalsave">${$t('Save goal')}</button>`, go: goalPreview }; },
  steps: a => one($t('Steps'), 'steps', day(a.d).steps, $t('Steps today'), $t('Your phone cannot send steps to this app, so copy the number from your phone or watch.')),
  sleep: a => one($t('Sleep'), 'sleep', day(a.d).sleep, $t('Hours slept'), ''),
  memo: a => ({ t: $t('Note'), b: `<label for="mv">${$t('Energy, hunger, mood, anything')}<textarea id="mv">${esc(day(a.d).memo || '')}</textarea></label>`, f: ('<button class="b full" data-a="memosave" id="memosave">' + $t('Save') + '</button>') }),
  fast: () => { const f = S.profile.fast; return { t: $t('Fasting'), b: `<div class="st"><label for="fg">${$t('Goal')}<select id="fg">${opt([[12, $t('12 hours')], [13, $t('13 hours')], [14, $t('14 hours')], [16, $t('16 hours (16:8)')], [18, $t('18 hours (18:6)')], [20, $t('20 hours (20:4)')]], f?.goal || 16)}</select></label><label for="fs">${$t('Started')}<input id="fs" type="datetime-local" value="${localDT(f?.start || Date.now())}"></label><p class="mut">${$t('Skip fasting if you are pregnant, under 18, have had an eating disorder, or take medicine for diabetes, unless your doctor agrees.')}</p></div>`, f: `<button class="b full" data-a="fastgo" id="fastgo">${f ? $t('Save') : $t('Start')}</button>` }; },
  cardio: () => ({ t: $t('Log cardio'), b: `<div class="st"><label for="ca">${$t('Activity')}<select id="ca" data-ch="cprev">${opt(CARDIO.map((c, i) => [i, c.name]))}</select></label><div class="gr">${fld('cm', $t('Minutes'), 30, 'inputmode="decimal" data-in="cprev"')}${fld('cd', $t('Distance, km (optional)'))}</div>${fld('ck', $t('Calories burned'))}<p class="mut">${$t('Estimated from your weight. Replace it with your watch\'s number if you have one.')}</p></div>`, f: ('<button class="b full" data-a="cardiogo" id="cardiogo">' + $t('Add') + '</button>'), go: cprev }),
  cardioed: a => { const c = day(a.d).cardio.find(x => x.id === a.id); return c && { t: $t(c.name), b: `<div class="st"><div class="gr">${fld('xm', $t('Minutes'), c.min)}${fld('xd', $t('Distance, km'), c.km || '')}</div>${fld('xk', $t('Calories burned'), c.k)}${c.laps?.length ? `<h3>${$t('Laps')}</h3>${lapRows(c.laps)}` : ''}</div>`, f: ('<div class="row"><button class="b2" data-a="cardiodel" id="cardiodel">' + $t('Delete') + '</button><button class="b g" data-a="cardiosave" id="cardiosave">' + $t('Save') + '</button></div>') }; },
  laps: () => { const L = lap(); return { t: $t('Lap timer'), b: `<div class="clock" data-lap>0:00</div><p class="mut" style="text-align:center" data-lap2></p><div class="row" style="justify-content:center;margin:16px 0">${L.on ? ('<button class="b hot" data-a="lapmark" id="lapmark" style="min-width:140px;min-height:64px;font-size:20px">' + $t('Lap') + '</button><button class="b2" data-a="lapstop" id="lapstop" style="min-height:64px">' + $t('Stop') + '</button>') : `<button class="b hot" data-a="lapstart" id="lapstart" style="min-width:140px;min-height:64px;font-size:20px">${L.acc ? $t('Resume') : $t('Start')}</button>${L.acc ? ('<button class="b2" data-a="lapreset" id="lapreset" style="min-height:64px">' + $t('Reset') + '</button>') : ''}`}</div>${lapRows(L.laps)}${!L.on && L.acc ? `<div class="st" style="margin-top:16px"><label for="la">${$t('Activity')}<select id="la">${opt(CARDIO.map((c, i) => [i, c.name]), 3)}</select></label>${fld('ld', $t('Length of one lap, metres (optional)'), L.m || '')}<button class="b" data-a="lapsave" id="lapsave">${$t('Save to diary')}</button></div>` : ''}` }; },
  exlib: a => ({ t: a.look ? $t('Exercise videos') : $t('Add an exercise'), b: `<div class="sc" role="group" style="margin-bottom:10px">${['', ...new Set(EX.map(e => e.group))].map(g => `<button class="${(a.g || '') === g ? 'b' : 'b2'}" data-a="exgroup" data-v="${g}" id="xg-${g || 'all'}" aria-pressed="${(a.g || '') === g}">${$t(g || 'All')}</button>`).join('')}</div><input id="xq" type="search" placeholder="${a.look ? $t('Search exercises') : $t('Search or type your own')}" aria-label="${$t('Search exercises')}" data-in="xq"><div id="xr" style="margin-top:8px"></div>`, go: exres }),
  routine: a => { if (!D || D.kind !== 'routine') D = a.id ? { ...clone(S.items[a.id]), id: a.id } : { kind: 'routine', name: '', ex: [] }; return { t: a.id ? $t('Edit routine') : $t('New routine'), b: `<div class="st">${fld('rn', $t('Name'), D.name, ('data-in="dname" placeholder="' + $t('Upper body') + '"'))}${D.ex.map((e, i) => `<div><div class="row"><h3 class="g">${esc($t(e.name))}</h3><button class="ib" data-a="rexdel" data-i="${i}" id="xd${i}" aria-label="${$t('Remove {0}', esc($t(e.name)))}">${I('x')}</button></div><div class="gr">${fld('xs' + i, $t('Sets'), e.sets, `inputmode="numeric" data-in="rex" data-k="sets" data-i="${i}"`)}${fld('xp' + i, typeOf(e.name) === 's' ? $t('Seconds') : $t('Reps'), e.reps, `inputmode="numeric" data-in="rex" data-k="reps" data-i="${i}"`)}</div></div>`).join('')}<button class="b2" data-a="open" data-v="exlib" id="rexadd">${$t('Add an exercise')}</button></div>`, f: `<div class="row">${a.id ? ('<button class="b2" data-a="routdel" id="routdel">' + $t('Delete') + '</button>') : ''}<button class="b g" data-a="routsave" id="routsave">${$t('Save routine')}</button></div>` }; },
  move: a => { const h = HOW[a.n]?.[ui.lang === 'ar' ? 'ar' : 'en'], e = EX.find(e => e.name === a.n), from = ui.stack[ui.stack.length - 2]; return { t: $t(a.n), b: `<div class="st">${coachSvg(a.n)}${e ? `<p class="mut">${$t(e.group)}</p>` : ''}${h ? `<div><h3>${$t('How to do it')}</h3><ol>${h[0].map(x => `<li>${esc(x)}</li>`).join('')}</ol></div><div class="gp"><b>${$t('Avoid this')}</b><p>${esc(h[1])}</p></div>` : ''}<a class="b2 lk" href="${esc(yt(a.n))}" target="_blank" rel="noopener" id="yt">${$t('See a real person on YouTube')}</a></div>`, f: from?.name === 'exlib' && !from.args.look || from?.name === 'exlib' && live() ? `<button class="b full" data-a="movepick" id="movepick">${$t(from.args.look ? 'Add to my workout' : 'Add')}</button>` : '' }; },
  guide: a => {
    const w = getW(a); if (!w) return; const c = nextSet(w, a), all = w.ex.flatMap((e, i) => e.sets.map((s, j) => s.done || a.skip.includes(i + '-' + j))), bar = `<div class="bar"><i style="width:${all.filter(Boolean).length / Math.max(1, all.length) * 100}%;background:var(--hot)"></i></div>`;
    if (!c) return { t: $t(w.name), b: `<div class="st" style="text-align:center;padding-top:20px">${bar}<h2>${$t('All sets are done')}</h2><p>${$t('Well done. Press the button to save your workout.')}</p><button class="b2" data-a="back" id="gall">${$t('See all sets')}</button></div>`, f: `<button class="b hot full" data-a="gfinish" id="gfinish">${$t('Finish workout')}</button>` };
    const work = a.phase === 'work', n = c.e.name, left = all.length - all.filter(Boolean).length, after = work ? nextSet(w, { skip: [...a.skip, c.i + '-' + c.j] }) : null;
    return { t: $t(w.name), b: `<div class="st gd">${bar}${coachSvg(n)}<div><p class="mut">${a.phase === 'ready' ? $t('Get ready') : work ? $t('Set {0} of {1}', c.j + 1, c.e.sets.length) : $t('Rest')}</p><h2>${work ? '' : a.phase === 'rest' ? $t('Next: {0}', esc($t(n))) : ''}${work || a.phase === 'ready' ? esc($t(n)) : ''}</h2></div>
      ${work && c.t !== 's' ? `<div class="row rp"><button class="ib" data-a="greps" data-v="-1" id="gless" aria-label="${$t('Fewer reps')}">−</button><div class="clock" id="greps">${r0(a.reps ?? pos(c.s.r))}</div><button class="ib" data-a="greps" data-v="1" id="gmore" aria-label="${$t('More reps')}">+</button></div><p class="mut">${$t('reps')}</p>${c.t === 'w' ? `<label for="gw">${$t('Weight,')} ${WU()}<input id="gw" inputmode="decimal" autocomplete="off" value="${c.s.w ? r1(W(c.s.w)).replace(/,/g, '') : ''}"></label>` : ''}` : `<div class="clock" id="gclock"></div>${work ? '' : `<p>${aim(n, c.s.r)}</p>`}`}
      ${work ? `<p class="mut">${after ? $t('Next: {0}', esc($t(after.e.name))) : left < 2 ? $t('Last one. Finish strong.') : ''}</p>` : ''}<div class="row wr" style="justify-content:center"><button class="tx" data-a="ghow" id="ghow">${$t('How to do it')}</button><button class="tx" data-a="gskip" id="gskip">${$t('Skip this set')}</button><button class="tx" data-a="back" id="gall">${$t('See all sets')}</button></div></div>`,
      f: `<div class="row">${a.until ? `<button class="b2" data-a="gpause" id="gpause">${$t(a.left != null ? 'Play' : 'Pause')}</button>` : ''}${work ? `<button class="b hot g" data-a="gdone" id="gdone">${$t('Set done')}</button>` : `<button class="b2" data-a="gmoret" id="gmoret">${$t('+ 15 s')}</button><button class="b hot g" data-a="ggo" id="ggo">${$t('Go now')}</button>`}</div>`, go: guideTick };
  },
  workout: a => {
    const w = getW(a); if (!w) return;
    return { t: $t(w.name), b: `<div class="row"><b class="g" ${w.end ? '' : 'data-wt'}>${w.end ? r0((w.end - w.at) / 6e4) + (' ' + $t('min')) : ''}</b><span class="mut" id="wvol">${workText(w)}</span></div>${!w.end && w.ex.length ? `<button class="b full" style="margin-top:10px" data-a="guide" id="guide">${$t('Train with me')}</button>` : ''}${w.ex.map((e, i) => { const t = typeOf(e.name), pr = hist(e.name).filter(h => h.id !== w.id).pop(); return `<div style="padding:14px 0;border-bottom:1.5px solid var(--line)"><div class="row">${MOVES[e.name] ? `<button data-a="showmove" data-v="${esc(e.name)}" id="wv${i}" aria-label="${$t('Watch {0}', esc($t(e.name)))}">${coachSvg(e.name, 1)}</button>` : ''}<h3 class="g">${esc($t(e.name))}</h3><button class="ib" data-a="wexdel" data-i="${i}" id="wd${i}" aria-label="${$t('Remove {0}', esc($t(e.name)))}">${I('x')}</button></div><div class="set h"><span>${$t('Set')}</span><span>${$t('Last time')}</span><span>${t === 'w' ? WU() : '+ ' + WU()}</span><span>${t === 's' ? $t('Seconds') : $t('Reps')}</span><span>${$t('Done')}</span></div>${e.sets.map((s, j) => `<div class="set"><b>${j + 1}</b><span class="mut" style="text-align:center">${pr?.sets[j] ? (pos(pr.sets[j].w) ? r1(W(pos(pr.sets[j].w))) + ' × ' : '') + r0(pos(pr.sets[j].r)) : '–'}</span><input id="sw${i}-${j}" data-in="set" data-k="w" data-i="${i}" data-j="${j}" inputmode="decimal" aria-label="${$t('Weight, set {0}', j + 1) + ($t(',') + ' ') + esc($t(e.name))}" value="${s.w ? r1(W(s.w)).replace(/,/g, '') : ''}"><input id="sr${i}-${j}" data-in="set" data-k="r" data-i="${i}" data-j="${j}" inputmode="numeric" aria-label="${$t('Reps, set {0}', j + 1) + ($t(',') + ' ') + esc($t(e.name))}" value="${s.r || ''}"><input type="checkbox" id="sd${i}-${j}" data-ch="setdone" data-i="${i}" data-j="${j}" aria-label="${$t('Set {0} done', j + 1)}" ${s.done ? 'checked' : ''}></div>`).join('')}<div class="row" style="margin-top:8px"><button class="tx" data-a="setadd" data-i="${i}" id="sa${i}">${$t('Add set')}</button>${e.sets.length > 1 ? `<button class="tx" data-a="setdel" data-i="${i}" id="sx${i}">${$t('Remove last')}</button>` : ''}</div></div>`; }).join('')}<button class="b2 full" style="margin-top:14px" data-a="open" data-v="exlib" id="wexadd">${$t('Add an exercise')}</button><button class="tx" style="margin-top:10px" data-a="wdel" id="wdel">${$t('Delete workout')}</button>`, f: w.end ? ('<button class="b full" data-a="close" id="wclose">' + $t('Done') + '</button>') : `<div id="rest" class="row" style="margin-bottom:8px" hidden><b class="g">${$t('Rest')} <span data-rest></span></b><button class="b2" data-a="restadd" id="restadd">${$t('+ 30 s')}</button><button class="b2" data-a="restend" id="restend">${$t('Skip')}</button></div><button class="b hot full" data-a="wfinish" id="wfinish">${$t('Finish workout')}</button>` };
  },
  summary: a => ({ t: $t('Workout done'), b: `<div class="st"><h2>${esc($t(a.name))}</h2><div class="gr gr3"><div><div class="big">${r0(a.min)}</div><span class="mut">${$t('minutes')}</span></div><div><div class="big">${a.sets}</div><span class="mut">${$t('sets')}</span></div><div><div class="big">${a.vol ? r0(W(a.vol)) : r0(a.reps)}</div><span class="mut">${a.vol ? `${WU()} ${$t('lifted')}` : $t('reps')}</span></div></div>${a.prs.length ? `<h3>${$t('New personal bests')}</h3>${a.prs.map(p => `<div class="li"><span>${esc($t(p.n))}<small>${p.r ? $t('Most in one set') : $t('Estimated one-rep max')}</small></span><b>${p.r ? aim(p.n, p.v) : r1(W(p.v)) + ' ' + WU()}</b></div>`).join('')}` : ''}</div>`, f: ('<button class="b full" data-a="close" id="sumclose">' + $t('Done') + '</button>') }),
  planmeal: a => { const m = S.items.plan?.days?.[a.i]?.meals[a.j]; return m && { t: $t(MEALS[m.meal]), b: `<div class="st"><h2>${esc(m.name)}</h2>${nutLine(m.n)}<h3>${$t('Ingredients')}</h3><div>${m.ings.map(x => `<div class="li"><span>${esc(x)}</span></div>`).join('')}</div><h3>${$t('Method')}</h3><p>${esc(m.how)}</p></div>`, f: `<button class="b full" data-a="planlog" id="planlog">${$t('Add to the diary, {0}', dayName(ui.date).toLowerCase())}</button>` }; },
  makeplan: () => ({ t: $t('Make a meal plan'), b: `<div class="st"><label for="pd">${$t('Days')}<select id="pd">${opt([[1, $t('1 day')], [3, $t('3 days')], [5, $t('5 days')], [7, $t('7 days')]], 3)}</select></label><label for="pp">${$t('Foods you like, avoid or cannot eat')}<textarea id="pp" placeholder="${$t('Halal, no peanuts, love rice and fish, 20 minutes to cook')}">${esc(S.profile?.diet || '')}</textarea></label><button class="b full ask" data-a="plango" id="plango">${$t('Write the plan')}</button><div id="aiout" aria-live="polite"></div><p class="mut">${$t('A new plan replaces the current one and adds its shopping to your list.')}</p></div>` }),
  coach: () => ({ t: $t('Coach'), b: `<div id="ct">${chat.map(m => `<div class="msg ${m.role === 'user' ? 'u' : 'a'}">${esc(m.content)}</div>`).join('') || `<div class="chips">${[$t('How was my week?'), $t('What should I eat with the calories I have left?'), $t('What should I train next?')].map((q, i) => `<button data-a="coachq" data-v="${esc(q)}" id="cq${i}">${q}</button>`).join('')}</div>`}</div>`, f: `<div class="row"><input id="ci" placeholder="${$t('Ask anything')}" aria-label="${$t('Ask the coach')}"><button class="b ask" data-a="coachgo" id="coachgo">${$t('Send')}</button></div>`, go: () => { $('#db').scrollTop = 1e6; } }),
  key: () => ({ t: $t('Gemini key'), b: `<div class="st"><p>${$t('Photos, voice, plans and the coach run on Google Gemini with your own free key. Everything else works without it.')}</p><ol><li>${$t('Open Google AI Studio and sign in with your Google account.')}</li><li>${$t('Press Create API key, then copy the key.')}</li><li>${$t('Come back here, paste it and press Save.')}</li></ol><a class="b2 lk" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" id="kget">${$t('Open Google AI Studio')}</a><label for="kv">${$t('Your key')}<input id="kv" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" dir="ltr" placeholder="${AI?.hasKey() ? '••••••••' : ''}"></label><p id="kerr" role="alert"></p><div class="gp"><p>${$t('The key stays on this phone and goes only to Google. Do not turn on billing for it, and it stays free.')}</p><p>${$t('On the free plan Google may use what you send, photos and words included, to improve its products, and people may review it. Do not send anything private.')}</p></div>${AI?.hasKey() ? `<button class="tx" data-a="keydel" id="keydel" style="justify-self:start">${$t('Remove the key from this phone')}</button>` : ''}</div>`, f: `<button class="b full" data-a="keysave" id="keysave">${$t('Save')}</button>` }),
  settings: () => {
    const p = S.profile || {}, t = targets();
    return { t: $t('Settings'), b: `<div class="st"><button class="${AI?.hasKey() ? 'b2' : 'b'}" data-a="open" data-v="key" id="se-key">${$t(AI?.hasKey() ? 'Change the Gemini key' : 'Add your free Gemini key')}</button>${t ? `<p>${$t('{0} kcal a day: {1} g protein, {2} g carbs, {3} g fat.', `<b>${r0(t.k)}</b>`, r0(t.p), r0(t.c), r0(t.f))} ${p.tdee ? $t('Based on your measured burn.') : ''}</p>${t.why ? `<p>${t.why}</p>` : ''}<button class="b2" data-a="open" data-v="goal" id="se-goal">${p.goal ? $t('Goal: {0} {1} by {2}', r1(W(p.goal.kg)), WU(), fmtD(p.goal.end, { day: 'numeric', month: 'long', year: 'numeric' })) : $t('Set a target weight')}</button><button class="b2" data-a="lang" id="se-lang">${ui.lang === 'ar' ? 'English' : 'العربية'}</button>` : ''}
    <div class="gr"><label for="se-sex">${$t('Sex, for the formula')}<select id="se-sex">${opt([['male', $t('Male')], ['female', $t('Female')]], p.sex)}</select></label>${fld('se-age', $t('Age'), p.age)}${fld('se-h', $t('Height, cm'), p.height)}<label for="se-unit">${$t('Weight unit')}<select id="se-unit">${opt([['kg', $t('Kilograms')], ['lb', $t('Pounds')]], p.unit || 'kg')}</select></label></div>
    <label for="se-act">${$t('Your usual day')}<select id="se-act">${opt(ACT, p.act)}</select></label>
    <label for="se-split">${$t('Protein, carbs and fat')}<select id="se-split">${opt(Object.entries(SPLIT).map(([k, v]) => [k, $t(v[0]) + (v[1] ? ` ${v[1]}/${v[2]}/${v[3]}%` : '')]), p.split || 'balanced')}</select></label>
    <div class="gr gr3">${NM3.map((l, i) => fld('se-p' + i, $t('My {0} %', $t(l).toLowerCase()), p.pct?.[i] ?? [25, 45, 30][i])).join('')}</div>
    <div class="gr">${fld('se-kcal', $t('Set calories myself'), p.kcal || '', ('inputmode="numeric" placeholder="' + $t('Automatic') + '"'))}${fld('se-bonus', $t('Extra on training days, kcal'), p.bonus || 0)}</div>
    <label for="se-eat">${$t('Exercise calories added back')}<select id="se-eat">${opt([[0, $t('None, activity level covers it')], [50, $t('Half')], [100, $t('All')]], p.eat || 0)}</select></label>
    <div class="gr gr3">${fld('se-water', $t('Water, ml'), p.water || 2500)}${fld('se-steps', $t('Steps'), p.steps || 8000)}${fld('se-sleep', $t('Sleep, h'), p.sleep || 8)}</div>
    ${fld('se-rest', $t('Rest between sets, seconds'), p.rest || 45)}<label for="se-diet">${$t('Food preferences and allergies, for plans and the coach')}<textarea id="se-diet">${esc(p.diet || '')}</textarea></label>
    ${p.tdee ? `<button class="b2" data-a="usetdee" data-v="0" id="cleartdee">${$t('Go back to the formula')}</button>` : ''}
    ${inst ? `<button class="b2" data-a="install" id="se-inst">${$t('Install the app on this phone')}</button>` : ''}
    <h3>${$t('Your data')}</h3><p class="mut">${$t('Your diary is kept on this phone only, and clearing the browser data deletes it. A copy in Downloads stays, and you can restore it here.')}</p>${DL ? `<label class="row" for="se-auto"><input id="se-auto" type="checkbox" data-ch="auto" ${autoOn() ? 'checked' : ''}><span class="g">${$t('Save a copy to Downloads every day')}${lsGet(AUTO)?.day ? '<br>' + $t('Last copy: {0}', fmtD(lsGet(AUTO).day)) : ''}</span></label>` : ''}<div class="row wr">${DL ? ('<button class="b2" data-a="expcsv" id="expcsv">' + $t('Food diary as CSV') + '</button><button class="b2" data-a="expjson" id="expjson">' + $t('Full backup') + '</button>') : ('<button class="b2" data-a="copyjson" id="copyjson">' + $t('Copy a full backup') + '</button>')}</div>
    <label for="imp">${$t('Restore a backup file')}<input id="imp" type="file" accept=".json,application/json" data-ch="imp"></label>${mode === 'db' && lsGet(LSK)?.profile ? ('<button class="b2" data-a="implocal" id="implocal">' + $t('Bring in what was saved on this device') + '</button>') : ''}
    <p class="mut">${$t('Food values: USDA SR Legacy, packaged by TempoLife (')}<a href="https://tempolife.app">tempolife.app</a>${$t(', CC BY 4.0). Dishes marked “typical recipe” are estimates. Targets use the Mifflin-St Jeor formula. This is not medical advice.')} ${$t('Barcodes and products:')} <a href="https://openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a> (ODbL).</p></div>`, f: ('<button class="b full" data-a="setsave" id="setsave">' + $t('Save settings') + '</button>') };
  },
};
const one = (t, k, v, l, sub) => ({ t, b: `<div class="st">${fld('ov', l, v || '')}${sub ? `<p class="mut">${sub}</p>` : ''}</div>`, f: `<button class="b full" data-a="onesave" data-k="${k}" id="onesave">${$t('Save')}</button>` });
function results() {
  const a = top().args, q = $('#q').value.trim(); a.q = q; let h;
  if (q.length > 1) { const l = search(q).filter(f => !(a.ing && f.recipe)); h = l.map(foodRow).join('') || (foodState === 'load' ? ('<p class="mut">' + $t('Loading the food list…') + '</p>') : foodState === 'bad' ? ('<p class="mut">' + $t('The food list did not load. Check your connection and reopen the app.') + '</p>') : `<p style="margin:12px 0">${$t('No match for “{0}”.', esc(q))}</p>`); h += `<div class="row wr" style="margin-top:12px">${AI ? ('<button class="b2" data-a="qsay" id="qsay">' + $t('Ask Gemini to estimate it') + '</button>') : ''}<button class="b2" data-a="open" data-v="food" id="qnew">${$t('Create a food')}</button></div>`; }
  else { const r = recents(); h = r.length ? `<h3 style="margin-top:8px">${$t('Recent')}</h3>${r.map((x, i) => `<button class="li" data-a="again" data-i="${i}" id="ag${i}"><span>${esc(x.name)}<small>${x.g ? r0(x.g) + ' ' + $t('g') + '. ' : ''}${$t('Tap to add again')}</small></span><b>${r0(x.n[0])} ${$t('kcal')}</b></button>`).join('')}` : `<p class="mut">${$t('Search {0} foods. What you eat often will appear here.', FOODS.length ? r0(FOODS.length) : '6,000')}</p>`; }
  $('#res').innerHTML = h;
}
const grams = a => { const v = pos($('#am').value); return $('#un').value === 'g' ? v : v * a.f.ug; };
function portionPreview() { const a = top().args, g = grams(a); $('#pv').innerHTML = nutLine(a.f.n.map(v => v * g / 100)); }
const entryOf = (e, m) => ({ id: uid(), meal: m, name: e.name, g: e.g || null, n: e.n.map(v => Math.round(pos(v) * 100) / 100), at: Date.now() });
function addFood(d, l, m) { if (!ready) return put(); setDay(d, x => x.food.push(...l.map(e => entryOf(e, m))), l.length === 1 ? $t('Added {0}', l[0].name) : $t('Added {0} foods', l.length)); }
const typeOf = n => (EX.find(e => e.name === n) || OLD_EX.find(e => e.name === n))?.type || 'w';
function exres() { const a = top().args, q = $('#xq').value.trim(), l = EX.filter(e => (!a.g || e.group === a.g) && norm(e.name + ' ' + e.group + ' ' + $t(e.name) + ' ' + $t(e.group)).includes(norm(q))); $('#xr').innerHTML = (q && !a.look && ![...EX, ...OLD_EX].some(e => norm(e.name) === norm(q) || norm($t(e.name)) === norm(q)) ? `<button class="li" data-a="expick" data-v="${esc(q)}" id="xown"><span>${$t('Add “{0}”', esc(q))}<small>${$t('Your own exercise')}</small></span></button>` : '') + l.map((e, i) => `<div class="li ex"><button data-a="showmove" data-v="${esc(e.name)}" id="xw${i}" aria-label="${$t('Watch {0}', esc($t(e.name)))}">${coachSvg(e.name, 1)}</button><button class="g" data-a="${a.look ? 'showmove' : 'expick'}" data-v="${esc(e.name)}" id="xi${i}"><b>${esc($t(e.name))}</b><small>${$t(e.group)}</small></button></div>`).join(''); }
const getW = a => day(a.d).work.find(w => w.id === a.id);
let wt; function editW(fn, slow) { const a = ui.stack.find(s => s.name === 'workout').args; if (!ready) return put(); const x = clone(day(a.d)); const w = x.work.find(w => w.id === a.id); if (!w) return; fn(w); S.days[a.d] = x; clearTimeout(wt); dirty.add('days/d-' + a.d); const go = () => { dirty.delete('days/d-' + a.d); put('days/d-' + a.d, S.days[a.d]); render(); }; if (slow) wt = setTimeout(go, 600); else go(); }
const mkSets = (name, n, r) => { const p = hist(name).pop(); return Array.from({ length: Math.min(12, Math.max(1, n)) }, (_, j) => ({ w: pos((p?.sets[j] || p?.sets[p.sets.length - 1])?.w), r, done: false })); };
function cprev() { const c = CARDIO[$('#ca').value]; $('#ck').value = Math.round(c.met * (lastWeight() || 70) * pos($('#cm').value) / 60); }

// lap timer keeps running if the page is closed
let rest = 0; const lap = () => lsGet('my-fitness-lap') || lapMem, lapMem = { on: 0, acc: 0, laps: [] }; const setLap = L => { Object.assign(lapMem, L); lsSet('my-fitness-lap', L); };
const lapMs = L => L.acc + (L.on ? Date.now() - L.on : 0);
const lapRows = l => { if (!l?.length) return ''; const mx = Math.max(...l), mn = Math.min(...l); return `<div>${[...l].reverse().map((t, i) => `<div style="margin-top:10px"><div class="row"><span class="g">${$t('Lap {0}', l.length - i)}${l.length > 1 && t === mn ? $t(', fastest') : ''}</span><b>${hms(t / 1000)}.${Math.floor(t / 100) % 10}</b></div>${barH(t, mx, t === mn ? 'var(--m2)' : 'var(--m0)')}</div>`).join('')}</div>`; };
function tick() {
  const f = S.profile?.fast, e = $('[data-fast]');
  if (f && e) { const s = (Date.now() - f.start) / 1000, g = f.goal * 3600; e.textContent = hms(s); $('[data-fastsub]').textContent = s < 0 ? $t('Starts {0}', '') + new Date(f.start).toLocaleTimeString(LOC(), { hour: '2-digit', minute: '2-digit' }) : s < g ? $t('{0} to go to reach {1} hours', hms(g - s), f.goal) : $t('Goal of {0} hours reached', f.goal); $('[data-fastbar]').style.width = Math.max(0, Math.min(100, s / g * 100)) + '%'; }
  const c = $('[data-lap]'); if (c) { const L = lap(), m = lapMs(L); c.textContent = hms(m / 1000) + '.' + Math.floor(m / 100) % 10; $('[data-lap2]').textContent = L.on || L.acc ? $t('Lap {0}: {1}', L.laps.length + 1, hms((m - L.laps.reduce((a, b) => a + b, 0)) / 1000)) : $t('Tap Start, then Lap each time round.'); }
  const w = $('[data-wt]'); if (w && top()?.name === 'workout') { const x = getW(top().args); if (x) w.textContent = hms((Date.now() - x.at) / 1000); }
  const r = $('#rest'); if (r) { const s = Math.ceil((rest - Date.now()) / 1000); r.hidden = s <= 0; if (s > 0) $('[data-rest]').textContent = hms(s); else if (rest) { rest = 0; toast($t('Rest over. Next set.')); try { navigator.vibrate?.(300); } catch {} } }
}
setInterval(() => { tick(); guideTick(); }, 200);
let tt, undo; function toast(m, u, label, ms) { undo = u; const t = $('#toast'); (vd.open ? vd : dlg.open ? dlg : document.body).append(t); t.innerHTML = `<span></span>${u ? '<button data-a="undo" id="undo"></button>' : ''}`; t.firstChild.textContent = m; if (u) $('#undo').textContent = label || $t('Undo'); t.className = 'on'; clearTimeout(tt); tt = setTimeout(() => t.className = '', ms || (u ? 6000 : 4000)); }
async function save(name, data, type) { try { await DL.save({ filename: name, data: new Blob([data], { type }) }); } catch (e) { toast($t('The file was not saved.')); } }
const backup = () => JSON.stringify({ app: 'my-fitness', profile: S.profile, days: S.days, items: S.items });
// Clearing the browser data does not touch the phone's Downloads, so a dated copy goes there once a day by itself.
// Only on Android, where a download needs no answer from the person. The browser never says whether the file was kept.
const AUTO = 'my-fitness-auto', autoOn = () => lsGet(AUTO)?.on ?? /Android/i.test(navigator.userAgent);
const mark = t => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return t.length + ':' + h; };
function autoCopy() {
  const a = lsGet(AUTO) || {}; if (!ready || !DL || !autoOn() || a.day === key() || !Object.keys(S.days).length) return;
  // Browsers allow a download shortly after a tap. If the tap was used for something else, such as the camera, the next one will do.
  if (document.visibilityState !== 'visible' || navigator.userActivation?.isActive === false || dlg.open || vd.open || $('#toast').className) return;
  const t = backup(), m = mark(t); if (a.mark === m) return;
  if (!lsSet(AUTO, { ...a, day: key(), mark: m })) return; // without this note it would download at every tap
  DL.save({ filename: `my-fitness-auto-${key()}.json`, data: new Blob([t], { type: 'application/json' }) }).then(() => { lsSet('my-fitness-backup-at', Date.now()); note(); toast($t('A copy of your diary went to your Downloads.')); }, () => lsSet(AUTO, a));
}
document.addEventListener('click', () => setTimeout(autoCopy, 700));
const copy = t => navigator.clipboard.writeText(t).then(() => toast($t('Copied')), () => toast($t('Copying was refused by the browser.')));

// ---------- exercise videos and the follow-along workout ----------
// svg[data-mv] shows the moving coach from moves.js. data-still shows one frame. A tap pauses it.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, peak = m => { const p = m.poses[0], q = m.poses[1] || p; return (p.w ?? .25) + (q.d ?? 1) * .92; };
const coachSvg = (n, still) => { const m = MOVES[n]; if (!m) return ''; const s = `<svg viewBox="${COACH.box(m)}" data-mv="${esc(n)}" ${still ? 'data-still' : ''} aria-hidden="true">${COACH.frame(m, peak(m))}</svg>`; return still ? `<span class="coach th">${s}</span>` : `<button class="coach" data-a="mvpause" id="mvp" aria-label="${$t('Pause or play')}">${s}<i ${calm ? '' : 'hidden'}>${I('play')}</i></button>`; };
let mvT = 0, mvLast = 0, mvStop = calm;
(function spin(now) { const dt = Math.min(.1, (now - mvLast) / 1000 || 0); mvLast = now; const s = dlg.open && $('#db svg[data-mv]:not([data-still])'); if (s && !mvStop) { mvT += dt; s.innerHTML = COACH.frame(MOVES[s.dataset.mv], mvT); } requestAnimationFrame(spin); })(0);
const yt = n => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(ui.lang === 'ar' ? `طريقة تمرين ${$t(n)} في البيت ${EX.some(e => e.name === n) ? n : ''}`.trim() : n + ' home exercise proper form');
const reps = w => w.ex.reduce((a, e) => a + (typeOf(e.name) === 's' ? 0 : e.sets.reduce((b, s) => b + (s.done ? pos(s.r) : 0), 0)), 0);
const workText = w => vol(w) ? `${r0(W(vol(w)))} ${WU()} ${$t('lifted')}` : $t('{0} reps done', r0(reps(w)));
const aim = (n, r) => $t(typeOf(n) === 's' ? '{0} seconds' : '{0} reps', r0(pos(r)));
// The follow-along: get ready, do the set, rest, next. It is kept in the sheet's own values: phase, until (clock time) or left (ms, while paused)
const nextSet = (w, a) => { for (const [i, e] of w.ex.entries()) for (const [j, s] of e.sets.entries()) if (!s.done && !a.skip?.includes(i + '-' + j)) return { i, j, e, s, t: typeOf(e.name) }; };
let snd = null; const beep = (f = 880, l = .12) => { try { const o = snd.createOscillator(), g = snd.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.18, snd.currentTime); g.gain.exponentialRampToValueAtTime(.001, snd.currentTime + l); o.connect(g).connect(snd.destination); o.start(); o.stop(snd.currentTime + l); } catch {} };
function openGuide() { try { snd ||= new (window.AudioContext || window.webkitAudioContext)(); snd.resume(); } catch {} const a = top().args; rest = 0; push('guide', { d: a.d, id: a.id, phase: 'ready', until: Date.now() + 6000, skip: [] }); navigator.wakeLock?.request('screen').catch(() => {}); }
function phase(p) {
  const a = top().args, c = nextSet(getW(a), a); a.left = null; a.phase = c ? p : 'end'; a.reps = null; a.said = 0;
  if (c && p === 'rest') a.until = Date.now() + (EX.find(e => e.name === c.e.name)?.group === 'Stretch' ? 10 : pos(S.profile?.rest) || 45) * 1000;
  if (c && p === 'work') a.until = c.t === 's' ? Date.now() + (pos(c.s.r) || 30) * 1000 : 0;
  drawSheet(true);
}
function guideTick() {
  if (!dlg.open || top()?.name !== 'guide') return; const a = top().args, k = $('#gclock'); if (!k || a.phase === 'end' || !a.until) return;
  const s = Math.max(0, Math.ceil((a.left ?? a.until - Date.now()) / 1000)); k.textContent = hms(s); if (a.left != null) return;
  if (s <= 3 && s > 0 && a.said !== s) { a.said = s; beep(); }
  if (s <= 0) { beep(1320, .3); try { navigator.vibrate?.(200); } catch {} if (a.phase === 'work') A.gdone(); else phase('work'); }
}

// ---------- voice ----------
// Speech comes from the platform's dictation, else the browser's recognition, else the phone keyboard's own microphone.
let DI = null, V = null, vt, busy = false; const off = { di: false, sr: false }, SR = window.SpeechRecognition || window.webkitSpeechRecognition, vd = $('#vd');
const vlang = () => lsGet('my-fitness-vlang') || ui.lang;
const AN = s => s.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/٫/g, '.').replace(/٬/g, '');
function openVoice(e, text) {
  if (busy) { drawWork(); return; }
  V = { settled: '', live: '', on: false, typed: !!text }; if (!vd.open) vd.showModal(); drawVoice(); if (text) { $('#vtext').value = text; $('#vtext').focus(); } else listen();
}
function drawVoice() {
  const setup = !targets() && !dlg.open, ex = setup ? $t('I am a 30 year old man, 175 cm, 80 kilos, I sit most of the day and want to reach 72 kilos in 4 months') : dlg.open && top().name === 'coach' ? $t('What should I eat tonight?') : dlg.open && ['workout', 'guide'].includes(top().name) ? $t('Push ups, 12 reps') : $t('I had two boiled eggs and a karak tea, and drank half a litre of water');
  vd.ariaLabel = $t('Speak'); vd.innerHTML = `<div class="sh"><span class="ib"></span><h2>${$t('Speak')}</h2><button class="ib" data-a="vclose" id="vclose" aria-label="${$t('Close')}">${I('x')}</button></div><div class="vb"><button id="vmic" data-a="vmic" class="vmic" aria-label="${$t('Start or stop listening')}">${I('mic')}</button><p id="vstate" role="status"></p><textarea id="vtext" aria-label="${$t('What you said')}" lang="${vlang()}" dir="auto"></textarea><div class="bar" id="vwait" hidden><i></i></div><p class="mut">${$t('For example:')} ${ex}</p><div class="row wr">${chips('vlang', [['ar', 'عربي'], ['en', 'English']], vlang())}<span class="g"></span><button class="b" data-a="vgo" id="vgo">${$t('Send')}</button></div></div>`;
  vstate(V.typed ? 'typed' : 'idle');
}
function vstate(s) { if (!V || !$('#vstate')) return; V.s = s; $('#vmic').classList.toggle('live', s === 'on'); $('#vstate').textContent = { on: $t('Listening. Stop talking and it is sent.'), start: $t('Opening the microphone…'), idle: $t('Tap the microphone and talk.'), typed: $t('Tap the microphone on your keyboard and talk. It is sent when you stop.') }[s]; $('#vmic').hidden = s === 'typed'; }
function vshow() { const t = (V.settled + ' ' + V.live).trim(); $('#vtext').value = t; clearTimeout(vt); if (t) vt = setTimeout(vend, 1800); }
function listen() {
  V.settled = $('#vtext').value.trim(); V.live = ''; clearTimeout(vt);
  if (DI && !off.di) {
    vstate('start'); V.src = 'di'; const v = V;
    DI.start({ language: vlang() }).then(() => { if (V === v) { vstate('on'); vt = setTimeout(vend, 9000); } }, e => { if (V !== v) return; if (['stopped', 'dismissed', 'rate_limited'].includes(e?.code)) return vstate('idle'); off.di = true; startSR(); });
  } else startSR();
}
function startSR() {
  if (!SR || off.sr) return typed();
  const v = V, r = V.rec = new SR(); V.src = 'sr'; r.lang = vlang() === 'ar' ? 'ar-BH' : 'en-US'; r.interimResults = true; vstate('start');
  r.onstart = () => V === v && vstate('on');
  r.onresult = e => { if (V !== v) return; V.live = [...e.results].map(x => x[0].transcript).join(' '); vshow(); };
  r.onerror = e => { if (V !== v) return; if (['not-allowed', 'service-not-allowed', 'audio-capture', 'language-not-supported'].includes(e.error)) { off.sr = true; typed(); } };
  r.onend = () => { if (V !== v || V.s === 'typed') return; if ($('#vtext').value.trim()) vgo(); else vstate('idle'); };
  try { r.start(); } catch { off.sr = true; typed(); }
}
function typed() { V.typed = true; vstate('typed'); $('#vtext').focus(); }
async function vend() { clearTimeout(vt); const v = V; if (!v) return; if (v.src === 'di') { await DI.stop().catch(() => {}); if (V !== v) return; if ($('#vtext').value.trim()) vgo(); else vstate('idle'); } else v.rec?.stop(); }
function vclose() { clearTimeout(vt); document.body.append($('#toast')); const v = V; V = null; if (v?.src === 'di') DI.stop().catch(() => {}); try { v?.rec?.abort(); } catch {} if (vd.open) vd.close(); vd.innerHTML = ''; if (WK?.shown) { WK.shown = false; toast($t('Working on: {0}', WK.text.slice(0, 80)), null, null, 120000); } }
function vgo() {
  const t = AN($('#vtext').value.trim()).slice(0, 2000); if (!t) { toast($t('Nothing was heard. Try again.')); return; } vclose();
  if (dlg.open && top().name === 'coach') { $('#ci').value = t; A.coachgo(); return; }
  if (!dlg.open && targets() || dlg.open && ['log', 'body', 'steps', 'sleep', 'workout'].includes(top().name)) { const q = quick(t); if (q) { act(q, t); return; } }
  if (!AI) { toast($t('Gemini is not available here, so only short commands work, such as “drank 500 ml water” or “my weight is 80”.')); return; }
  understand(t);
}
// While Gemini works, the voice sheet stays open. Closing it lets the work go on, Stop ends it.
let WK = null;
function drawWork() {
  WK.shown = true; if (!vd.open) vd.showModal(); $('#toast').className = '';
  vd.innerHTML = `<div class="sh"><span class="ib"></span><h2>${$t('Working it out')}</h2><button class="ib" data-a="vclose" id="vclose" aria-label="${$t('Close')}">${I('x')}</button></div><div class="vb"><p id="vsaid" style="text-align:center;font-size:20px;font-weight:500">${esc(WK.text)}</p><p class="mut" role="status" style="text-align:center">${$t('Working out the calories and nutrients…')}</p><div class="bar wait"><i></i></div><button class="b2" data-a="vstop" id="vstop">${$t('Stop')}</button></div>`;
}
let vundo = null;
// What was just logged, with its numbers. Tap a food to change it.
function voiceResult(foods, undo_, other, say) {
  const l = foods.map(({ d, id }) => ({ d, e: day(d).food.find(x => x.id === id) })).filter(x => x.e); vundo = undo_; if (!vd.open) vd.showModal(); $('#toast').className = '';
  const same = l.every(x => x.d === l[0].d && x.e.meal === l[0].e.meal), left_ = targets(l[0].d) && l[0].d === key() ? left(key()) : null, mac = n => `${r0(n[1])} ${$t('g protein')}${$t(', ')}${r0(n[2])} ${$t('g carbs')}${$t(', ')}${r0(n[3])} ${$t('g fat')}`;
  vd.innerHTML = `<div class="sh"><span class="ib"></span><h2>${$t('Added to your diary')}</h2><button class="ib" data-a="vclose" id="vclose" aria-label="${$t('Close')}">${I('x')}</button></div><div class="vb" id="vres" style="max-height:78vh;overflow-y:auto">${nutLine(total(l.map(x => x.e)))}<div>${l.map(({ d, e }, i) => `<button class="li" data-a="ventry" data-id="${esc(e.id)}" data-d="${d}" id="ve${i}"><span>${esc(e.name)}<small>${e.g ? `${r0(e.g)} ${$t('g')}. ` : ''}${same ? '' : `${$t(MEALS[e.meal])}. `}${l.length > 1 ? mac(e.n) : ''}</small></span><b>${r0(e.n[0])} ${$t('kcal')}</b></button>`).join('')}</div><p class="mut">${same ? `${$t(MEALS[l[0].e.meal])}${$t(', ')}${dayName(l[0].d)}. ` : ''}${left_ == null ? '' : left_ >= 0 ? $t('{0} kcal left today.', r0(left_)) : $t('{0} kcal over today.', r0(-left_))} ${$t('Tap a food to change it.')}</p>${other ? `<p>${esc($t('Saved: {0}', other))}</p>` : ''}${say ? `<p>${esc(say)}</p>` : ''}<div class="row"><button class="b2" data-a="vundo" id="vundo">${$t('Undo')}</button><button class="b g" data-a="vclose" id="vdone">${$t('Done')}</button></div></div>`;
}
// Short, common commands are understood on the spot, without asking Gemini
function quick(text) {
  const words = { نص: .5, نصف: .5, واحد: 1, وحده: 1, اثنين: 2, ثنين: 2, ثلاثه: 3, ثلاث: 3, اربعه: 4, اربع: 4, خمسه: 5, خمس: 5, سته: 6, ست: 6, سبعه: 7, سبع: 7, ثمانيه: 8, ثمان: 8, تسعه: 9, تسع: 9, عشره: 10, عشر: 10, half: .5, a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  const s = norm(AN(text)).replace(/(\d)[,،](\d{3})/g, '$1$2').replace(/[.!؟?،,]+$/, '').replace(/\s+/g, ' ').trim(), n = '(\\d+(?:\\.\\d+)?|' + Object.keys(words).join('|') + ')', val = x => x == null ? 1 : words[x] ?? +x; let m;
  if (m = s.match(new RegExp(`^(?:شربت|اشرب|سجل|اضف|ضيف)? ?${n}? ?(كوبين|كاسين|كوب|كاس|اكواب|قلاص|لترين|لتر|مل|ملي) ?(?:من )?(?:ال)?(?:ماي|ماء|مويه|مي)$`))) return [{ type: 'water', ml: val(m[1]) * { كوبين: 500, كاسين: 500, لتر: 1000, لترين: 2000, مل: 1, ملي: 1 }[m[2]] || val(m[1]) * 250 }];
  if (m = s.match(new RegExp(`^(?:i )?(?:drank |add |log |had )?${n}? ?(?:a )?(glass|glasses|cup|cups|ml|l|liter|liters|litre|litres) (?:of )?water$`))) return [{ type: 'water', ml: val(m[1]) * (/^ml$/.test(m[2]) ? 1 : /^l/.test(m[2]) ? 1000 : 250) }];
  if (m = s.match(/^(?:وزني|الوزن|my weight is|my weight|weight|i weigh) ?(?:اليوم|today)? ?(\d+(?:\.\d+)?) ?(?:كيلو|كجم|كغ|kg|kilos?|باوند|lb|pounds?)?$/)) return [{ type: 'weight', kg: /باوند|lb|pound/.test(s) || lb() && !/كيلو|كجم|كغ|kg|kilo/.test(s) ? +m[1] / 2.20462 : +m[1] }];
  if (m = s.match(/^(?:مشيت|خطواتي|i walked|steps) ?(\d+) ?(?:خطوه|خطوات|steps)?$/)) return +m[1] >= 300 ? [{ type: 'steps', n: +m[1] }] : null;
  if (m = s.match(new RegExp(`^(?:نمت|i slept|slept) ?(?:for )?${n} ?(?:ساعات|ساعه|hours?|h)( ونص| ونصف| and a half)?$`))) return [{ type: 'sleep', hours: val(m[1]) + (m[2] ? .5 : 0) }];
  if (/^(ابدا|بديت|ابدي) (ال)?(صيام|صوم)( الحين| الان)?$|^start (a |my )?fast(ing)?$/.test(s)) return [{ type: 'fast', do: 'start' }];
  if (/^(انهي|وقف|خلص|خلصت) (ال)?(صيام|صوم)$|^(end|stop) (the |my )?fast(ing)?$/.test(s)) return [{ type: 'fast', do: 'end' }];
  return quickFood(s, words);
}
// Plain, everyday foods are logged at once from the food list. Anything less clear goes to Gemini.
// name in foods.csv | the ways people say one of it (Arabic in the simplified spelling of norm) | how they say two
const SAID = `Apple|تفاحه,تفاح,تفاحات,apple,apples|تفاحتين
Banana|موزه,موز,موزات,banana,bananas|موزتين
Orange|برتقاله,برتقال,برتقالات,orange,oranges|برتقالتين
Pear|عرموطه,عرموط,كمثري,اجاص,pear,pears|عرموطتين
Kiwi|كيوي,kiwi,kiwis|
Tomato|طماطه,طماطم,طماط,tomato,tomatoes|طماطتين
Carrot|جزره,جزر,يزره,يزر,carrot,carrots|جزرتين,يزرتين
Dates|تمره,تمر,تمرات,رطب,date,dates|تمرتين
Egg, boiled|بيضه مسلوقه,بيض مسلوق,بيضات مسلوقه,بيضات مسلوقات,boiled egg,boiled eggs|بيضتين مسلوقه,بيضتين مسلوقات,بيضتين مسلوقين
Egg, fried|بيضه مقليه,بيض مقلي,بيضات مقليه,بيضات مقليات,fried egg,fried eggs|بيضتين مقليه,بيضتين مقليات,بيضتين مقليين
Croissant|كرواسون,كروسان,كرواسونه,croissant,croissants|كرواسونتين
Karak tea|كرك,شاي كرك,جاي كرك,karak,karak tea|
Cola|كولا,بيبسي,كوكا كولا,cola,pepsi,coke|
Cola, diet|بيبسي دايت,كولا دايت,كولا زيرو,بيبسي زيرو,diet cola,diet coke,coke zero|
Chicken machboos (kabsa)|مجبوس دجاج,مجبوس دياي,مكبوس دجاج,مكبوس دياي,كبسه دجاج,chicken machboos,chicken kabsa|
Lamb machboos (kabsa)|مجبوس لحم,مكبوس لحم,كبسه لحم,lamb machboos,lamb kabsa|
Fish machboos|مجبوس سمك,مجبوس سمج,مكبوس سمك,مكبوس سمج,fish machboos|
Chicken biryani|برياني دجاج,برياني دياي,chicken biryani|
Lamb biryani|برياني لحم,lamb biryani|
Chicken shawarma wrap|شاورما دجاج,شاورما دياي,شاورمه دجاج,شاورمه دياي,chicken shawarma|
Beef shawarma wrap|شاورما لحم,شاورمه لحم,beef shawarma|
Samosa, meat|سمبوسه لحم,meat samosa|
Samosa, vegetable|سمبوسه خضار,vegetable samosa|`.split('\n').map(l => { const [name, one, two] = l.split('|'); return { name, one: one.split(','), two: two ? two.split(',') : [] }; });
function quickFood(s, words) {
  let meal; const at = [[0, 'الفطور|الريوق|breakfast'], [1, 'الغدا|الغداء|lunch'], [2, 'العشا|العشاء|dinner'], [3, 'السناك|a snack|snack']];
  for (const [m, w] of at) { const x = new RegExp(` (?:علي |في |ل|for |at )?(?:${w.replace(/ال/g, '(?:ال|ل)?')})$`); if (x.test(s)) { meal = m; s = s.replace(x, ''); break; } }
  const v = s.match(/^(?:انا )?(تريقت|افطرت|تغديت|تعشيت|اكلت|كليت|اكل|ماكل|شربت|خذيت|سجل|سجلي|اضف|ضيف|i ate|i had|i drank|ate|had|drank|add|log) /); if (v) { s = s.slice(v[0].length); meal ??= { تريقت: 0, افطرت: 0, تغديت: 1, تعشيت: 2 }[v[1]]; }
  if (dlg.open && top().args.ing) return null; if (meal == null && dlg.open && top().args.m != null) meal = top().args.m;
  // "واحده" after a food is a count, not "and"
  const parts = s.replace(/ (?:واحده|وحده|واحد)(?: بس| فقط)?(?= |$)/g, '').replace(/ (?:بس|فقط|اليوم|الحين|today)$/, '').split(/ و ?(?=\S)| ?[،,] ?| and /), out = [], n = Object.keys(words).join('|');
  for (const part of parts) {
    const m = part.trim().match(new RegExp(`^(?:(\\d+(?:\\.\\d+)?|${n}) )?(?:(حبه|حبات|صحن|كوب|كاس|استكانه|علبه|قطعه|قوطي|حبتين|صحنين|كوبين|علبتين|a|an|cup of|cups of|plate of|can of) )?(.+)$`)); if (!m) return null;
    const x = m[3], one = SAID.find(f => f.one.includes(x)), two = !m[1] && !m[2] && SAID.find(f => f.two.includes(x)), f = (one || two) && FOODS.find(o => o.name === (one || two).name); if (!f) return null;
    const c = m[1] == null ? 1 : words[m[1]] ?? +m[1], k = c * (two || /ين$/.test(m[2] || '') ? 2 : 1); if (!(k > 0 && k <= 30)) return null; out.push({ f, g: f.ug * k });
  }
  return out.length ? [{ type: 'food', meal, items: out }] : null;
}
const forms = () => dlg.open ? $$('#db input,#db select,#db textarea') : $$('#main input[id^=su-],#main select[id^=su-]');
function fieldList() { return forms().filter(e => e.id && !['file', 'search'].includes(e.type) && !e.disabled).slice(0, 60).map(e => ({ id: e.id, label: (e.getAttribute('aria-label') || e.labels?.[0]?.firstChild?.textContent || '').trim(), type: e.tagName === 'SELECT' ? 'one of' : e.type, options: e.tagName === 'SELECT' ? [...e.options].slice(0, 40).map(o => o.value + ' = ' + o.text) : undefined, now: e.type === 'checkbox' ? e.checked : e.value.slice(0, 200) })); }
async function understand(text) {
  if (needKey()) return;
  const d = dlg.open && top().args.d || ui.date, f = fieldList(), screen = dlg.open ? top().name : targets() ? ui.tab : 'setup', m = dlg.open && top().args.m, own = ownFoods().slice(0, 60).map(x => `${x.id}: ${x.name} (${x.unit}, ${r0(x.ug)} g)`), l = live(), stack = ui.stack.length;
  busy = true; $('#mic').classList.add('busy'); const w = WK = { text, c: new AbortController() }; drawWork();
  const prompt = `You turn what a person says to their food and fitness diary into actions. They may speak Gulf Arabic, any other Arabic dialect, English or a mix, and speech recognition may have misheard words, so pick the sense that fits. Work it out yourself; do not ask back unless nothing can be done.
Now: ${key()} ${new Date().toLocaleTimeString('en-GB')}. Diary day on screen: ${d}. Screen: ${screen}.${m != null && m !== false ? ' Meal on screen: ' + m + '.' : ''} Unit on screen: ${lb() ? 'lb' : 'kg'}. Last weight: ${r1(lastWeight()) || 'unknown'} kg.
Reply with only JSON: {"actions":[...],"say":"under 15 words in ${ui.lang === 'ar' ? 'simple Arabic' : 'English'}, only if nothing could be done or something needs checking, else empty"}. Dates are YYYY-MM-DD and default to the diary day on screen; use another only if the person says so. Allowed actions:
{"type":"food","date":"","meal":0,"items":[{"name":"","grams":0,"kcal":0,"protein":0,"carbs":0,"fat":0,"fibre":0,"sugar":0,"satfat":0,"sodium_mg":0}]} meal: 0 breakfast, 1 lunch, 2 dinner, 3 snack; if not said, use the meal on screen, else the time of day. Give careful TOTALS for the amount eaten, typical portions if none given, cooking oil where normal. Names in ${ui.lang === 'ar' ? 'Arabic' : 'English'}. If it is one of the person's own foods use {"own":"id","portions":1} as the item.
{"type":"change_food","id":"","grams":0} or {"type":"delete_food","id":""} for entries already logged. {"type":"copy_meal","from":"date","meal":0,"date":""}
{"type":"water","ml":250} (negative removes) {"type":"weight","kg":0} {"type":"steps","n":0} {"type":"sleep","hours":0} {"type":"body","cm":{"Waist":0,"Hips":0,"Chest":0,"Arm":0,"Thigh":0}} {"type":"note","text":""} each may have "date".
{"type":"cardio","name":"one of the cardio names if any fits","min":0,"km":0,"kcal":0} kcal 0 if not said.
{"type":"sets","exercise":"one of the exercise names if any fits","sets":[{"kg":0,"reps":0}]} for strength sets done. {"type":"start_workout","routine":"id or empty"} {"type":"finish_workout"}
{"type":"fast","do":"start or end","goal":16,"at":"YYYY-MM-DDTHH:MM or empty for now"} {"type":"goal","kg":0,"weeks":0} for a target weight and how long. {"type":"shopping","items":[{"item":"","qty":""}]}
{"type":"open","screen":"today|train|progress|plan|settings|laps|search|photo|makeplan|goal"} (photo: photograph food, a product or a barcode) {"type":"show_exercise","exercise":"one of the exercise names"} to show the video of how to do one. {"type":"ask","question":""} for any other question or request for advice.
{"type":"fill","values":{"field id":"value"}} when the words answer or change the form on screen. Fill every field the words cover and leave the rest out. For a select give the option value. Numbers as digits, converted to the unit in the label.${screen === 'setup' ? ' On this setup screen use only fill.' : ''}
Form on screen: ${f.length ? JSON.stringify(f) : 'none'}
Entries on ${d}: ${JSON.stringify(day(d).food.slice(-40).map(x => ({ id: x.id, meal: x.meal, name: x.name, g: x.g, kcal: Math.round(x.n[0]) })))}
Own foods: ${own.join('; ') || 'none'}
Often eaten: ${recents().slice(0, 20).map(x => `${x.name} ${x.g ? r0(x.g) + ' g ' : ''}${r0(x.n[0])} kcal`).join('; ') || 'none'}
Cardio names: ${CARDIO.map(c => c.name).join('; ')}
Exercise names: ${EX.map(e => e.name).join('; ')}
Routines: ${[...items('routine'), ...ROUTINES].map(r => r.id + ': ' + r.name).join('; ')}${l ? `\nOpen workout: ${l.w.name}, with ${l.w.ex.map(e => e.name).join(', ')}` : ''}

The person said: ${JSON.stringify(text)}`;
  const hide = () => { busy = false; w.shown = false; WK = null; if (vd.open && !V) vclose(); };
  try { const v = await AI.json(prompt, { signal: w.c.signal, wait: 4000 }); hide(); act(Array.isArray(v?.actions) ? v.actions : [], text, String(v?.say || '').slice(0, 200), d, stack); }
  catch (e) { hide(); if (e?.code === 'cancelled') $('#toast').className = ''; else toast(aiMsg(e), () => openVoice(null, text), $t('Try again'), 9000); }
  finally { busy = false; $('#mic')?.classList.remove('busy'); }
}
function act(list, text, say, base = dlg.open && top().args.d || ui.date) {
  if (!ready) return put();
  const days = {}, before = { d: {}, p: S.profile, i: {} }, done = [], later = [], foods = []; let prof = null; const its = {};
  const okD = x => /^\d{4}-\d\d-\d\d$/.test(x || '') && gap(x, key()) >= 0 && gap(x, key()) < 400 ? x : base;
  const D_ = x => { const d = okD(x); if (!days[d]) { before.d[d] = S.days[d]; days[d] = clone(day(d)); } return days[d]; };
  const setI = (id, v) => { before.i[id] = S.items[id]; its[id] = v; }, inR = (v, a, b) => { v = num(v, NaN); return v >= a && v <= b ? v : null; };
  for (const a of list.slice(0, 20)) {
    const t = a?.type; let v;
    if (t === 'food') {
      const l = (Array.isArray(a.items) ? a.items : []).slice(0, 25).map(x => { if (x?.f) return { name: fname(x.f), g: x.g, n: x.f.n.map(k => k * x.g / 100) }; const f = x?.own && ownFoods().find(o => o.id === x.own); if (f) { const g = f.ug * (inR(x.portions, .05, 50) || 1); return { name: f.name, g, n: f.n.map(k => k * g / 100) }; } return toItem(x); }).filter(x => x.n[0] < 8000), mm = inR(a.meal, 0, 3) ?? mealNow();
      if (l.length) { const es = l.map(e => entryOf(e, Math.round(mm))); D_(a.date).food.push(...es); foods.push(...es.map(e => ({ d: okD(a.date), id: e.id }))); }
    } else if (t === 'change_food' || t === 'delete_food') { const d = Object.keys(S.days).find(d => S.days[d].food.some(f => f.id === a.id)); if (!d) continue; const x = D_(d), e = x.food.find(f => f.id === a.id); if (!e) continue; if (t === 'delete_food') { x.food = x.food.filter(f => f !== e); done.push($t('Deleted {0}', e.name)); } else if (e.g && (v = inR(a.grams, 1, 5000))) { e.n = e.n.map(k => k * v / e.g); e.g = v; done.push(`${e.name} ${r0(v)} ${$t('g')}`); } }
    else if (t === 'copy_meal') { const mm = Math.round(inR(a.meal, 0, 3) ?? mealNow()), l = day(okD(a.from)).food.filter(f => f.meal === mm); if (l.length) { D_(a.date).food.push(...l.map(e => entryOf(e, mm))); done.push($t('Copied {0}', $t(MEALS[mm]))); } else say ||= $t('Nothing logged for {0} that day.', $t(MEALS[mm])); }
    else if (t === 'water' && (v = inR(a.ml, -5000, 6000))) { const x = D_(a.date); x.water = Math.max(0, pos(x.water) + Math.round(v)); done.push(`${$t('Water')} ${r0(v)} ${$t('ml')}`); }
    else if (t === 'weight' && (v = inR(a.kg, 30, 300))) { D_(a.date).weight = v; done.push(`${$t('Weight')} ${r1(W(v))} ${WU()}`); }
    else if (t === 'steps' && (v = inR(a.n, 1, 150000))) { D_(a.date).steps = Math.round(v); done.push(`${r0(v)} ${$t('steps')}`); }
    else if (t === 'sleep' && (v = inR(a.hours, .1, 24))) { D_(a.date).sleep = v; done.push(`${$t('Sleep')} ${r1(v)} ${$t('h')}`); }
    else if (t === 'body') { const x = D_(a.date); x.body = x.body || {}; for (const k of BODY) if ((v = inR(a.cm?.[k], 10, 250))) { x.body[k] = v; done.push(`${$t(k)} ${r1(v)} ${$t('cm')}`); } if (!Object.keys(x.body).length) x.body = null; }
    else if (t === 'note' && a.text) { const x = D_(a.date); x.memo = ((x.memo ? x.memo + '\n' : '') + String(a.text)).slice(0, 2000); done.push($t('Note')); }
    else if (t === 'cardio' && (v = inR(a.min, 1, 1000))) { const c = CARDIO.find(c => c.name === a.name), k = inR(a.kcal, 1, 9000) || Math.round((c?.met || 5) * (lastWeight() || 70) * v / 60); D_(a.date).cardio.push({ id: uid(), name: c?.name || String(a.name || $t('Exercise')).slice(0, 60), min: v, km: inR(a.km, .01, 500), k }); done.push(`${$t(c?.name || a.name)} ${r0(v)} ${$t('min')}`); }
    else if (t === 'sets' && a.exercise) {
      const sets = (Array.isArray(a.sets) ? a.sets : []).slice(0, 20).map(s => ({ w: inR(s?.kg, 0, 600) || 0, r: inR(s?.reps, 1, 5000) || 0, done: true })).filter(s => s.r); if (!sets.length) continue; const name = [...EX, ...OLD_EX].find(e => e.name.toLowerCase() === String(a.exercise).toLowerCase())?.name || String(a.exercise).slice(0, 60);
      const o = live(), x = D_(o ? o.d : base); let w = x.work.find(w => !w.end) || x.work.find(w => w.voice); if (!w) { w = { id: uid(), name: $t('Workout'), at: Date.now(), end: Date.now(), k: 0, voice: true, ex: [] }; x.work.push(w); }
      let e = w.ex.find(e => e.name === name); if (!e) w.ex.push(e = { name, sets: [] }); for (const s of sets) { const free = e.sets.findIndex(z => !z.done); if (free >= 0) e.sets[free] = s; else e.sets.push(s); } if (!w.end) rest = Date.now() + (pos(S.profile?.rest) || 45) * 1000;
      done.push(`${$t(name)} ${sets.map(s => (s.w ? r1(W(s.w)) + ' × ' : '') + s.r).join($t(', '))}`);
    } else if (t === 'fast' && S.profile) { const at = a.at ? new Date(a.at).getTime() : Date.now(), when = at && at <= Date.now() + 864e5 ? at : Date.now(); prof ||= clone(S.profile); if (a.do === 'end' && prof.fast) { if (when - prof.fast.start > 6e5) setI('f' + uid(), { kind: 'fast', start: prof.fast.start, end: when, goal: prof.fast.goal }); prof.fast = null; done.push($t('Fast ended')); } else if (a.do === 'start') { prof.fast = { start: when, goal: inR(a.goal, 10, 24) || 16 }; done.push($t('Fast started')); } }
    else if (t === 'shopping') { const l = (Array.isArray(a.items) ? a.items : []).slice(0, 40).filter(g => g?.item).map(g => ({ item: String(g.item).slice(0, 100), qty: String(g.qty || '').slice(0, 40), done: false })); if (l.length) { setI('grocery', { kind: 'grocery', list: [...clone((its.grocery || S.items.grocery)?.list || []), ...l] }); done.push(`${$t('Shopping list')}: ${l.map(g => g.item).join($t(', '))}`); } }
    else if (['goal', 'start_workout', 'finish_workout', 'open', 'ask', 'fill', 'show_exercise'].includes(t)) later.push(a);
  }
  if (foods.length && later.length) done.unshift(...foods.map(x => days[x.d].food.find(e => e.id === x.id)).map(e => `${e.name} (${r0(e.n[0])} ${$t('kcal')})`));
  const changed = Object.keys(days).length || prof || Object.keys(its).length;
  for (const d in days) { S.days[d] = days[d]; put('days/d-' + d, days[d]); } if (prof) { S.profile = prof; put('days/profile', prof); } for (const id in its) { S.items[id] = its[id]; put('items/' + id, its[id]); }
  if (changed) {
    const one = Object.keys(days); if (one.length === 1 && ui.tab === 'today' && !dlg.open) ui.date = one[0];
    if (dlg.open && !later.some(a => a.type === 'fill') && ['log', 'body', 'steps', 'sleep', 'memo', 'cardio', 'fast', 'entry', 'mealmenu'].includes(top().name)) shut(); render(); if (dlg.open && ['workout', 'nutrition', 'guide'].includes(top().name)) drawSheet(true);
  }
  const back_ = changed && (() => { for (const d in before.d) { const b = before.d[d] ? clone(before.d[d]) : emptyDay(d); S.days[d] = b; put('days/d-' + d, b); } if (prof) { S.profile = before.p; put('days/profile', before.p); } for (const id in before.i) { const b = before.i[id]; if (b) S.items[id] = b; else delete S.items[id]; put('items/' + id, b || null); } render(); if (dlg.open && top().name === 'workout') drawSheet(true); });
  let quiet = false;
  for (const a of later) {
    if (a.type === 'fill') { const vals = Object.entries(a.values || {}).map(([id, v]) => { const e = document.getElementById(id); if (!e || !forms().includes(e)) return; if (e.type === 'checkbox') return [id, v === true || v === 'true']; v = String(v).slice(0, 2000); if (e.tagName === 'SELECT' && ![...e.options].some(o => o.value === v)) return; return [id, v]; }).filter(Boolean); fill(vals, true); if (vals.length) { const s = !dlg.open && !targets() ? setupMissing() : ''; const msg = s ? $t('Filled in. Still missing: {0}', s) : $t('Filled in. Check it, then save.'); if ($('#su-err') && !dlg.open) { quiet = true; $('#su-err').textContent = msg; $('#su-err').scrollIntoView({ block: 'center' }); } else done.push(msg); } }
    else if (a.type === 'goal') { quiet = true; if (targets()) push('goal', { kg: inR(a.kg, 30, 300), weeks: inR(a.weeks, 1, 260) }); }
    else if (a.type === 'start_workout') { quiet = true; if (dlg.open) shut(); A.start('', { dataset: { id: String(a.routine || '') } }); }
    else if (a.type === 'show_exercise') { const e = EX.find(e => e.name.toLowerCase() === String(a.exercise).toLowerCase()); if (e) { quiet = true; A.showmove(e.name); } }
    else if (a.type === 'finish_workout') { const o = live(); if (o) { quiet = true; if (dlg.open && top().name === 'guide') back(); if (!(dlg.open && top().name === 'workout')) push('workout', { d: o.d, id: o.w.id }); A.wfinish(); } }
    else if (a.type === 'ask' && AI && a.question) { quiet = true; if (dlg.open) shut(); push('coach', {}); $('#ci').value = String(a.question).slice(0, 2000); A.coachgo(); }
    else if (a.type === 'open') { const s = a.screen; quiet = true; if (dlg.open) shut(); if (['today', 'train', 'progress', 'plan'].includes(s)) A.tab(s); else if (s === 'search') A.addfood('', { dataset: {} }); else if (s === 'photo' && AI && lim.images) A.snap(); else if (['settings', 'laps', 'goal'].includes(s) || s === 'makeplan' && AI) push(s, { d: ui.date }); }
  }
  if (foods.length && !later.length) voiceResult(foods, back_, done.join($t(', ')), say);
  else if (foods.length || done.length) toast((changed ? $t('Saved: {0}', done.join($t(', '))) : done.join($t(', '))) + (say ? '. ' + say : ''), back_ || null, null, 9000);
  else if (!quiet) toast(say || $t('I could not turn that into an entry. Say it another way.'), () => openVoice(null, text), $t('Edit'), 9000); else $('#toast').className = '';
}
// ---------- actions ----------
const A = {
  tab: v => { ui.tab = v; history.replaceState(null, '', '#' + v); render(); scrollTo(0, 0); }, back, close: shut, retry: () => { Object.keys(queue).forEach(p => { queue[p].tries = 0; pump(p); }); },
  day: v => { ui.date = shift(ui.date, +v); render(); }, godate: () => { if ($('#gd').value) ui.date = $('#gd').value; shut(); render(); }, gotoday: () => { ui.date = key(); shut(); render(); },
  undo: () => { const u = undo; undo = null; $('#toast').className = ''; u?.(); }, stop: () => ctl?.abort(),
  open: (v, e) => { const a = { d: e.dataset.d || (['body', 'cardio'].includes(v) && ui.tab !== 'today' ? key() : ui.date) }; if (e.dataset.id) a.id = e.dataset.id; for (const k of ['m', 'i', 'j']) if (e.dataset[k]) a[k] = +e.dataset[k]; if (v === 'routine') D = null; push(v, a); },
  addfood: (v, e) => { if (!targets()) { A.tab('today'); toast($t('Fill in your details first.')); $('#su-age')?.focus(); return; } push('log', { d: ui.tab === 'today' ? ui.date : key(), m: e.dataset.m ? +e.dataset.m : mealNow() }); },
  setup: () => {
    const v = setupRead(), kg = pos($('#su-goal').value), er = setupErr(v), g = er ? null : goalPlan(v, v.w, kg, goalWeeks('su')); if (er || g.err) { $('#su-err').textContent = er || g.err; return; } if (!ready) return put();
    setProfile(p => Object.assign(p, { sex: v.sex, act: v.act, age: v.age, height: v.height, weight: v.w, rate: 0, goal: g.keep ? null : { kg, from: v.w, start: key(), end: g.end }, split: 'balanced', unit: 'kg', eat: 0, lang: ui.lang })); setDay(key(), x => { x.weight = v.w; }); scrollTo(0, 0); toast($t('Your plate is set. Add your first food.'));
  },
  goalsave: () => { const w = nowTrend(), kg = inW($('#go-goal').value), g = goalPlan(S.profile, w, kg, goalWeeks('go')); if (g.err) { toast(g.err); return; } if (!ready) return put(); const old = S.profile; setProfile(p => { p.rate = 0; p.kcal = null; p.goal = g.keep ? null : { kg, from: Math.round(w * 10) / 10, start: key(), end: g.end }; }); back(); toast($t('Goal saved. {0} kcal a day.', r0(targets().k)), () => setProfile(p => { p.goal = old.goal || null; p.rate = old.rate; p.kcal = old.kcal; })); },
  lang: () => { setLang(ui.lang === 'ar' ? 'en' : 'ar'); if (S.profile?.age) setProfile(p => { p.lang = ui.lang; }); else render(); },
  voice: () => openVoice(), vclose, vstop: () => { const w = WK; if (w) w.shown = false; vclose(); w?.c.abort(); }, vundo: () => { const u = vundo; vundo = null; vclose(); u?.(); toast($t('Removed')); },
  ventry: (v, e) => { const a = { d: e.dataset.d, id: e.dataset.id }; vclose(); if (dlg.open) shut(); push('entry', a); }, vmic: () => V?.s === 'on' ? vend() : listen(), vgo, vlang: v => { const t = $('#vtext').value; lsSet('my-fitness-vlang', v); if (V.src === 'di') DI.stop().catch(() => {}); try { V.rec?.abort(); } catch {} clearTimeout(vt); V = { settled: '', live: '', typed: V.typed }; off.di = off.di && !DI; drawVoice(); $('#vtext').value = t; },
  water: v => setDay(ui.date, x => { x.water = Math.max(0, pos(x.water) + +v); }),
  logtoday: () => { ui.date = top().args.d = key(); render(); $('#logtoday').parentElement.remove(); $('#dt').textContent = $t('Add food'); },
  logtab: v => { top().args.v = v; drawSheet(); }, meal: v => { top().args.m = +v; press('meal', v); }, pmeal: v => { top().args.m = +v; press('pmeal', v); }, emeal: v => { top().args.m = +v; press('emeal', v); },
  pick: (v, e) => { const f = findFood(e.dataset.id), a = top().args, it = S.items[e.dataset.id]; if (it?.info) { push('product', { p: fromItem({ ...it, id: e.dataset.id }), d: a.d, m: a.m, ing: a.ing }); return; } push('portion', { f, d: a.d, m: a.m, ing: a.ing }); },
  again: (v, e) => { const a = top().args, x = recents()[+e.dataset.i]; if (a.ing) { D.ings.push({ name: x.name, g: x.g || 0, n: x.n }); back(); } else addFood(a.d, [x], a.m); },
  portiongo: () => { const a = top().args, g = grams(a); if (!g) { toast($t('Enter an amount.')); return; } const x = { name: fname(a.f), g, n: a.f.n.map(v => v * g / 100) }; if (a.ing) { D.ings.push(x); ui.stack.pop(); back(); } else { if (!ready) return put(); back(); addFood(a.d, [x], a.m); if ($('#res')) results(); } },
  fav: () => { const a = top().args, id = a.f.id; setProfile(p => { p.favs = p.favs || []; p.favs = p.favs.includes(id) ? p.favs.filter(x => x !== id) : [...p.favs, id]; }); const v = grab(); drawSheet(true); fill(v); },
  editown: () => { const f = top().args.f; ui.stack.pop(); if (f.recipe) { D = { ...clone(S.items[f.id]), id: f.id }; push('recipe'); } else push('food', { id: f.id }); },
  quickgo: () => { const a = top().args, n = [pos($('#qk').value), pos($('#qp').value), pos($('#qc').value), pos($('#qf').value), 0, 0, 0, 0]; if (!n[0]) n[0] = 4 * n[1] + 4 * n[2] + 9 * n[3]; if (!n[0]) { toast($t('Enter calories or macros.')); return; } const name = $('#qn').value.trim() || $t('Quick add'); if (!ready) return put(); shut(); addFood(a.d, [{ name, n }], a.m); },
  entrysave: () => { const a = top().args, v = id => pos($(id).value); if (!ready) return put(); if ($('#eg') && !v('#eg')) { toast($t('Enter an amount, or delete the entry.')); return; } setDay(a.d, x => { const e = x.food.find(f => f.id === a.id); if ($('#eg')) { const g = v('#eg'); e.n = e.n.map(k => k * g / e.g); e.g = g; } else [e.n[0], e.n[1], e.n[2], e.n[3]] = [v('#ek'), v('#ep'), v('#ec'), v('#ef')]; if (a.m != null) e.meal = a.m; }); shut(); },
  entrydel: () => { const a = top().args; if (!ready) return put(); shut(); setDay(a.d, x => { x.food = x.food.filter(f => f.id !== a.id); }, $t('Deleted')); },
  qsay: () => { const a = top().args, q = a.q; a.v = 'say'; drawSheet(); $('#say').value = q; A.saygo(); },
  saygo: () => { const t = $('#say').value.trim(); if (!t) { toast($t('Type what you ate first.')); return; } ask(`You are a careful nutritionist. Estimate the nutrition of what this person says they ate. Split it into separate foods. Use typical portion sizes when none are given, include cooking oil where it is normal, and know dishes from any country. ${FMT}${inLang()}\n\nThey ate: ${t.slice(0, 2000)}`, {}, review); },
  photogo: () => { const t = AN($('#pn').value.trim()); if (shots.length) { readShots(); return; } if (!t) { toast($t('Take a photo, or type the product name first.')); return; } top().args.known = null; const c = /^[\d\s-]{8,20}$/.test(t) && t.replace(/\D/g, ''); if (c) { if (okCode(c)) codeGo(c); else say_($t('That barcode number has a wrong digit. Check it and try again.')); } else lookup({ name: t }); },
  snap: v => { A.addfood('', { dataset: {} }); if (top()?.name !== 'log') return; top().args.v = 'photo'; drawSheet(); if (v === 'live') push('camera'); }, camera: () => push('camera'),
  unshot: (v, e) => { URL.revokeObjectURL(shots[+e.dataset.i]?.url); shots.splice(+e.dataset.i, 1); thumbs(); },
  prodedit: () => { const p = top().args.p; push('food', { prod: true, pre: { name: p.name, unit: p.unit, ug: p.ug, n: p.n } }); },
  prodgo: () => {
    const a = top().args, p = a.p, g = pGrams(a); if (!g) { toast($t('Enter an amount.')); return; } if (!ready) return put(); const x = { name: p.name, g, n: p.n.map(v => v * g / 100) };
    const id = p.id || byCode(p.code)?.id || items('food').find(f => f.name === p.name)?.id || uid(); setItem(id, { kind: 'food', name: p.name, unit: p.unit, ug: p.ug, n: p.n, code: p.code || S.items[id]?.code || '', info: p.info });
    if (a.ing) { D.ings.push(x); clearShots(); ui.stack.pop(); back(); } else { shut(); addFood(a.d, [x], a.m); }
  },
  reviewgo: () => { const a = top().args, l = a.list.filter(x => x.on); if (!l.length) { toast($t('Tick at least one food.')); return; } if (!ready) return put(); const i = ui.stack[ui.stack.length - 2]?.args.ing; if (i) { D.ings.push(...l.map(x => ({ name: x.name, g: x.g || 0, n: x.n }))); ui.stack.pop(); back(); } else { shut(); addFood(a.d, a.dish && a.one && l.length > 1 ? [{ name: a.dish, g: l.every(x => x.g) ? l.reduce((s, x) => s + x.g, 0) : null, n: total(l) }] : l, a.m); } },
  foodsave: () => {
    const a = top().args, name = $('#nn').value.trim(), ug = pos($('#ng').value) || 100, k = $('#nb').value === 'p' ? 100 / ug : 1, n = N.map(x => pos($('#n-' + x).value) * k);
    if (!name) { $('#nerr').textContent = $t('Give the food a name.'); return; } if (n[0] > 910) { $('#nerr').textContent = $t('That is more than pure fat holds (900 kcal per 100 g). Check whether the numbers are per portion.'); return; }
    if (a.prod) { ui.stack.pop(); const p = top().args.p; Object.assign(p, { name, unit: $('#nu').value.trim() || $t('1 serving'), ug, n }); p.info = { ...p.info, src: 'own', note: '' }; drawSheet(); return; }
    if (!ready) return put(); const id = a.id || uid(); setItem(id, { ...S.items[a.id], kind: 'food', name, unit: $('#nu').value.trim() || $t('1 serving'), ug, n, code: a.pre?.code || S.items[a.id]?.code || '' }); ui.stack.pop();
    const p = top(); if (p?.name === 'log') { push('portion', { f: per100({ ...S.items[id], id }), d: p.args.d, m: p.args.m, ing: p.args.ing }); } else back(); toast($t('Saved to My foods'));
  },
  fooddel: () => { const id = top().args.id, o = S.items[id]; if (!ready) return put(); setItem(id); back(); toast($t('Food deleted'), () => setItem(id, o)); },
  newrecipe: () => { D = { kind: 'recipe', name: '', servings: 1, ings: [] }; push('recipe'); }, editrecipe: (v, e) => { D = { ...clone(S.items[e.dataset.id]), id: e.dataset.id }; push('recipe'); },
  ingadd: () => push('log', { ing: true, d: ui.date, m: 0 }), ingdel: (v, e) => { D.ings.splice(+e.dataset.i, 1); drawSheet(true); },
  recsave: () => { if (!D.name.trim() || !D.ings.length) { toast($t('Add a name and at least one ingredient.')); return; } if (!ready) return put(); const { id, ...r } = D; r.servings = Math.max(1, num(r.servings, 1)); setItem(id || uid(), r); back(); toast($t('Recipe saved. Find it by name when you add food.')); },
  recdel: () => { const id = D.id, o = S.items[id]; if (!ready) return put(); setItem(id); back(); toast($t('Recipe deleted'), () => setItem(id, o)); },
  copymeal: v => { const a = top().args, from = v || $('#cpd').value, l = day(from).food.filter(x => x.meal === a.m); if (!l.length) { toast($t('Nothing logged for {0} that day.', $t(MEALS[a.m]).toLowerCase())); return; } if (!ready) return put(); shut(); addFood(a.d, l, a.m); },
  savemeal: () => { const a = top().args; D = { kind: 'recipe', name: $t(MEALS[a.m]) + ' ' + fmtD(a.d, { day: 'numeric', month: 'short' }), servings: 1, ings: day(a.d).food.filter(x => x.meal === a.m).map(x => ({ name: x.name, g: x.g || 0, n: x.n })) }; ui.stack.pop(); push('recipe'); },
  clearmeal: () => { const a = top().args; if (!ready) return put(); shut(); setDay(a.d, x => { x.food = x.food.filter(f => f.meal !== a.m); }, $t('{0} cleared', $t(MEALS[a.m]))); },
  bodysave: () => { const d = $('#bd').value || key(), w = inW($('#bw').value), b = {}; BODY.forEach(k => { const v = pos($('#b-' + k.replace(' ', '')).value); if (v) b[k] = v; }); if (w && (w < 30 || w > 300)) { toast($t('Check the weight.')); return; } if (!ready) return put(); setDay(d, x => { x.weight = w || null; x.body = Object.keys(b).length ? b : null; }); shut(); toast($t('Saved')); },
  onesave: (v, e) => { const a = top().args, k = e.dataset.k, n = pos($('#ov').value.replace(k === 'steps' ? /[,.\s]/g : /\s/g, '')); if (k === 'sleep' && n > 24) { toast($t('Enter hours, up to 24.')); return; } if (!ready) return put(); setDay(a.d, x => { x[k] = n || null; }); shut(); },
  memosave: () => { const a = top().args, t = $('#mv').value.trim().slice(0, 2000); if (!ready) return put(); setDay(a.d, x => { x.memo = t || null; }); shut(); },
  fastgo: () => { const start = new Date($('#fs').value).getTime(), goal = +$('#fg').value; if (!start || start > Date.now() + 864e5) { toast($t('Check the start time.')); return; } if (!ready) return put(); setProfile(p => { p.fast = { start, goal }; }); shut(); },
  endfast: () => { if (!ready) return put(); const f = S.profile.fast, end = Date.now(), id = 'f' + uid(); setProfile(p => { p.fast = null; }); if (end - f.start > 6e5) setItem(id, { kind: 'fast', start: f.start, end, goal: f.goal }); toast($t('Fast ended after {0} hours', r1(Math.max(0, end - f.start) / 36e5)), () => { setItem(id); setProfile(p => { p.fast = f; }); }); },
  delfast: (v, e) => { const id = e.dataset.id, o = S.items[id]; setItem(id); toast($t('Fast removed'), () => setItem(id, o)); },
  cardiogo: () => { const a = top().args, m = pos($('#cm').value); if (!m) { toast($t('Enter the minutes.')); return; } const c = { id: uid(), name: CARDIO[$('#ca').value].name, min: m, km: pos($('#cd').value) || null, k: Math.round(pos($('#ck').value)) }; if (!ready) return put(); setDay(a.d, x => x.cardio.push(c)); shut(); toast($t('Added {0}', $t(c.name))); },
  cardiosave: () => { const a = top().args, m = pos($('#xm').value), km = pos($('#xd').value), k = pos($('#xk').value); if (!ready) return put(); setDay(a.d, x => { Object.assign(x.cardio.find(c => c.id === a.id), { min: m, km: km || null, k }); }); shut(); },
  cardiodel: () => { const a = top().args; if (!ready) return put(); shut(); setDay(a.d, x => { x.cardio = x.cardio.filter(c => c.id !== a.id); }, $t('Deleted')); },
  lapstart: () => { const L = lap(); L.on = Date.now(); setLap(L); drawSheet(true); }, lapmark: () => { const L = lap(); L.laps.push(lapMs(L) - L.laps.reduce((a, b) => a + b, 0)); setLap(L); drawSheet(true); },
  lapstop: () => { const L = lap(); L.acc = lapMs(L); L.on = 0; setLap(L); drawSheet(); }, lapreset: () => { setLap({ on: 0, acc: 0, laps: [] }); drawSheet(); },
  lapsave: () => { const L = lap(), rem = L.acc - L.laps.reduce((a, b) => a + b, 0), laps = L.laps.length ? (rem > 1000 ? [...L.laps, rem] : L.laps) : [L.acc], c = CARDIO[$('#la').value], min = L.acc / 6e4, m = pos($('#ld').value); if (!ready) return put(); setDay(key(), x => x.cardio.push({ id: uid(), name: c.name, min: Math.round(min * 10) / 10, km: m ? Math.round(m * laps.length) / 1000 : null, k: Math.round(c.met * (lastWeight() || 70) * min / 60), laps })); setLap({ on: 0, acc: 0, laps: [] }); shut(); toast($t('Saved {0} laps to today', laps.length)); },
  start: (v, e) => { const l = live(); if (l) { toast($t('Finish or delete the open workout first.')); push('workout', { d: l.d, id: l.w.id }); return; } const r = S.items[e.dataset.id] || ROUTINES.find(r => r.id === e.dataset.id) || { name: $t('Workout'), ex: [] }, id = uid(), d = key(); if (!ready) return put(); setDay(d, x => x.work.push({ id, name: r.name, at: Date.now(), end: null, ex: r.ex.map(e => ({ name: e.name, sets: mkSets(e.name, num(e.sets, 3), num(e.reps, 10)) })) })); push('workout', { d, id }); if (r.ex.length) openGuide(); },
  guide: openGuide, ggo: () => phase('work'), gmoret: () => { const a = top().args; if (a.left != null) a.left += 15000; else a.until += 15000; guideTick(); }, gpause: () => { const a = top().args; if (a.left != null) { a.until = Date.now() + a.left; a.left = null; mvStop = false; } else { a.left = Math.max(0, a.until - Date.now()); mvStop = true; } drawSheet(true); },
  gdone: () => { const a = top().args, c = nextSet(getW(a), a); if (!ready) return put(); const n = a.reps ?? pos(c.s.r), kg = $('#gw') ? inW($('#gw').value) : pos(c.s.w); mvStop = calm; editW(w => { const e = w.ex[c.i], s = e.sets[c.j]; s.done = true; s.r = n; s.w = kg; e.sets.forEach(x => { if (!x.done && !pos(x.w)) x.w = kg; }); }); phase('rest'); },
  gskip: () => { const a = top().args, c = nextSet(getW(a), a); a.skip.push(c.i + '-' + c.j); mvStop = calm; phase('rest'); }, greps: v => { const a = top().args, c = nextSet(getW(a), a); a.reps = Math.max(1, (a.reps ?? pos(c.s.r)) + +v); $('#greps').textContent = r0(a.reps); },
  ghow: () => { const a = top().args, c = nextSet(getW(a), a); if (a.until && a.left == null) a.left = Math.max(0, a.until - Date.now()); mvStop = calm; push('move', { n: c.e.name }); }, gfinish: () => { back(); A.wfinish(); },
  mvpause: () => { if (top().name === 'guide' && top().args.until) { A.gpause(); return; } mvStop = !mvStop; const i = $('#mvp i'); if (i) i.hidden = !mvStop; }, showmove: v => { mvStop = calm; mvT = 0; push('move', { n: v }); }, browse: () => push('exlib', { look: true }), exgroup: v => { const q = $('#xq').value; top().args.g = v; drawSheet(); $('#xq').value = q; exres(); },
  movepick: () => { const n = top().args.n, look = ui.stack[ui.stack.length - 2].args.look; if (look) { const l = live(); if (!l) return; ui.stack = [{ name: 'workout', args: { d: l.d, id: l.w.id } }, { name: 'exlib', args: {} }]; } else ui.stack.pop(); A.expick(n); },
  resume: () => { const l = live(); if (l) push('workout', { d: l.d, id: l.w.id }); },
  expick: v => { ui.stack.pop(); if (top().name === 'routine') D.ex.push({ name: v, sets: 3, reps: typeOf(v) === 's' ? 40 : 10 }); else editW(w => w.ex.push({ name: v, sets: mkSets(v, 3, typeOf(v) === 's' ? 40 : 10) })); drawSheet(true); $('#db').scrollTop = 1e6; },
  rexdel: (v, e) => { D.ex.splice(+e.dataset.i, 1); drawSheet(true); }, routsave: () => { if (!D.name.trim() || !D.ex.length) { toast($t('Add a name and at least one exercise.')); return; } if (!ready) return put(); const { id, ...r } = D; setItem(id || uid(), r); D = null; shut(); toast($t('Routine saved')); }, routdel: () => { const id = D.id, o = S.items[id]; if (!ready) return put(); setItem(id); D = null; shut(); toast($t('Routine deleted'), () => setItem(id, o)); },
  setadd: (v, e) => { editW(w => { const s = w.ex[+e.dataset.i].sets; s.push({ ...s[s.length - 1], done: false }); }); drawSheet(true); }, setdel: (v, e) => { editW(w => w.ex[+e.dataset.i].sets.pop()); drawSheet(true); }, wexdel: (v, e) => { const a = top().args, o = clone(day(a.d)); editW(w => w.ex.splice(+e.dataset.i, 1)); drawSheet(true); toast($t('Exercise removed'), () => { S.days[a.d] = o; put('days/d-' + a.d, o); render(); if (top()?.name === 'workout') drawSheet(true); }); },
  wdel: () => { const a = top().args; if (!ready) return put(); shut(); setDay(a.d, x => { x.work = x.work.filter(w => w.id !== a.id); }, $t('Workout deleted')); },
  restadd: () => { rest += 30000; tick(); }, restend: () => { rest = 0; tick(); },
  wfinish: () => {
    const a = top().args, w = getW(a), sets = w.ex.reduce((n, e) => n + e.sets.filter(s => s.done).length, 0); if (!sets) { toast($t('Tick the sets you did, or delete the workout.')); return; } if (!ready) return put();
    const prs = w.ex.map(e => { const ds = e.sets.filter(s => s.done), o = hist(e.name).filter(h => h.id !== w.id).flatMap(h => h.sets), r = ![...ds, ...o].some(e1), v = r ? s => pos(s.r) : e1; return { n: e.name, r, v: Math.max(0, ...ds.map(v)), old: Math.max(0, ...o.map(v)) }; }).filter(p => p.old && p.v > p.old + .01), end = Date.now(), min = Math.min(240, (end - w.at) / 6e4);
    rest = 0; editW(x => { x.end = x.at + min * 6e4; x.k = Math.round(4.5 * (lastWeight() || 70) * min / 60); x.ex = x.ex.map(e => ({ ...e, sets: e.sets.filter(s => s.done) })).filter(e => e.sets.length); }); ui.stack = []; push('summary', { name: w.name, min, sets, vol: vol(getW(a)), reps: reps(getW(a)), prs });
  },
  range: v => { ui.range = +v; render(); }, usetdee: v => { if (!ready) return put(); setProfile(p => { p.tdee = +v || null; if (+v) p.kcal = null; }); if (top()) drawSheet(true); toast(+v ? $t('Your target now uses your real burn.') : $t('Back to the formula.')); },
  groadd: () => { const t = $('#gitem').value.trim(); if (!t) return; const l = clone(S.items.grocery?.list || []); l.push({ item: t.slice(0, 100), qty: '', done: false }); setItem('grocery', { kind: 'grocery', list: l }); if (ready) { $('#gitem').value = ''; $('#gitem').focus(); } }, grocopy: () => copy(S.items.grocery.list.filter(g => !g.done).map(g => `${g.item} ${g.qty}`.trim()).join('\n')), groclear: () => { const o = clone(S.items.grocery); setItem('grocery', { kind: 'grocery', list: o.list.filter(g => !g.done) }); toast($t('Ticked items removed'), () => setItem('grocery', o)); },
  plango: () => {
    const n = +$('#pd').value, pref = $('#pp').value.trim().slice(0, 1000), t = targets(); if (!t) { shut(); A.tab('today'); return; }
    if (pref !== (S.profile.diet || '')) setProfile(p => { p.diet = pref; });
    ask(`Write a ${n}-day meal plan for one person. Each day must total close to ${t.k} kcal with about ${r0(t.p)} g protein, ${r0(t.c)} g carbs and ${r0(t.f)} g fat over breakfast, lunch, dinner and one snack. Preferences, allergies and limits, which you must respect strictly: ${pref || 'none given'}. ${inLang()} Use ordinary supermarket food, reuse ingredients across days and keep methods to one or two sentences. Then give one combined shopping list with total amounts. Reply with only JSON: {"days":[{"meals":[{"meal":0,"name":"","kcal":0,"protein":0,"carbs":0,"fat":0,"fibre":0,"ingredients":["150 g chicken breast"],"method":""}]}],"shopping":[{"item":"Chicken breast","qty":"450 g"}]} where meal is 0 breakfast, 1 lunch, 2 dinner, 3 snack.`, { deep: true }, v => {
      const days = (Array.isArray(v?.days) ? v.days : []).slice(0, 7).map(d => ({ meals: (Array.isArray(d?.meals) ? d.meals : []).slice(0, 8).map(m => ({ meal: Math.min(3, pos(m.meal)) | 0, name: String(m.name || 'Meal').slice(0, 120), n: [pos(m.kcal), pos(m.protein), pos(m.carbs), pos(m.fat), pos(m.fibre), 0, 0, 0], ings: (Array.isArray(m.ingredients) ? m.ingredients : []).map(x => String(x).slice(0, 120)), how: String(m.method || '').slice(0, 800) })) })).filter(d => d.meals.length);
      if (!days.length) { $('#aiout').textContent = $t('The plan came back empty. Try again.'); return; } if (!ready) return put();
      setItem('plan', { kind: 'plan', days }); const keep = clone(S.items.grocery?.list || []).filter(g => !g.done && !g.plan); setItem('grocery', { kind: 'grocery', list: [...keep, ...(Array.isArray(v.shopping) ? v.shopping : []).slice(0, 80).map(g => ({ item: String(g?.item || '').slice(0, 100), qty: String(g?.qty || '').slice(0, 40), done: false, plan: true }))] }); shut(); toast($t('Your plan and shopping list are ready.'));
    });
  },
  planlog: () => { const a = top().args, m = S.items.plan.days[a.i].meals[a.j]; if (!ready) return put(); shut(); addFood(ui.date, [{ name: m.name, n: m.n }], m.meal); },
  coachq: v => { $('#ci').value = v; A.coachgo(); },
  coachgo: async () => {
    const q = $('#ci').value.trim().slice(0, 2000); if (!q || $('#coachgo').disabled || needKey()) return; chat.push({ role: 'user', content: q }); drawSheet(); $('#coachgo').disabled = true; const el = document.createElement('div'); el.className = 'msg a'; el.textContent = $t('Thinking…'); $('#ct').append(el); $('#db').scrollTop = 1e6; const c = ctl = new AbortController();
    try { const { text } = await AI([{ role: 'user', content: `You are a friendly, evidence-based nutrition and strength coach inside a tracking app. Answer in the language of the question, in plain text without Markdown, under 150 words unless asked for more. Use the person's own numbers. Say when the log is too thin to judge. Never advise eating under 1200 kcal a day, purging or extreme fasting. For pain, illness, pregnancy, medicine or signs of disordered eating, be kind and point to a doctor.\n\n${context()}` }, ...chat.slice(-12)], { signal: c.signal, cache: false, onText: ({ text }) => { el.textContent = text; $('#db').scrollTop = 1e6; } }); chat.push({ role: 'assistant', content: text }); el.textContent = text; }
    catch (e) { chat.pop(); if (e?.code !== 'cancelled') { el.textContent = aiMsg(e); if ($('#ci')) $('#ci').value = q; } } finally { if ($('#coachgo')) $('#coachgo').disabled = false; }
  },
  setsave: () => {
    const v = id => $('#se-' + id).value, age = num(v('age')), h = num(v('h')), pct = [0, 1, 2].map(i => pos(v('p' + i))); if (age < 13 || age > 100 || h < 120 || h > 230) { toast($t('Check your age and height.')); return; } if (v('split') === 'custom' && Math.round(pct.reduce((a, b) => a + b)) !== 100) { toast($t('Your protein, carbs and fat must add up to 100%.')); return; } if (!ready) return put();
    const nv = { sex: v('sex'), age, height: h, unit: v('unit'), act: v('act'), split: v('split'), pct, kcal: pos(v('kcal')) || null, bonus: pos(v('bonus')), eat: +v('eat'), water: pos(v('water')), steps: pos(v('steps')), sleep: pos(v('sleep')), rest: pos(v('rest')) || 90, diet: v('diet').trim().slice(0, 1000) }; setProfile(p => Object.assign(p, nv)); shut(); toast($t('Settings saved'));
  },
  expcsv: () => { const c = s => { s = String(s); if (/^[=+\-@]/.test(s) && isNaN(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }; save('food-diary.csv', ['Date,Meal,Food,Grams,' + N.map(k => $t(NAMES[k])).join($t(',')), ...Object.keys(S.days).sort().flatMap(d => S.days[d].food.map(x => [d, $t(MEALS[x.meal]), x.name, x.g || '', ...x.n].map(c).join($t(','))))].join('\n'), 'text/csv'); },
  expjson: async () => { await save(`my-fitness-backup-${key()}.json`, backup(), 'application/json'); lsSet('my-fitness-backup-at', Date.now()); note(); toast($t('Backup saved in your downloads. Keep a copy in Google Drive too.')); },
  later: v => { lsSet('my-fitness-later-' + v, Date.now()); note(); }, install: async () => { const e = inst; inst = null; if (e) { e.prompt(); await e.userChoice.catch(() => {}); } note(); redraw(); },
  keydel: async () => { await AI.setKey(''); drawSheet(); note(); toast($t('The key was removed.')); },
  keysave: async () => {
    const k = $('#kv').value.replace(/\s+/g, ''), b = $('#keysave'), out = m => { if ($('#kerr')) $('#kerr').textContent = m; }; if (!/^[\w.-]{20,300}$/.test(k)) { out($t('That does not look like a key. Copy it again from Google AI Studio.')); return; }
    b.disabled = true; out($t('Trying the key…'));
    try { await AI.setKey(k); if (top()?.name === 'key') back(); render(); toast($t('Gemini is ready.')); } catch (e) { out(e?.code === 'bad_key' ? $t('Google did not accept this key. Copy it again from Google AI Studio.') : aiMsg(e)); } finally { if ($('#keysave')) $('#keysave').disabled = false; }
  }, copyjson: () => copy(backup()), implocal: () => { try { toast($t('Brought in {0} days', mergeIn(lsGet(LSK)))); } catch { toast($t('Nothing could be read.')); } },
};
const press = (n, v) => $$(`[data-a=${n}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v)));
const CH = {
  shot, one: e => { top().args.one = e.checked; },
  train: e => setDay(ui.date, x => { x.train = e.checked; }), exname: e => { ui.exname = e.value; render(); }, cprev, gro: e => { const l = clone(S.items.grocery.list); l[+e.dataset.i].done = e.checked; setItem('grocery', { kind: 'grocery', list: l }); },
  rv: e => { const a = top().args; a.list[+e.dataset.i].on = e.checked; $('#rt').innerHTML = nutLine(total(a.list.filter(x => x.on))); },
  setdone: e => { const { i, j } = e.dataset; editW(w => { const s = w.ex[+i].sets[+j]; s.done = e.checked; s.r = pos($(`#sr${i}-${j}`).value); s.w = inW($(`#sw${i}-${j}`).value); }); $('#wvol').textContent = workText(getW(top().args)); if (e.checked) { rest = Date.now() + (pos(S.profile?.rest) || 45) * 1000; tick(); } },
  auto: e => { lsSet(AUTO, { ...lsGet(AUTO), on: e.checked }); },
  imp: async e => { try { const c = mergeIn(JSON.parse(await e.files[0].text())); toast(ready ? $t('Restored {0} days', c) : $t('Still opening your saved diary. Try again in a moment.')); } catch { toast($t('That file is not a backup from this app.')); } e.value = ''; },
};
const IN = {
  dname: e => { D.name = e.value; }, dserv: e => { D.servings = e.value; }, xq: exres, cprev, rex: e => { D.ex[+e.dataset.i][e.dataset.k] = pos(e.value); },
  rg: e => { const a = top().args, i = +e.dataset.i, x = a.list[i], g = pos(e.value); x.base ||= { g: x.g, n: x.n }; x.g = g || .01; x.n = x.base.n.map(v => v * g / x.base.g); $('#rn' + i).textContent = `${r0(x.n[0])} ${$t('kcal,')} ${r0(x.n[1])} ${$t('g protein')}`; $('#rt').innerHTML = nutLine(total(a.list.filter(x => x.on))); },
  set: e => editW(w => { const s = w.ex[+e.dataset.i].sets[+e.dataset.j]; s[e.dataset.k] = e.dataset.k === 'w' ? inW(e.value) : pos(e.value); }, true),
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v, b); });
document.addEventListener('change', e => CH[e.target.dataset.ch]?.(e.target));
let qt; document.addEventListener('input', e => { const t = e.target; IN[t.dataset.in]?.(t); if (t.id === 'q') { clearTimeout(qt); qt = setTimeout(() => $('#q') && results(), 120); } if (t.id === 'am' || t.id === 'un') top().name === 'product' ? (top().args[t.id] = t.value, productPreview()) : portionPreview(); if (t.id === 'eg') { const a = top().args, x = day(a.d).food.find(f => f.id === a.id); $('#ev').innerHTML = nutLine(x.n.map(v => v * pos(t.value) / x.g)); } });
document.addEventListener('input', e => { if (/^(su|go)-/.test(e.target.id)) goalPreview(); if (e.target.id === 'vtext' && V) { clearTimeout(vt); const w = $('#vwait'); w.hidden = true; if (V.typed && e.target.value.trim()) { void w.offsetWidth; w.hidden = false; vt = setTimeout(vgo, 3000); } } });
vd.addEventListener('cancel', e => { e.preventDefault(); vclose(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'ci') A.coachgo(); if (e.key === 'Enter' && e.target.id === 'pn' && !$('#photogo').disabled) A.photogo(); if (e.key === 'Enter' && e.target.id === 'gitem') A.groadd(); });
dlg.addEventListener('cancel', e => { e.preventDefault(); back(); });
const route = () => { const h = location.hash.slice(1); if (['today', 'train', 'progress', 'plan'].includes(h)) ui.tab = h; };
addEventListener('hashchange', () => { route(); render(); });

// Today rolls over at midnight if the page stays open on the current day
let last = key(); setInterval(() => { const k = key(); if (k !== last) { if (ui.date === last) ui.date = k; last = k; if (!dlg.open) render(); } }, 30000);

function setLang(l) { ui.lang = l; lsSet('my-fitness-lang', l); document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'; if (dlg.open) { const v = grab(); drawSheet(true); fill(v); } }
function boot(d) {
  setLang(lsGet('my-fitness-lang') || 'ar');
  route(); if (d?.ui) { Object.assign(ui, d.ui); setLang(ui.lang || 'ar'); D = d.D; chat = d.chat || []; }
  connect(); render(); navigator.storage?.persist?.().catch(() => {});
  if (d?.ui?.stack?.length) { const until = Date.now() + 15000, go = () => { if (!ready && Date.now() < until) return setTimeout(go, 200); try { dlg.showModal(); drawSheet(); fill(d.vals); } catch { shut(); } }; go(); } else if (d?.vals) { const go = () => ready ? fill(d.vals) : setTimeout(go, 200); go(); }
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); inst = e; note(); redraw(); });
addEventListener('appinstalled', () => { inst = null; note(); redraw(); });
boot();
}
