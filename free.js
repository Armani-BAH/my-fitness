// What the app needs from outside: Gemini for the AI parts, Open Food Facts for barcodes,
// IndexedDB for the diary and the browser's own downloads. Everything the person enters stays on the device,
// except what they ask Gemini about and the barcodes or product names looked up in Open Food Facts.
const PLATFORM = (() => {
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const fail = (code, message = code) => Object.assign(new Error(message), { code });

  // ---------- Gemini ----------
  const API = 'https://generativelanguage.googleapis.com/v1beta/', KEY = 'my-fitness-gemini-key', MODELS = 'my-fitness-gemini-models';
  // Each model has its own free daily limit, so when one runs out the next is tried
  const START = ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];
  const resting = {}; // model: time from which it may be tried again
  const key = () => get(KEY) || '';
  const chain = () => { const m = get(MODELS)?.list; return m?.length ? m : START; };
  const b64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(blob); });
  // Google counts a day from midnight in California
  const nextDay = () => { const [h, m] = new Date().toLocaleTimeString('en-GB', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit' }).split(':').map(Number); return Date.now() + (1440 - (h % 24) * 60 - m + 1) * 6e4; };

  async function send(path, body, k, signal, ms = 90000) {
    const c = new AbortController(), stop = () => c.abort(), t = setTimeout(stop, ms); signal?.addEventListener('abort', stop); if (signal?.aborted) stop();
    const done = () => { clearTimeout(t); signal?.removeEventListener('abort', stop); }, why = () => fail(signal?.aborted ? 'cancelled' : c.signal.aborted ? 'timeout' : 'offline');
    let r; try { r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: { 'x-goog-api-key': k, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body), signal: c.signal, referrerPolicy: 'strict-origin' }); }
    catch { done(); throw why(); }
    if (r.ok) return { r, done, why };
    const e = (await r.json().catch(() => null))?.error || {}; done(); if (signal?.aborted) throw fail('cancelled');
    const d = e.details || [], msg = String(e.message || '');
    if (r.status === 401 || r.status === 403 || d.some(x => x.reason === 'API_KEY_INVALID') || /api key/i.test(msg)) throw fail('bad_key', msg);
    if (/location is not supported/i.test(msg)) throw fail('region', msg);
    if (r.status === 429) {
      const q = d.flatMap(x => x.violations || []), wait = parseFloat(d.find(x => x.retryDelay)?.retryDelay) || 60;
      throw Object.assign(fail('rate_limited', msg), { until: q.some(x => /PerDay/i.test(x.quotaId || '') || x.quotaValue === '0') ? nextDay() : Date.now() + wait * 1000 });
    }
    throw Object.assign(fail(r.status === 404 ? 'gone' : r.status >= 500 ? 'busy' : 'bad_request', msg), { status: r.status });
  }
  // The newest Flash models this key can use, then the lighter ones, whose free limits are higher
  async function findModels(k) {
    const { r, done } = await send('models?pageSize=1000', null, k, null, 20000), v = await r.json().catch(() => ({})); done();
    const all = (v.models || []).filter(m => m.supportedGenerationMethods?.includes('generateContent')).map(m => m.name.replace('models/', '').match(/^gemini-(\d+(?:\.\d+)?)-flash(-lite)?$/)).filter(Boolean).sort((a, b) => b[1] - a[1]);
    const list = [...all.filter(m => !m[2]).slice(0, 2), ...all.filter(m => m[2]).slice(0, 2)].map(m => m[0]); if (list.length) set(MODELS, { at: Date.now(), list });
  }
  const textOf = v => (v?.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
  function finish(text, v) {
    const why = v?.candidates?.[0]?.finishReason; if (text && (!why || why === 'STOP')) return text;
    throw fail(why === 'MAX_TOKENS' ? 'invalid_json' : v?.promptFeedback?.blockReason || /SAFETY|BLOCK|PROHIBITED|SPII/.test(why || '') ? 'blocked' : 'empty', why);
  }
  async function readStream({ r, done, why }, onText) {
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', v = null;
    try {
      for (;;) {
        const { value, done: end } = await rd.read(); buf += end ? '\n' : dec.decode(value, { stream: true });
        const lines = buf.split(/\r?\n/); buf = lines.pop();
        for (const l of lines) if (l.startsWith('data:')) { let x; try { x = JSON.parse(l.slice(5)); } catch { continue; } const t = textOf(x); if (x.candidates?.[0]?.finishReason || x.promptFeedback) v = x; if (t) { text += t; onText({ text }); } }
        if (end) break;
      }
    } catch { throw why(); } finally { done(); }
    if (!v) throw fail('offline'); return finish(text, v);
  }
  // Asks the models in order. An answer that is slow to come does not hold the person up: after a wait the next model
  // is asked as well, and the first good answer wins.
  function run(contents, { json, signal, onText, deep, wait }, k = key()) {
    if (!k) return Promise.reject(fail('no_key'));
    const all = chain(), list = all.filter(m => !(resting[m] > Date.now())), soonest = () => Object.assign(fail('rate_limited'), { until: Math.min(...all.map(m => resting[m] || Infinity)) });
    if (!list.length) return Promise.reject(soonest());
    const ask = async (m, sig, thinking) => {
      const body = { contents, generationConfig: { ...(json ? { responseMimeType: 'application/json' } : {}), ...(thinking ? { thinkingConfig: { thinkingLevel: 'LOW' } } : {}) } };
      try {
        const x = await send(`models/${m}:${onText ? 'streamGenerateContent?alt=sse' : 'generateContent'}`, body, k, sig);
        if (onText) return await readStream(x, onText);
        let v; try { v = await x.r.json(); } catch { throw x.why(); } finally { x.done(); }
        return finish(textOf(v), v);
      } catch (e) { if (e.code === 'bad_request' && thinking && /think/i.test(e.message)) return ask(m, sig, false); throw e; }
    };
    return new Promise((ok, no) => {
      let i = 0, live = 0, last = null, over = false, t; const open = [];
      const stop = () => open.forEach(c => c.abort()), end = (f, v) => { if (over) return; over = true; clearTimeout(t); signal?.removeEventListener('abort', cancel); stop(); f(v); }, cancel = () => end(no, fail('cancelled'));
      const next = () => {
        clearTimeout(t); if (over || i >= list.length) return; const m = list[i++], c = new AbortController(); open.push(c); live++;
        ask(m, c.signal, !deep).then(v => end(ok, v), e => {
          live--; if (over) return;
          if (e.code === 'rate_limited') resting[m] = e.until; else if (e.code === 'gone') set(MODELS, null); else if (!['busy', 'empty', 'timeout'].includes(e.code)) return end(no, e);
          if (last?.code !== 'rate_limited') last = e;
          if (i < list.length) next(); else if (!live) end(no, last.code === 'rate_limited' ? soonest() : last);
        });
        // Text that is already appearing on screen is not raced
        if (!onText && i < list.length) t = setTimeout(next, wait || (deep ? 25000 : 7000));
      };
      if (signal?.aborted) return cancel(); signal?.addEventListener('abort', cancel); next();
    });
  }
  const AI = async (messages, o = {}) => ({ text: await run(messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })), o) });
  AI.json = async (prompt, o = {}) => {
    const parts = [...await Promise.all((o.images || []).map(async b => ({ inlineData: { mimeType: b.type || 'image/jpeg', data: await b64(b) } }))), { text: prompt }];
    const t = (await run([{ role: 'user', parts }], { signal: o.signal, json: true, deep: o.deep, wait: o.wait })).replace(/^\s*```(?:json)?|```\s*$/g, '');
    try { return JSON.parse(t); } catch { throw fail('invalid_json'); }
  };
  AI.limits = async () => ({ images: true });
  AI.hasKey = () => !!key();
  // Tries the key with one tiny question before keeping it
  AI.setKey = async k => {
    if (!k) { set(KEY, null); set(MODELS, null); return; }
    await findModels(k); for (const m in resting) delete resting[m];
    await run([{ role: 'user', parts: [{ text: 'Reply with the word OK.' }] }], {}, k); set(KEY, k);
  };
  if (key() && Date.now() - (get(MODELS)?.at || 0) > 7 * 864e5) findModels(key()).catch(() => {});

  // ---------- diary on this device ----------
  async function openDB() {
    navigator.storage?.persist?.().catch(() => {}); // asks the browser not to clear the diary when space runs low
    const idb = await new Promise((ok, no) => { const r = indexedDB.open('my-fitness', 1); r.onupgradeneeded = () => r.result.createObjectStore('docs'); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => no(r.error); });
    const ch = window.BroadcastChannel ? new BroadcastChannel('my-fitness') : null, subs = [];
    const change = (type, id, v) => ({ type, doc: { id, data: () => v } }), snap = l => ({ docChanges: () => l, metadata: { fromCache: false } });
    // The app can be open twice, installed and in a tab, so each copy hears about the other's changes
    if (ch) ch.onmessage = ({ data: d }) => subs.forEach(s => s.path === d.path && s.cb(snap([change(d.v === null ? 'removed' : 'modified', d.id, d.v)])));
    const write = (path, id, v) => new Promise((ok, no) => { const t = idb.transaction('docs', 'readwrite'), s = t.objectStore('docs'), k = path + '|' + id; v === null ? s.delete(k) : s.put(v, k); t.oncomplete = () => { ch?.postMessage({ path, id, v }); ok(); }; t.onerror = t.onabort = () => no(t.error?.name === 'QuotaExceededError' ? fail('quota_exceeded') : t.error); });
    return { collection: path => ({
      doc: id => ({ set: v => write(path, id, v), delete: () => write(path, id, null) }),
      onSnapshot(cb, no) {
        const s = idb.transaction('docs').objectStore('docs'), l = [], r = s.openCursor(IDBKeyRange.bound(path + '|', path + '|\uffff'));
        r.onsuccess = () => { const c = r.result; if (c) { l.push(change('added', c.key.slice(path.length + 1), c.value)); c.continue(); } else { subs.push({ path, cb }); cb(snap(l)); } }; r.onerror = () => no?.(r.error);
      },
    }) };
  }
  function saveFile({ filename, data }) { const a = document.createElement('a'), u = URL.createObjectURL(data); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }

  const parts = { sample: async () => AI, user: async () => ({ id: async () => 'me' }), db: openDB, downloads: async () => ({ save: async f => saveFile(f) }) };
  return { use: n => parts[n] ? parts[n]() : Promise.resolve(null) };
})();

// ---------- Open Food Facts ----------
const OFF = (() => {
  const BASE = 'https://world.openfoodfacts.org/', FIELDS = 'code,product_name,product_name_ar,product_name_en,brands,quantity,product_quantity,product_quantity_unit,serving_size,serving_quantity,nutriments,ingredients_text,ingredients_text_ar,ingredients_text_en,allergens_tags,additives_tags,categories_tags';
  const n = v => { const x = parseFloat(v); return x > 0 ? x : 0; };
  async function load(url, signal) {
    const c = new AbortController(), stop = () => c.abort(), t = setTimeout(stop, 12000); signal?.addEventListener('abort', stop);
    try { const r = await fetch(url, { signal: c.signal, referrerPolicy: 'no-referrer' }); if (r.status === 404) return null; if (!r.ok) throw Object.assign(new Error('off'), { status: r.status }); return await r.json(); } finally { clearTimeout(t); signal?.removeEventListener('abort', stop); }
  }
  // Turns a product into the shape the app uses for a product read from a photo
  function read(p, lang) {
    if (!p) return null; const m = p.nutriments || {}, g = k => n(m[k + '_100g']), name = (lang === 'ar' && p.product_name_ar) || p.product_name_en || p.product_name || p.product_name_ar || '', brand = String(p.brands || '').split(',')[0].trim();
    const liquid = /^(ml|l|cl)$/i.test(p.product_quantity_unit || '') || /\d\s*(ml|cl|l|litres?)\b/i.test(p.quantity || '') || (p.categories_tags || []).includes('en:beverages') && !/\d\s*k?g\b/i.test(p.quantity || '');
    const ing = (lang === 'ar' && p.ingredients_text_ar) || p.ingredients_text_en || p.ingredients_text || p.ingredients_text_ar || '', kcal = g('energy-kcal') || g('energy') / 4.184;
    const tag = x => String(x).replace(/^\w\w:/, '').replace(/-/g, ' ');
    return {
      code: String(p.code || ''), name: (brand && !name.toLowerCase().includes(brand.toLowerCase()) ? brand + ' ' : '') + name, net_grams: n(p.product_quantity), liquid, portion: String(p.serving_size || ''), portion_grams: n(p.serving_quantity),
      // Commas inside brackets belong to one ingredient
      ingredients: ing.replace(/[_*]/g, '').split(/[,،;](?![^(\[]*[)\]])/).map(x => x.trim()).filter(Boolean), allergens: (p.allergens_tags || []).map(tag), additives: (p.additives_tags || []).map(x => tag(x).toUpperCase()), explain: [],
      label: kcal || g('proteins') || g('carbohydrates') || g('fat') ? { per_grams: 100, kcal, protein: g('proteins'), carbs: g('carbohydrates'), fat: g('fat'), fibre: g('fiber'), sugar: g('sugars'), satfat: g('saturated-fat'), sodium_mg: (g('sodium') || g('salt') / 2.5) * 1000 } : null,
      url: 'https://world.openfoodfacts.org/product/' + encodeURIComponent(p.code || ''),
    };
  }
  return {
    byCode: async (code, lang, signal) => read((await load(`${BASE}api/v2/product/${code}?fields=${FIELDS}&app_name=my-fitness`, signal))?.product, lang),
    // The search wants every word to match, so the weight is left out. It is often busy, so it gets a second try.
    search: async (q, lang, signal) => { q = q.replace(/[\d.,٫]+\s*(?:كيلوغرام|كيلو|غرام|جرام|لتر|مل|غم|جم|غ|kg|grams?|gm?|ml|cl|litres?|liters?|l)(?![\p{L}\d])/giu, ' ').replace(/\s+/g, ' ').trim() || q; const go = () => find(q, lang, signal); return go().catch(async e => { if (e.status !== 503 || signal?.aborted) throw e; await new Promise(r => setTimeout(r, 1500)); return go(); }); },
  };
  async function find(q, lang, signal) { return ((await load(`${BASE}cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=10&fields=${FIELDS}&app_name=my-fitness`, signal))?.products || []).map(p => read(p, lang)).filter(p => p?.label && p.name).slice(0, 8); }
})();
if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
