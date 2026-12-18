{
// ---------- Texte der Website ----------
const T = {
  de: {
    name: 'Lebenskompass', lang: 'Sprache',
    heroH: 'Finde heraus, was dich wirklich antreibt',
    heroP: 'Der Lebenskompass zeigt dir in zehn Minuten, welche Tätigkeiten dich erfüllen und was deinem Leben Sinn gibt. Kostenlos, ohne Anmeldung, ganz privat.',
    ctaWeb: 'Test im Browser starten', ctaStore: 'Im App Store laden', soon: 'Bald auch als iPhone-App',
    howH: 'So funktioniert’s', howP: 'Drei Schritte, etwa zehn Minuten – und am Ende ein Kompass, der zu dir gehört.',
    steps: [['Tätigkeiten markieren', 'Tippe an, was dir Energie gibt – von Musik machen bis Wandern.'], ['Werte einschätzen', 'Bewerte 20 kurze Aussagen nach Bauchgefühl.'], ['Kompass ansehen', 'Deine drei stärksten Antreiber, mit Ideen und einem kleinen Schritt für diese Woche.']],
    drvH: 'Zehn Antreiber, ein Kompass', drvP: 'Jeder Mensch hat eine eigene Mischung. Welche ist deine?',
    privH: 'Deine Antworten gehören dir', privP: 'Alles, was du eingibst, bleibt auf deinem Gerät. Es gibt nichts, was wir über dich wissen könnten.',
    privL: ['Kein Konto', 'Keine Werbung', 'Kein Tracking, keine Cookies', 'Funktioniert auch offline'],
    privC: 'Keine Cookies, nur eine anonyme Besucherzählung',
    coffeeH: 'Hat dir der Lebenskompass geholfen?', coffeeP: 'Die App ist kostenlos und bleibt es. Wenn sie dir etwas gebracht hat, kannst du mir einen Kaffee spendieren.', coffeeBtn: 'Kaffee spendieren',
    privacy: 'Datenschutz', imprint: 'Impressum', contact: 'Kontakt', home: 'Startseite',
    note: 'Der Lebenskompass ist ein Werkzeug zur Selbstreflexion, kein psychologischer Test.',
    desc: 'Finde in zehn Minuten heraus, welche Tätigkeiten dich erfüllen und was dich antreibt. Kostenlos, ohne Anmeldung, privat.'
  },
  en: {
    name: 'Life Compass', lang: 'Language',
    heroH: 'Find out what really drives you',
    heroP: 'Life Compass shows you in ten minutes which activities fulfil you and what gives your life meaning. Free, no sign-up, completely private.',
    ctaWeb: 'Start the test in your browser', ctaStore: 'Download on the App Store', soon: 'Coming soon to iPhone',
    howH: 'How it works', howP: 'Three steps, about ten minutes – and at the end a compass that is yours.',
    steps: [['Mark activities', 'Tap what gives you energy – from making music to hiking.'], ['Rate your values', 'Answer 20 short statements from your gut.'], ['See your compass', 'Your three strongest drivers, with ideas and one small step for this week.']],
    drvH: 'Ten drivers, one compass', drvP: 'Everyone has their own mix. What’s yours?',
    privH: 'Your answers belong to you', privP: 'Everything you enter stays on your device. There is nothing we could know about you.',
    privL: ['No account', 'No ads', 'No tracking, no cookies', 'Works offline too'],
    privC: 'No cookies, just an anonymous visitor count',
    coffeeH: 'Did Life Compass help you?', coffeeP: 'The app is free and will stay free. If it gave you something, you can buy me a coffee.', coffeeBtn: 'Buy me a coffee',
    privacy: 'Privacy', imprint: 'Legal notice', contact: 'Contact', home: 'Home',
    note: 'Life Compass is a tool for self-reflection, not a psychological test.',
    desc: 'Find out in ten minutes which activities fulfil you and what drives you. Free, no sign-up, private.'
  },
  es: {
    name: 'Brújula vital', lang: 'Idioma',
    heroH: 'Descubre qué te mueve de verdad',
    heroP: 'Brújula vital te muestra en diez minutos qué actividades te llenan y qué da sentido a tu vida. Gratis, sin registro y totalmente privado.',
    ctaWeb: 'Empezar el test en el navegador', ctaStore: 'Descargar en el App Store', soon: 'Pronto también para iPhone',
    howH: 'Cómo funciona', howP: 'Tres pasos, unos diez minutos y, al final, una brújula que es solo tuya.',
    steps: [['Marca actividades', 'Toca lo que te da energía, desde hacer música hasta caminar.'], ['Valora tus valores', 'Responde a 20 frases breves con la intuición.'], ['Mira tu brújula', 'Tus tres motores más fuertes, con ideas y un pequeño paso para esta semana.']],
    drvH: 'Diez motores, una brújula', drvP: 'Cada persona tiene su propia mezcla. ¿Cuál es la tuya?',
    privH: 'Tus respuestas son tuyas', privP: 'Todo lo que introduces se queda en tu dispositivo. No hay nada que podamos saber de ti.',
    privL: ['Sin cuenta', 'Sin anuncios', 'Sin seguimiento ni cookies', 'Funciona también sin conexión'],
    privC: 'Sin cookies, solo un recuento anónimo de visitas',
    coffeeH: '¿Te ha ayudado Brújula vital?', coffeeP: 'La app es gratuita y lo seguirá siendo. Si te ha aportado algo, puedes invitarme a un café.', coffeeBtn: 'Invítame a un café',
    privacy: 'Privacidad', imprint: 'Aviso legal', contact: 'Contacto', home: 'Inicio',
    note: 'Brújula vital es una herramienta de autorreflexión, no un test psicológico.',
    desc: 'Descubre en diez minutos qué actividades te llenan y qué te mueve. Gratis, sin registro, privado.'
  },
  fr: {
    name: 'Boussole de vie', lang: 'Langue',
    heroH: 'Découvre ce qui te fait vraiment avancer',
    heroP: 'Boussole de vie te montre en dix minutes quelles activités te nourrissent et ce qui donne du sens à ta vie. Gratuit, sans inscription, en toute confidentialité.',
    ctaWeb: 'Commencer le test dans le navigateur', ctaStore: 'Télécharger dans l’App Store', soon: 'Bientôt aussi sur iPhone',
    howH: 'Comment ça marche', howP: 'Trois étapes, environ dix minutes – et à la fin, une boussole qui t’appartient.',
    steps: [['Coche des activités', 'Touche ce qui te donne de l’énergie – de la musique à la randonnée.'], ['Évalue tes valeurs', 'Réponds à 20 phrases courtes en suivant ton instinct.'], ['Découvre ta boussole', 'Tes trois moteurs les plus forts, avec des idées et un petit pas pour cette semaine.']],
    drvH: 'Dix moteurs, une boussole', drvP: 'Chacun a son propre mélange. Quel est le tien\u00a0?',
    privH: 'Tes réponses t’appartiennent', privP: 'Tout ce que tu saisis reste sur ton appareil. Il n’y a rien que nous puissions savoir de toi.',
    privL: ['Pas de compte', 'Pas de pub', 'Pas de suivi, pas de cookies', 'Fonctionne aussi hors ligne'],
    privC: 'Pas de cookies, juste un comptage anonyme des visites',
    coffeeH: 'Boussole de vie t’a aidé\u00a0?', coffeeP: 'L’app est gratuite et le restera. Si elle t’a été utile, tu peux m’offrir un café.', coffeeBtn: 'Offre-moi un café',
    privacy: 'Confidentialité', imprint: 'Mentions légales', contact: 'Contact', home: 'Accueil',
    note: 'Boussole de vie est un outil de réflexion personnelle, pas un test psychologique.',
    desc: 'Découvre en dix minutes quelles activités te nourrissent et ce qui te fait avancer. Gratuit, sans inscription, privé.'
  }
};
const LANGS = Object.keys(T), KEY = 'lebenskompass-site-lang';
const C = window.SITE || {};
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => /^https:\/\//i.test(u || '') ? u : '';
// Kaffee-Link nur zeigen, wenn das Impressum vollständig ist (Name, Adresse, E-Mail)
const legalReady = () => !!(C.name && C.street && C.city && C.email);
const counterCode = () => /^[a-z0-9-]{2,40}$/.test(C.counter || '') ? C.counter : '';
const coffeeUrl = () => legalReady() ? safeUrl(C.coffee) : '';

function pickLang() {
  let l; try { l = localStorage.getItem(KEY); } catch (e) {}
  if (T[l]) return l;
  for (const x of navigator.languages || [navigator.language || 'en']) { const c = String(x).slice(0, 2).toLowerCase(); if (T[c]) return c; }
  return 'en';
}

// Kompass-Symbol (wie das App-Icon), als SVG
function mark(petal = '#2b1433', hi = '#ffc83a', dot = '#fff') {
  const c = 50, R = 46, len = [1, .62, .55, .9, .5, .6, .78, .5, .66, .58], H = new Set([0, 3, 6]);
  const p = (a, r) => [c + Math.cos(a) * r, c + Math.sin(a) * r].map(n => n.toFixed(1));
  let g = '';
  len.forEach((l, i) => {
    const a = i / 10 * 2 * Math.PI - Math.PI / 2, L = R * l;
    const [x0, y0] = p(a, 1), [x1, y1] = p(a - .32, L * .55), [x2, y2] = p(a, L), [x3, y3] = p(a + .32, L * .55);
    g += `<path d="M${x0},${y0} Q${x1},${y1} ${x2},${y2} Q${x3},${y3} ${x0},${y0}Z" fill="${H.has(i) ? hi : petal}"/>`;
  });
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${g}<circle cx="50" cy="50" r="4" fill="${dot}"/></svg>`;
}
const petal = f => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22 Q5 12 12 2 Q19 12 12 22Z" fill="${f}"/></svg>`;

// Platzhalter sichtbar machen, solange config.js leer ist
const PH = { name: 'NAME', street: 'STRASSE', city: 'PLZ ORT', email: 'E-MAIL' };
const cfg = k => C[k] ? esc(C[k]) : `<span class="ph">${PH[k] || k.toUpperCase()}</span>`;
const mail = () => C.email ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : cfg('email');

function render(lang) {
  const t = T[lang];
  document.documentElement.lang = lang;
  try { localStorage.setItem(KEY, lang); } catch (e) {}
  $$('[data-s]').forEach(e => { e.textContent = t[e.dataset.s]; });
  $('#lang').innerHTML = LANGS.map(l => `<option value="${l}"${l === lang ? ' selected' : ''}>${({ de: 'Deutsch', en: 'English', es: 'Español', fr: 'Français' })[l]}</option>`).join('');
  $$('.brand i').forEach(e => { e.outerHTML = mark(); });
  $$('[data-mail]').forEach(e => { e.innerHTML = mail(); });
  const page = document.body.dataset.page;

  if (page === 'home') {
    document.title = `${t.name} – ${t.heroH}`;
    $('meta[name=description]').content = t.desc;
    $('#heroImg').src = `img/${lang}-1-kompass.webp`;
    $('#steps').innerHTML = t.steps.map(([h, p], i) => `<article><div class="phone"><div><img src="img/${lang}-${['2-taetigkeiten', '3-werte', '4-ergebnis'][i]}.webp" alt="" loading="lazy" width="640" height="1391"></div></div><div><h3><span>${i + 1}</span>${h}</h3><p>${p}</p></div></article>`).join('');
    const D = window.I18N?.[lang]?.drivers;
    $('#chips').innerHTML = D ? Object.values(D).map((d, i) => `<li>${petal(i % 3 === 0 ? '#ffc83a' : '#ff5b4d')}${d.n}</li>`).join('') : '';
    $('#privL').innerHTML = t.privL.map((x, i) => `<li>${i === 2 && counterCode() ? t.privC : x}</li>`).join('');
    const store = safeUrl(C.appStore);
    $('#store').outerHTML = store ? `<a id="store" class="btn light" href="${esc(store)}">${t.ctaStore}</a>` : `<span id="store" class="pill">${t.soon}</span>`;
    const coffee = coffeeUrl();
    $('#coffee').hidden = !coffee;
    if (coffee) $('#coffeeBtn').href = coffee;
  } else {
    const L = window.LEGAL?.[page];
    document.title = `${t[page]} – ${t.name}`;
    $('#title').textContent = t[page];
    $('#body').innerHTML = L ? (L[lang] || L.de)({ cfg, mail, coffee: !!safeUrl(C.coffee), counter: !!counterCode() }) : '';
  }
}

// Anonyme Besucherzählung (GoatCounter, ohne Cookies) – nur wenn in config.js eingetragen
if (counterCode()) {
  const g = document.createElement('script');
  g.async = true; g.src = 'https://gc.zgo.at/count.js';
  g.dataset.goatcounter = `https://${counterCode()}.goatcounter.com/count`;
  document.head.appendChild(g);
}

let lang = pickLang();
render(lang);
$('#lang').addEventListener('change', e => { lang = e.target.value; render(lang); });

// Beim Start des Tests die gewählte Sprache an die Web-App übergeben
document.addEventListener('click', e => {
  if (!e.target.closest('a[href^="app/"]')) return;
  try { window.goatcounter?.count?.({ path: 'test-gestartet', title: 'Test gestartet', event: true }); } catch (err) {}
  try {
    const k = 'lebenskompass-v1', s = JSON.parse(localStorage.getItem(k) || 'null');
    localStorage.setItem(k, JSON.stringify(s && s.r ? { ...s, lang } : { r: {}, v: {}, step: 0, lang }));
  } catch (err) {}
});
}
