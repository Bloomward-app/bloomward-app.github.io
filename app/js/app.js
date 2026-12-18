{
// ---------- Daten ----------
// Gewichtung jeder Tätigkeit (gleiche Reihenfolge wie acts in i18n.js)
const W = ['kre2 ruh1','kre2 ver1','kre2 ler1','kre1 mei2','kre1 ver1 hel1','kre2 ord1','ver2','ver1 fue1 ord1','ver2 ruh1','hel2 ver1','hel2 fue1','hel1 ler1 fue1','hel1 ruh2','ler2','ler2 mei1','ler1 mei2','ler2 ver1','mei2 abe1','mei2 ord1','mei2','fre2 abe2','fre2 fue1','abe2 fre1','abe2 ler1','abe2','fue2 ver1','fue2','fue2 hel1','fue1 fre1 hel1','ord2','ord2','ord2 ruh1','ruh2 abe1','ruh2','ruh2 fre1','fre1 ler1 mei1','ver1 kre1 hel1','hel2 fue1','fre2','ord2 mei1'];
const A = W.map((w, i) => ({ id: 'a' + i, i, w: Object.fromEntries(w.split(' ').map(x => [x.slice(0, 3), +x[3]])) }));
// Zu welchem Antreiber gehört welche Aussage (gleiche Reihenfolge wie vals)
const VK = ['kre','ver','hel','ler','mei','fre','abe','fue','ord','ruh','kre','ver','hel','ler','mei','fre','abe','fue','ord','ruh'];
const V = VK.map((k, i) => ({ id: 'v' + i, i, k }));
const K = ['kre','ver','hel','ler','mei','fre','abe','fue','ord','ruh'];
const LANGS = Object.keys(I18N);

// ---------- Native Brücke (Capacitor), mit Web-Fallback ----------
const Cap = window.capacitorExports?.Capacitor;
const native = !!Cap?.isNativePlatform?.();
const Pref = window.capacitorPreferences?.Preferences;
const ShareP = window.capacitorShare?.Share;
const LN = window.capacitorLocalNotifications?.LocalNotifications;
const SB = window.capacitorStatusBar?.StatusBar;

const KEY = 'lebenskompass-v1', OLD_HKEY = 'lebenskompass-history';
const Store = {
  async get(k) {
    try { if (native && Pref) return (await Pref.get({ key: k })).value; return localStorage.getItem(k); } catch (e) { return null; }
  },
  async del(k) {
    try { if (native && Pref) await Pref.remove({ key: k }); else localStorage.removeItem(k); } catch (e) {}
  },
  async set(k, v) {
    try { if (native && Pref) await Pref.set({ key: k, value: v }); else localStorage.setItem(k, v); } catch (e) {}
  }
};

// ---------- Zustand ----------
const fresh = () => ({ r: {}, v: {}, step: 0, lang: null, j: ['', '', ''], rem: { on: false, day: 1, time: '18:00' } });
let S = fresh(), T = I18N.de;
// Läuft die Web-Version auf der Website (nicht in der iPhone-App)?
const onSite = !native && /\/app\/(index\.html)?$/.test(location.pathname);
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const save = () => Store.set(KEY, JSON.stringify(S));
const marked = () => Object.values(S.r).filter(x => x > 0).length;
const answered = () => Object.keys(S.v).length;
const drv = k => ({ k, ...T.drivers[k] });

function pickLang() {
  if (S.lang && I18N[S.lang]) return S.lang;
  for (const l of navigator.languages || [navigator.language || 'en']) {
    const c = String(l).slice(0, 2).toLowerCase();
    if (I18N[c]) return c;
  }
  return 'en';
}

// ---------- Auswertung ----------
function scoreMap() {
  const hasA = marked() > 0, out = {};
  for (const k of K) {
    let num = 0, den = 0;
    for (const a of A) { const w = a.w[k] || 0; if (w) { den += 2 * w; num += (S.r[a.id] || 0) * w; } }
    const act = den ? num / den : 0;
    const vs = V.filter(v => v.k === k && S.v[v.id]).map(v => (S.v[v.id] - 1) / 4);
    const val = vs.length ? vs.reduce((x, y) => x + y, 0) / vs.length : null;
    out[k] = val == null ? act : hasA ? .55 * act + .45 * val : val;
  }
  return out;
}
function rank(sc) {
  const max = Math.max(...Object.values(sc));
  return K.map(k => ({ ...drv(k), sc: sc[k], rel: max > 0 ? sc[k] / max : 0 })).sort((a, b) => b.sc - a.sc);
}

// ---------- Darstellung ----------
function renderStatic() {
  document.documentElement.lang = S.lang;
  document.title = `${T.ui.appName} – ${T.ui.h1}`;
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T.ui[e.dataset.t]; });
  T.ui.tabs.forEach((t, i) => { $('t' + i).firstChild.textContent = t; });
  $('lang').innerHTML = LANGS.map(l => `<option value="${l}"${l === S.lang ? ' selected' : ''}>${I18N[l].name}</option>`).join('');
  $('cmp').setAttribute('aria-label', T.ui.compassH);
  // Nur in der Web-Version auf der Website: Links zu Startseite, Datenschutz, Impressum
  if (onSite) {
    const f = $('sitelinks'); f.hidden = false;
    const home = { de: 'index.html', en: 'en.html', es: 'es.html', fr: 'fr.html' }[S.lang] || 'index.html';
    try { localStorage.setItem('lebenskompass-site-lang', S.lang); } catch (e) {}
    f.innerHTML = `<a href="../${home}">${T.ui.site}</a><a href="../datenschutz.html">${T.ui.privacy}</a><a href="../impressum.html">${T.ui.imprint}</a>`;
  }
}

const lbl = s => [T.ui.tap, T.ui.like, T.ui.love][s];
function renderActs() {
  $('acts').innerHTML = A.map(a => { const s = S.r[a.id] || 0; return `<button id="${a.id}" class="s${s}" aria-pressed="${s > 0}"><span>${T.acts[a.i]}</span><small>${lbl(s)}</small></button>`; }).join('');
}
function renderVals() {
  $('vals').innerHTML = V.map(v => `<li><span>${T.vals[v.i]}</span><div class="scale" role="group" aria-label="${esc(T.vals[v.i])}">${[1, 2, 3, 4, 5].map(n => `<button id="${v.id}-${n}" data-v="${v.id}" data-n="${n}" class="${S.v[v.id] === n ? 'on' : ''}" aria-pressed="${S.v[v.id] === n}">${n}</button>`).join('')}</div></li>`).join('');
}

function drawCompass() {
  const svg = $('cmp'), W2 = svg.clientWidth || 320, c = W2 / 2, R = Math.max(40, c - 92), r0 = 14;
  const sc = scoreMap(), r = rank(sc), any = r[0].sc > 0;
  const rel = Object.fromEntries(r.map(d => [d.k, d.rel]));
  const top = new Set(r.slice(0, 3).filter(d => d.sc > 0).map(d => d.k));
  const p = (ang, rad) => [c + Math.cos(ang) * rad, c + Math.sin(ang) * rad];
  let g = '';
  for (const f of [.33, .66, 1]) g += `<circle cx="${c}" cy="${c}" r="${r0 + (R - r0) * f}" fill="none" stroke="rgba(255,255,255,.13)"/>`;
  K.forEach((k, i) => {
    const a = (i / K.length) * 2 * Math.PI - Math.PI / 2, len = r0 + (R - r0) * (any ? Math.max(.06, rel[k]) : .06), hw = .27, hi = top.has(k);
    const [x0, y0] = p(a, r0 * .4), [x1, y1] = p(a - hw, len * .55), [x2, y2] = p(a, len), [x3, y3] = p(a + hw, len * .55);
    g += `<line x1="${p(a, r0)[0]}" y1="${p(a, r0)[1]}" x2="${p(a, R)[0]}" y2="${p(a, R)[1]}" stroke="rgba(255,255,255,.08)"/>`;
    g += `<path d="M${x0},${y0} Q${x1},${y1} ${x2},${y2} Q${x3},${y3} ${x0},${y0}Z" fill="${hi ? '#ffc83a' : '#ff5b4d'}" opacity="${hi ? 1 : .85}"/>`;
    const [lx, ly] = p(a, R + 12), cs = Math.cos(a), anc = Math.abs(cs) < .25 ? 'middle' : cs > 0 ? 'start' : 'end', dy = Math.sin(a) > .5 ? 12 : Math.sin(a) < -.5 ? -2 : 5;
    g += `<text x="${lx}" y="${ly + dy}" text-anchor="${anc}" font-size="13" font-family="Figtree,system-ui,sans-serif" font-weight="${hi ? 700 : 400}" fill="${hi ? '#ffc83a' : '#e9d9ec'}">${T.drivers[k].s}</text>`;
  });
  g += `<circle cx="${c}" cy="${c}" r="${r0 * .55}" fill="#fbeef2"/>`;
  svg.setAttribute('viewBox', `0 0 ${W2} ${W2}`);
  svg.innerHTML = g;
  const lead = r.filter(d => d.sc > 0).slice(0, 3);
  $('lead').innerHTML = lead.length ? lead.map(d => `<li class="hi">${d.s}</li>`).join('') : `<li>${T.ui.compassEmpty}</li>`;
}

function counts() {
  const m = marked(), n = answered();
  $('ac').textContent = T.ui.marked(m);
  $('vc').textContent = T.ui.answered(n, V.length);
  $('c0').textContent = m ? `(${m})` : '';
  $('c1').textContent = n ? `(${n}/${V.length})` : '';
}

function weekdays() {
  // Montag zuerst; Wert = JS-Wochentag (0 = Sonntag)
  const f = new Intl.DateTimeFormat(S.lang, { weekday: 'long' });
  return [1, 2, 3, 4, 5, 6, 0].map(d => [d, f.format(new Date(2024, 0, 7 + d))]);
}

function renderRes() {
  const u = T.ui, m = marked(), n = answered();
  if (!m && !n) { $('res').innerHTML = `<p class="intro">${u.resEmpty}</p><div class="row"><button class="btn" data-go="0">${u.start}</button></div>`; return; }
  const r = rank(scoreMap()), [a, b, c] = r, t3 = r.slice(0, 3);
  const fav = A.filter(x => S.r[x.id] === 2).map(x => T.acts[x.i]);
  const likes = A.filter(x => S.r[x.id] === 1).map(x => T.acts[x.i]);
  const tryA = A.filter(x => !S.r[x.id]).map(x => ({ t: T.acts[x.i], f: t3.reduce((s, d, i) => s + (x.w[d.k] || 0) * (3 - i), 0) })).filter(x => x.f > 0).sort((x, y) => y.f - x.f).slice(0, 6).map(x => x.t);
  const qs = u.q(a.s, b.s);
  $('res').innerHTML = `
  <p class="formula">${u.formula(a, b, c)}</p>
  ${m < 8 || n < 10 ? `<p class="hint">${u.thin(V.length)}</p>` : ''}
  <div class="top">${t3.map((d, i) => `<article><div class="medal">${i + 1}</div><h3>${d.n}</h3><p>${d.d}</p>
    <div class="det"><div><b>${u.bloom}</b><ul>${d.id.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div><b>${u.watch}</b>${d.sh}</div>
    <div><b>${u.step}</b>${d.st}</div></div></article>`).join('')}</div>
  <h3 class="sub">${u.allH}</h3>
  <div class="bars">${bars(r)}</div>
  ${coffeeBox()}
  ${fav.length || likes.length ? `<h3 class="sub">${u.nowH}</h3><div class="chips">${fav.concat(likes).map(x => `<span>${x}</span>`).join('')}</div><p class="ok">${u.nowNote}</p>` : ''}
  ${tryA.length ? `<h3 class="sub">${u.tryH}</h3><div class="chips try">${tryA.map(x => `<span>${x}</span>`).join('')}</div><p class="ok">${u.tryNote}</p>` : ''}
  <h3 class="sub">${u.qH}</h3>
  <div class="qs">${qs.map((q, i) => `<label for="j${i}">${q}<textarea id="j${i}" data-j="${i}" placeholder="${esc(u.jph)}">${esc(S.j[i] || '')}</textarea></label>`).join('')}</div>
  <div class="rem"><h3>${u.remH}</h3><p>${u.remP}</p>
    <div class="row">
      <label for="rday">${u.remDay}<select id="rday">${weekdays().map(([d, nm]) => `<option value="${d}"${d === S.rem.day ? ' selected' : ''}>${nm}</option>`).join('')}</select></label>
      <label for="rtime">${u.remTime}<input id="rtime" type="time" value="${esc(S.rem.time)}"></label>
      <button class="btn${S.rem.on ? ' ghost' : ''}" id="rbtn">${S.rem.on ? u.remOff : u.remOn}</button>
    </div>
    <p class="ok" id="rmsg" aria-live="polite">${S.rem.on ? u.remActive : native ? '' : u.remWeb}</p></div>
  <div class="row"><button class="btn coral" id="share">${u.share}</button><span class="ok" id="cmsg" aria-live="polite"></span><button class="btn ghost" id="reset">${u.reset}</button></div>
  <p class="note">${u.note}</p>`;
}
const bars = r => r.map((d, i) => `<div class="bar${i < 3 ? ' hi' : ''}"><span>${d.s}</span><div><i style="width:${Math.round(Math.max(2, d.rel * 100))}%"></i></div></div>`).join('');

function summary() {
  const u = T.ui, r = rank(scoreMap()), t = r.slice(0, 3);
  const fav = A.filter(x => S.r[x.id] === 2).map(x => T.acts[x.i]);
  return [u.appName, '', u.formula(t[0], t[1], t[2]), '',
    ...t.map((d, i) => `${i + 1}. ${d.n}\n${d.d}\n${u.step}: ${d.st}\n`),
    `${u.order}: ${r.map(d => d.s).join(' › ')}`,
    fav.length ? `\n${u.love}: ${fav.join(', ')}` : ''].join('\n');
}

function go(s) {
  S.step = s;
  [0, 1, 2].forEach(i => { $('s' + i).hidden = i !== s; $('t' + i).setAttribute('aria-current', i === s); });
  if (s === 2) { renderRes(); if (marked() || answered()) countOnce('ergebnis-angezeigt', 'Ergebnis angezeigt'); }
  save();
}
function refresh() { counts(); drawCompass(); save(); }
function renderAll() { T = I18N[S.lang]; renderStatic(); renderActs(); renderVals(); refresh(); go(S.step); }

// ---------- Website: Kaffee-Banner und anonyme Zählung (nur Web-Version, nie in der iPhone-App) ----------
function siteReady() {
  const C = window.SITE;
  return !!(onSite && C && C.name && C.street && C.city && C.email && /^https:\/\//i.test(C.coffee || ''));
}
function coffeeBox() {
  if (!siteReady()) return '';
  const u = T.ui;
  return `<div class="coffee"><h3>${u.coffeeH}</h3><p>${u.coffeeP}</p><a class="btn" id="coffeeBtn" href="${esc(window.SITE.coffee)}" target="_blank" rel="noopener">${u.coffeeBtn}</a></div>`;
}
function count(path, title) { try { window.goatcounter?.count?.({ path, title, event: true }); } catch (e) {} }
const counted = {};
function countOnce(path, title) { if (!counted[path] && window.goatcounter?.count) { counted[path] = 1; count(path, title); } }
function loadSite() {
  if (!onSite) return;
  const s = document.createElement('script');
  s.src = '../config.js';
  s.onload = () => {
    const code = window.SITE?.counter;
    if (/^[a-z0-9-]{2,40}$/.test(code || '')) {
      const g = document.createElement('script');
      g.async = true; g.src = 'https://gc.zgo.at/count.js';
      g.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
      g.onload = () => { if (S.step === 2 && (marked() || answered())) countOnce('ergebnis-angezeigt', 'Ergebnis angezeigt'); };
      document.head.appendChild(g);
    }
    if (S.step === 2) renderRes();
  };
  document.head.appendChild(s);
}

// ---------- Erinnerung (nur in der App) ----------
async function schedule() {
  if (!native || !LN) return;
  try {
    await LN.cancel({ notifications: [{ id: 1 }] });
    if (!S.rem.on) return;
    const [h, m] = S.rem.time.split(':').map(Number), top = rank(scoreMap())[0];
    await LN.schedule({ notifications: [{ id: 1, title: T.ui.notifTitle, body: top.sc > 0 ? top.st : T.ui.remP, schedule: { on: { weekday: S.rem.day + 1, hour: h || 0, minute: m || 0 }, allowWhileIdle: true } }] });
  } catch (e) {}
}
async function toggleRem() {
  const msg = $('rmsg');
  if (!native || !LN) { msg.textContent = T.ui.remWeb; return; }
  if (!S.rem.on) {
    let p = await LN.checkPermissions().catch(() => ({}));
    if (p.display !== 'granted') p = await LN.requestPermissions().catch(() => ({}));
    if (p.display !== 'granted') { msg.textContent = T.ui.remDenied; return; }
  }
  S.rem.on = !S.rem.on; save(); await schedule(); renderRes();
}

// ---------- Ereignisse ----------
$('acts').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const s = ((S.r[b.id] || 0) + 1) % 3;
  if (s) S.r[b.id] = s; else delete S.r[b.id];
  b.className = 's' + s; b.setAttribute('aria-pressed', s > 0); b.querySelector('small').textContent = lbl(s);
  refresh();
});
$('vals').addEventListener('click', e => {
  const b = e.target.closest('button[data-v]'); if (!b) return;
  const id = b.dataset.v, n = +b.dataset.n;
  if (S.v[id] === n) delete S.v[id]; else S.v[id] = n;
  b.parentNode.querySelectorAll('button').forEach(x => { const on = S.v[id] === +x.dataset.n; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  refresh();
});
$('lang').addEventListener('change', e => { S.lang = e.target.value; renderAll(); if (S.rem.on) schedule(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.j != null) { S.j[+t.dataset.j] = t.value; save(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'rday') { S.rem.day = +e.target.value; save(); schedule(); }
  if (e.target.id === 'rtime' && e.target.value) { S.rem.time = e.target.value; save(); schedule(); }
});
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-s],[data-go],button,a#coffeeBtn');
  if (!t) return;
  if (t.dataset.s != null || t.dataset.go != null) {
    go(+(t.dataset.s ?? t.dataset.go));
    if (t.dataset.go != null) scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (t.id === 'coffeeBtn') { count('kaffee-geklickt', 'Kaffee geklickt'); return; }
  if (t.id === 'rbtn') return toggleRem();
  if (t.id === 'share') {
    const text = summary(), msg = $('cmsg');
    try {
      if (native && ShareP) await ShareP.share({ title: T.ui.appName, text });
      else if (navigator.share) await navigator.share({ title: T.ui.appName, text });
      else throw 0;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      navigator.clipboard.writeText(text).then(() => msg.textContent = T.ui.copied, () => msg.textContent = T.ui.shareFail);
    }
    return;
  }
  if (t.id === 'reset') {
    if (t.dataset.sure) { const keep = { lang: S.lang, rem: S.rem }; S = { ...fresh(), ...keep }; renderAll(); go(0); }
    else { t.dataset.sure = 1; t.textContent = T.ui.resetSure; }
  }
});

// ---------- Start ----------
async function boot(d) {
  if (d && d.S) S = { ...fresh(), ...d.S };
  else {
    try { const x = JSON.parse(await Store.get(KEY)); if (x && x.r) S = { ...fresh(), ...x }; } catch (e) {}
  }
  Store.del(OLD_HKEY); // früherer Verlauf wird nicht mehr gespeichert
  if (S.step > 2) S.step = 2;
  S.lang = pickLang();
  renderAll();
  loadSite();
  const ro = new ResizeObserver(drawCompass); ro.observe($('cmp'));
  if (native) { SB?.setStyle({ style: 'LIGHT' }).catch(() => {}); if (S.rem.on) schedule(); }
}
boot({});
}
