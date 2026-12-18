{
// ---------- Texte der Website ----------
const T = {
  de: {
    name: 'Bloomward', lang: 'Sprache',
    heroH: 'Finde heraus, was dich antreibt',
    ttl: 'Kostenloser Test: Finde heraus, was dich antreibt',
    heroP: 'Bloomward zeigt dir in zehn Minuten, welche Tätigkeiten dich erfüllen und was dich antreibt – als Spiegel deiner eigenen Antworten, hilfreich auch vor Entscheidungen wie Studium, Job oder Neuanfang. Kostenlos, ohne Anmeldung, ganz privat.',
    ctaWeb: 'Test kostenlos starten', ctaStore: 'Im App Store laden', soon: 'Bald auch als iPhone-App',
    howH: 'So funktioniert’s', howP: 'Drei Schritte, etwa zehn Minuten – und am Ende ein Kompass, der zu dir gehört.',
    steps: [['Tätigkeiten markieren', 'Wähle aus, was dir Energie gibt – von Musik machen bis Wandern.'], ['Werte einschätzen', 'Bewerte 20 kurze Aussagen nach Bauchgefühl.'], ['Kompass ansehen', 'Deine drei stärksten Antreiber, mit Ideen und einem kleinen Schritt für diese Woche.']],
    drvH: 'Zehn Antreiber, ein Kompass', drvP: 'Jeder Mensch hat eine eigene Mischung. Welche ist deine?',
    privH: 'Deine Antworten gehören dir', privP: 'Alles, was du eingibst, bleibt auf deinem Gerät. Deine Antworten sieht niemand außer dir.',
    privL: ['Kein Konto', 'Keine Werbung', 'Kein Tracking, keine Cookies', 'Kostenlos'],
    privC: 'Keine Cookies',
    coffeeH: 'Hat dir Bloomward geholfen?', coffeeP: 'Bloomward ist kostenlos und bleibt es. Wenn es dir etwas gebracht hat, kannst du mir einen Kaffee spendieren.', coffeeBtn: 'Kaffee spendieren',
    privacy: 'Datenschutz', imprint: 'Impressum', contact: 'Kontakt', home: 'Startseite',
    note: 'Bloomward ist ein Werkzeug zur Selbstreflexion, kein psychologischer Test.',
    faqH: "Häufige Fragen",
    faqP: "Kurze Antworten auf das, was die meisten wissen wollen, bevor sie loslegen.",
    faq: [["Was ist Bloomward?", "Ein kostenloser Selbsttest, der dir zeigt, welche inneren Antreiber dich motivieren und welche Tätigkeiten dich erfüllen. Aus 43 Tätigkeiten tippst du die an, die dir Energie geben – so viele oder wenige du willst. Dann bewertest du 20 kurze Aussagen und bekommst deine drei stärksten Antreiber mit konkreten Ideen."], ["Wie lange dauert der Test?", "Etwa zehn Minuten. Du kannst jederzeit aufhören – deine Antworten bleiben in deinem Browser, bis du sie löschst."], ["Was kostet der Test und brauche ich ein Konto?", "Nichts. Bloomward ist kostenlos, ohne Anmeldung und ohne Werbung."], ["Was passiert mit meinen Antworten?", "Sie bleiben auf deinem Gerät. Es gibt kein Konto, und deine Antworten werden an keinen Server geschickt. Mit „Neu beginnen“ löschst du deine Antworten."], ["Welche Antreiber gibt es?", "Zehn: {D}. Jeder Mensch hat eine eigene Mischung."], ["Ist das ein psychologischer Test?", "Nein. Bloomward ist ein Werkzeug zur Selbstreflexion und ersetzt keine Beratung oder Therapie. Es soll dir Anstöße geben, worauf du im Alltag mehr Zeit verwenden möchtest."], ["Wie wird mein Ergebnis berechnet?", "Kurz gesagt: Was du gern tust und was dir wichtig ist, zählt am meisten. Genauer: Jede Tätigkeit zählt für ein bis drei Antreiber, meist für einen besonders stark; jede Aussage gehört zu genau einem Antreiber (zwei pro Antreiber). „Erfüllt mich“ zählt doppelt so viel wie „Mag ich“. Hast du Tätigkeiten markiert und Aussagen bewertet, zählen die Tätigkeiten bis zu 55 % und die Aussagen mindestens 45 % – je mehr Tätigkeiten du markierst, desto mehr zählen sie. Die Prozentzahl zeigt, wie stark ein Antreiber in deinen Antworten vorkommt – keine Note und kein Messwert. Entscheidend ist die Reihenfolge; liegt ein Antreiber knapp hinter Platz 3, zeigen wir das an."], ["Hilft mir das bei Entscheidungen zu Studium oder Job?", "Es kann dir eine Richtung zeigen. Zu jedem deiner drei Antreiber bekommst du einen Absatz, welches Umfeld in Job und Studium dazu passt, und eine Frage, mit der du Angebote prüfen kannst. Eine Berufsberatung ersetzt das nicht – aber es hilft dir, die richtigen Fragen zu stellen."]],
    hint: "Diese Seite gibt es auch auf Deutsch →",
    altHero: "Bloomward auf dem Handy: der Kompass mit deinen Antreibern", altShot: "Bildschirmfoto",
    desc: 'Finde in zehn Minuten heraus, welche Tätigkeiten dich erfüllen und was dich antreibt. Kostenlos, ohne Anmeldung, privat.'
  },
  en: {
    name: 'Bloomward', lang: 'Language',
    heroH: 'Find out what drives you',
    ttl: 'Free test: find out what drives you',
    heroP: 'Bloomward shows you in ten minutes which activities fulfil you and what drives you – a mirror of your own answers, also helpful before decisions about studies, work or a fresh start. Free, no sign-up, completely private.',
    ctaWeb: 'Take the free test', ctaStore: 'Download on the App Store', soon: 'Coming soon to iPhone',
    howH: 'How it works', howP: 'Three steps, about ten minutes – and at the end a compass that is yours.',
    steps: [['Mark activities', 'Pick what gives you energy – from making music to hiking.'], ['Rate your values', 'Rate 20 short statements on gut feeling.'], ['See your compass', 'Your three strongest drivers, with ideas and one small step for this week.']],
    drvH: 'Ten drivers, one compass', drvP: 'Everyone has their own mix. What’s yours?',
    privH: 'Your answers belong to you', privP: 'Everything you enter stays on your device. Nobody sees your answers but you.',
    privL: ['No account', 'No ads', 'No tracking, no cookies', 'Free'],
    privC: 'No cookies',
    coffeeH: 'Did Bloomward help you?', coffeeP: 'Bloomward is free and will stay free. If it gave you something, you can buy me a coffee.', coffeeBtn: 'Buy me a coffee',
    privacy: 'Privacy', imprint: 'Legal notice', contact: 'Contact', home: 'Home',
    note: 'Bloomward is a tool for self-reflection, not a psychological test.',
    faqH: "Frequently asked questions",
    faqP: "Short answers to what most people want to know before they start.",
    faq: [["What is Bloomward?", "A free self-reflection test that shows you which inner drivers motivate you and which activities fulfil you. From 43 activities you tap the ones that give you energy – as many or as few as you like. Then you rate 20 short statements and get your three strongest drivers with concrete ideas."], ["How long does the test take?", "About ten minutes. You can stop at any time – your answers stay in your browser until you delete them."], ["Does it cost anything, and do I need an account?", "No. Bloomward is free, with no sign-up and no ads."], ["What happens to my answers?", "They stay on your device. There is no account, and your answers are never sent to a server. “Start over” deletes your answers."], ["Which drivers are there?", "Ten: {D}. Everyone has their own mix."], ["Is this a psychological test?", "No. Bloomward is a tool for self-reflection and does not replace counselling or therapy. It gives you ideas about what you might want to spend more of your time on."], ["How is my result calculated?", "In short: what you love doing and what matters to you counts most. In detail: each activity counts for one to three drivers, usually one in particular; each statement belongs to exactly one driver (two per driver). “Fulfils me” counts twice as much as “I like it”. If you mark activities and rate statements, activities count for up to 55 % and statements for at least 45 % – the more activities you mark, the more they count. The percentage shows how strongly a driver comes up in your answers – not a grade and not a measurement. What matters is the order; if a driver is close behind 3rd place, we show it."], ["Can this help me decide on studies or a job?", "It can point you in a direction. For each of your three drivers you get a paragraph on which work and study settings suit it, plus a question to check offers against. It doesn’t replace career advice – but it helps you ask the right questions."]],
    hint: "This page is also available in English →",
    altHero: "Bloomward on a phone: the compass with your drivers", altShot: "Screenshot",
    desc: 'Find out in ten minutes which activities fulfil you and what drives you. Free, no sign-up, private.'
  },
  es: {
    name: 'Bloomward', lang: 'Idioma',
    heroH: 'Descubre qué te mueve',
    ttl: 'Test gratis: descubre qué te mueve',
    heroP: 'Bloomward te muestra en diez minutos qué actividades te llenan y qué te mueve: un espejo de tus propias respuestas, útil también antes de decidir qué estudiar, en qué trabajar o cómo empezar de nuevo. Gratis, sin registro y totalmente privado.',
    ctaWeb: 'Hacer el test gratis', ctaStore: 'Descargar en el App Store', soon: 'Pronto también para iPhone',
    howH: 'Cómo funciona', howP: 'Tres pasos, unos diez minutos y, al final, una brújula que es solo tuya.',
    steps: [['Marca actividades', 'Marca lo que te da energía, desde hacer música hasta caminar.'], ['Evalúa tus valores', 'Valora 20 frases breves dejándote llevar por la intuición.'], ['Mira tu brújula', 'Tus tres motores más fuertes, con ideas y un pequeño paso para esta semana.']],
    drvH: 'Diez motores, una brújula', drvP: 'Cada persona tiene su propia mezcla. ¿Cuál es la tuya?',
    privH: 'Tus respuestas son tuyas', privP: 'Todo lo que introduces se queda en tu dispositivo. Nadie ve tus respuestas excepto tú.',
    privL: ['Sin cuenta', 'Sin anuncios', 'Sin seguimiento ni cookies', 'Gratis'],
    privC: 'Sin cookies',
    coffeeH: '¿Te ha ayudado Bloomward?', coffeeP: 'Bloomward es gratis y lo seguirá siendo. Si te ha aportado algo, puedes invitarme a un café.', coffeeBtn: 'Invítame a un café',
    privacy: 'Privacidad', imprint: 'Aviso legal', contact: 'Contacto', home: 'Inicio',
    note: 'Bloomward es una herramienta de autorreflexión, no un test psicológico.',
    faqH: "Preguntas frecuentes",
    faqP: "Respuestas breves a lo que la mayoría quiere saber antes de empezar.",
    faq: [["¿Qué es Bloomward?", "Un test gratuito de autorreflexión que te muestra qué motores internos te impulsan y qué actividades te llenan. De 43 actividades marcas las que te dan energía, tantas o tan pocas como quieras. Luego valoras 20 frases breves y recibes tus tres motores más fuertes con ideas concretas."], ["¿Cuánto dura el test?", "Unos diez minutos. Puedes parar cuando quieras: tus respuestas se quedan en tu navegador hasta que las borres."], ["¿Cuesta algo? ¿Necesito una cuenta?", "No. Bloomward es gratis, sin registro y sin anuncios."], ["¿Qué pasa con mis respuestas?", "Se quedan en tu dispositivo. No hay cuenta y tus respuestas no se envían a ningún servidor. Con «Empezar de nuevo» borras tus respuestas."], ["¿Qué motores hay?", "Diez: {D}. Cada persona tiene su propia mezcla."], ["¿Es un test psicológico?", "No. Bloomward es una herramienta de autorreflexión y no sustituye el asesoramiento ni la terapia. Te da ideas sobre a qué te gustaría dedicar más tiempo."], ["¿Cómo se calcula mi resultado?", "En pocas palabras: lo que te gusta hacer y lo que te importa es lo que más cuenta. En detalle: cada actividad cuenta para uno a tres motores, normalmente para uno en especial; cada frase pertenece a un solo motor (dos por motor). «Me llena» cuenta el doble que «Me gusta». Si marcas actividades y valoras frases, las actividades pesan hasta un 55 % y las frases al menos un 45 %: cuantas más actividades marques, más cuentan. El porcentaje muestra cuánto aparece un motor en tus respuestas; no es una nota ni una medición. Lo que cuenta es el orden; si un motor queda muy cerca del tercer puesto, te lo mostramos."], ["¿Me ayuda a decidir qué estudiar o en qué trabajar?", "Puede darte una orientación. Para cada uno de tus tres motores recibes un párrafo sobre qué entorno de trabajo y de estudios encaja contigo, y una pregunta para valorar ofertas. No sustituye a la orientación profesional, pero te ayuda a hacerte las preguntas adecuadas."]],
    hint: "Esta página también está en español →",
    altHero: "Bloomward en el móvil: la brújula con tus motores", altShot: "Captura de pantalla",
    desc: 'Descubre en diez minutos qué actividades te llenan y qué te mueve. Gratis, sin registro, privado.'
  },
  fr: {
    name: 'Bloomward', lang: 'Langue',
    heroH: 'Découvre ce qui te fait avancer',
    ttl: 'Test gratuit : découvre ce qui te fait avancer',
    heroP: 'Bloomward te montre en dix minutes quelles activités te nourrissent et ce qui te fait avancer – un miroir de tes propres réponses, utile aussi avant de choisir tes études, ton travail ou un nouveau départ. Gratuit, sans inscription, en toute confidentialité.',
    ctaWeb: 'Faire le test gratuit', ctaStore: 'Télécharger dans l’App Store', soon: 'Bientôt aussi sur iPhone',
    howH: 'Comment ça marche', howP: 'Trois étapes, environ dix minutes – et à la fin, une boussole qui t’appartient.',
    steps: [['Coche des activités', 'Choisis ce qui te donne de l’énergie – de la musique à la randonnée.'], ['Évalue tes valeurs', 'Évalue 20 phrases courtes en suivant ton instinct.'], ['Découvre ta boussole', 'Tes trois moteurs les plus forts, avec des idées et un petit pas pour cette semaine.']],
    drvH: 'Dix moteurs, une boussole', drvP: 'Chacun a son propre mélange. Quel est le tien\u00a0?',
    privH: 'Tes réponses t’appartiennent', privP: 'Tout ce que tu saisis reste sur ton appareil. Personne d’autre que toi ne voit tes réponses.',
    privL: ['Pas de compte', 'Pas de pub', 'Pas de suivi, pas de cookies', 'Gratuit'],
    privC: 'Pas de cookies',
    coffeeH: 'Bloomward t’a aidé\u00a0?', coffeeP: 'Bloomward est gratuit et le restera. S’il t’a été utile, tu peux m’offrir un café.', coffeeBtn: 'Offre-moi un café',
    privacy: 'Confidentialité', imprint: 'Mentions légales', contact: 'Contact', home: 'Accueil',
    note: 'Bloomward est un outil de réflexion personnelle, pas un test psychologique.',
    faqH: "Questions fréquentes",
    faqP: "Des réponses courtes à ce que la plupart des gens veulent savoir avant de commencer.",
    faq: [["Qu’est-ce que Bloomward ?", "Un test gratuit de réflexion personnelle qui te montre quels moteurs intérieurs te motivent et quelles activités te nourrissent. Parmi 43 activités, tu coches celles qui te donnent de l’énergie, autant ou aussi peu que tu veux. Ensuite, tu évalues 20 phrases courtes et tu obtiens tes trois moteurs les plus forts avec des idées concrètes."], ["Combien de temps dure le test ?", "Environ dix minutes. Tu peux t’arrêter à tout moment : tes réponses restent dans ton navigateur jusqu’à ce que tu les effaces."], ["Est-ce payant ? Faut-il un compte ?", "Non. Bloomward est gratuit, sans inscription et sans publicité."], ["Que deviennent mes réponses ?", "Elles restent sur ton appareil. Il n’y a pas de compte et tes réponses ne sont envoyées à aucun serveur. « Recommencer » efface tes réponses."], ["Quels sont les moteurs ?", "Dix : {D}. Chacun a son propre mélange."], ["Est-ce un test psychologique ?", "Non. Bloomward est un outil de réflexion personnelle et ne remplace ni un accompagnement ni une thérapie. Il te donne des pistes sur ce à quoi tu aimerais consacrer plus de temps."], ["Comment mon résultat est-il calculé ?", "En bref : ce que tu aimes faire et ce qui compte pour toi pèse le plus. En détail : chaque activité compte pour un à trois moteurs, surtout pour l’un d’eux ; chaque phrase appartient à un seul moteur (deux par moteur). « Ça me nourrit » compte deux fois plus que « J’aime ». Si tu coches des activités et évalues des phrases, les activités comptent jusqu’à 55 % et les phrases au moins 45 % – plus tu coches d’activités, plus elles comptent. Le pourcentage montre la place d’un moteur dans tes réponses – ni une note, ni une mesure. Ce qui compte, c’est l’ordre ; si un moteur est juste derrière la 3e place, nous l’indiquons."], ["Est-ce que ça m’aide à choisir mes études ou mon travail ?", "Ça peut te donner une direction. Pour chacun de tes trois moteurs, tu obtiens un paragraphe sur le cadre de travail et d’études qui lui convient, et une question pour évaluer les offres. Ça ne remplace pas un conseil d’orientation – mais ça t’aide à te poser les bonnes questions."]],
    hint: "Cette page existe aussi en français →",
    altHero: "Bloomward sur téléphone : la boussole avec tes moteurs", altShot: "Capture d’écran",
    desc: 'Découvre en dix minutes quelles activités te nourrissent et ce qui te fait avancer. Gratuit, sans inscription, privé.'
  }
};
const LANGS = Object.keys(T), KEY = 'bloomward-lang';
// Jede Sprache hat eine eigene Startseite (für Suchmaschinen); Datenschutz/Impressum wechseln die Sprache vor Ort
const HOME = { de: 'index.html', en: 'en.html', es: 'es.html', fr: 'fr.html' };
const PAGE_LANG = T[document.body.dataset.lang] ? document.body.dataset.lang : '';
const C = window.SITE || {};
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => /^https:\/\//i.test(u || '') ? u : '';
// Kaffee-Link nur zeigen, wenn das Impressum vollständig ist (Name, Adresse, E-Mail)
const legalReady = () => !!(C.name && C.street && C.city && C.email);
const counterCode = () => /^[a-z0-9-]{2,40}$/.test(C.counter || '') ? C.counter : '';
const coffeeUrl = () => legalReady() ? safeUrl(C.coffee) : '';

function storedLang() { let l; try { l = localStorage.getItem(KEY); } catch (e) {} return T[l] ? l : ''; }
function browserLang() {
  for (const x of navigator.languages || [navigator.language || 'en']) { const c = String(x).slice(0, 2).toLowerCase(); if (T[c]) return c; }
  return '';
}
function pickLang() {
  const l = storedLang();
  if (l) return l;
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
  $$('[data-s]').forEach(e => { e.textContent = t[e.dataset.s]; });
  $('#lang').innerHTML = LANGS.map(l => `<option value="${l}"${l === lang ? ' selected' : ''}>${({ de: 'Deutsch', en: 'English', es: 'Español', fr: 'Français' })[l]}</option>`).join('');
  $$('.brand i').forEach(e => { e.outerHTML = mark(); });
  $$('.brand, a[data-s=home]').forEach(a => { a.href = HOME[lang]; });
  $$('a[data-s=privacy], a[data-s=imprint]').forEach(a => { a.href = `${a.getAttribute('href').split('#')[0]}#${lang}`; });
  $$('[data-mail]').forEach(e => { e.innerHTML = mail(); });
  const page = document.body.dataset.page;

  if (page === 'home') {
    document.title = `${t.ttl} | ${t.name}`;
    $('meta[name=description]').content = t.desc;
    $('#heroImg').src = `img/${lang}-1-kompass.webp`;
    $('#heroImg').alt = t.altHero;
    $('#steps').innerHTML = t.steps.map(([h, p], i) => `<article><div class="phone"><div><img src="img/${lang}-${['2-taetigkeiten', '3-werte', '4-ergebnis'][i]}.webp" alt="${t.altShot}: ${h}" loading="lazy" width="640" height="1391"></div></div><div><h3><span>${i + 1}</span>${h}</h3><p>${p}</p></div></article>`).join('');
    const D = window.I18N?.[lang]?.drivers;
    $('#chips').innerHTML = D ? Object.values(D).map((d, i) => `<li>${petal(i % 3 === 0 ? '#ffc83a' : '#ff5b4d')}<div><b>${d.n}</b><span>${d.d}</span></div></li>`).join('') : '';
    const names = D ? Object.values(D).map(d => d.n).join(', ') : '';
    $('#faq').innerHTML = t.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a.replace('{D}', names)}</p></details>`).join('');
    // Link „Wie wird das berechnet?“ aus dem Ergebnis: passende Antwort gleich öffnen
    if (location.hash === '#faq' && $('#faq').children[6]) $('#faq').children[6].open = true;
    $('#privL').innerHTML = t.privL.map((x, i) => `<li>${i === 2 && counterCode() ? t.privC : x}</li>`).join('');
    const store = safeUrl(C.appStore);
    $('#store').outerHTML = store ? `<a id="store" class="btn light" href="${esc(store)}">${t.ctaStore}</a>` : `<span id="store" class="soon">${t.soon}</span>`;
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

// Anonyme Besucherzählung bei GoatCounter (nur wenn in config.js eingetragen): eine einfache Anfrage,
// kein fremdes Skript, kein Cookie; auf dem Gerät wird nichts gespeichert.
function count(path, title, event) {
  const code = counterCode();
  if (!code) return;
  const q = new URLSearchParams({ p: path, t: title, r: event ? '' : document.referrer, rnd: Math.random().toString(36).slice(2, 7) });
  if (event) q.set('e', 'true');
  const url = `https://${code}.goatcounter.com/count?${q}`;
  try { if (navigator.sendBeacon && navigator.sendBeacon(url)) return; } catch (e) {}
  new Image().src = url;
}
function loadCounter() {
  const c = document.querySelector('link[rel=canonical]');
  count(c ? new URL(c.href).pathname : location.pathname, document.title);
}

// Rechtsseiten: Sprache der Seite übernehmen, von der man kommt (#de, #en …)
const HASH = location.hash.slice(1);
let lang = PAGE_LANG || (T[HASH] ? HASH : '') || pickLang(), leaving = false;
if (PAGE_LANG) {
  // Wer schon einmal eine Sprache gewählt hat, landet direkt auf seiner Sprachseite.
  // Sonst nur ein Hinweis – keine automatische Weiterleitung, damit Suchmaschinen jede Sprachseite sehen.
  const st = storedLang(), br = browserLang();
  if (st && st !== PAGE_LANG) { leaving = true; location.replace(HOME[st]); }
  else if (!st && br && br !== PAGE_LANG) { const h = $('#langHint'); h.textContent = T[br].hint; h.href = HOME[br]; h.lang = br; h.hidden = false; }
}
if (!leaving) { render(lang); loadCounter(); }
$('#lang').addEventListener('change', e => {
  lang = e.target.value;
  try { localStorage.setItem(KEY, lang); } catch (err) {}
  if (PAGE_LANG) location.href = HOME[lang];
  else { history.replaceState(null, '', `#${lang}`); render(lang); }
});
$('#langHint')?.addEventListener('click', () => { try { localStorage.setItem(KEY, $('#langHint').lang); } catch (err) {} });

// Beim Start des Tests die gewählte Sprache an die Web-App übergeben
document.addEventListener('click', e => {
  if (!e.target.closest('a[href^="app/"]')) return;
  count('test-gestartet', 'Test gestartet', true);
  try {
    const k = 'bloomward-v1', s = JSON.parse(localStorage.getItem(k) || 'null');
    localStorage.setItem(k, JSON.stringify(s && s.r ? { ...s, lang } : { r: {}, v: {}, step: 0, lang }));
  } catch (err) {}
});
}
