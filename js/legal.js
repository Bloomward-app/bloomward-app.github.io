// Datenschutzerklärung und Impressum. Persönliche Angaben kommen aus config.js.
// o.cfg('name') usw. setzt die Angabe ein (oder einen gelben Platzhalter).
{
const addr = o => (window.SITE?.street || o.coffee) ? `<br>${o.cfg('street')}<br>${o.cfg('city')}` : '';
const GC = 'https://www.goatcounter.com/help/privacy';
const GH = 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement';

window.LEGAL = {
privacy: {
de: o => `<p><small>Stand: Dezember 2026</small></p>
<h2>Verantwortlich</h2><p>${o.cfg('name')}${addr(o)}<br>E-Mail: ${o.mail()}</p>
<h2>Kurz gesagt</h2><p>Diese Website und die App Lebenskompass erheben selbst keine personenbezogenen Daten. ${o.counter ? 'Es gibt keine Konten, keine Cookies, keine Werbung und kein seitenübergreifendes Tracking. Einzige Ausnahme ist eine anonyme Besucherzählung (siehe unten).' : 'Es gibt keine Konten, keine Cookies, keine Analyse- oder Tracking-Werkzeuge, keine Werbung und keine eingebundenen Inhalte von Drittanbietern.'} Schriften und Bilder liegen direkt auf diesem Server.</p>
<h2>Hosting</h2><p>Diese Website wird bei GitHub Pages gehostet (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub automatisch technische Daten wie deine IP-Adresse, Datum und Uhrzeit sowie Angaben zu deinem Browser, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren, funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übermittelt werden. Details: <a href="${GH}">Datenschutzerklärung von GitHub</a>.</p>
${o.counter ? `<h2>Besucherzählung</h2><p>Um zu sehen, wie viele Menschen die Website besuchen, nutze ich GoatCounter, einen datensparsamen Zähldienst. Beim Aufruf einer Seite werden die Adresse der Seite, die verweisende Seite, Browser- und Bildschirmangaben sowie das ungefähre Land an GoatCounter übermittelt. GoatCounter setzt keine Cookies und speichert nach eigenen Angaben keine IP-Adressen; ich sehe nur zusammengefasste Zahlen. Rechtsgrundlage ist mein berechtigtes Interesse an einer anonymen Reichweitenmessung (Art. 6 Abs. 1 lit. f DSGVO). Details: <a href="${GC}">Datenschutzhinweise von GoatCounter</a>.</p>` : ''}
<h2>Web-Version des Tests</h2><p>Deine Antworten, Ergebnisse, Notizen und die gewählte Sprache werden nur im Speicher deines Browsers (Local Storage) abgelegt und nicht übertragen. Du kannst sie jederzeit löschen – mit „Neu beginnen“, mit „Löschen“ im Verlauf oder indem du die Websitedaten in deinem Browser löschst.</p>
<h2>iPhone-App</h2><p>Auch in der App bleiben alle Eingaben ausschließlich auf deinem Gerät. Wöchentliche Erinnerungen sind optionale, lokale Mitteilungen von iOS. Geteilt wird nur, wenn du selbst auf „Teilen“ tippst. Beim Herunterladen verarbeitet Apple Daten nach seinen eigenen Datenschutzbestimmungen.</p>
<h2>Links zu anderen Websites</h2><p>Diese Website verlinkt auf andere Angebote (z. B. den App Store${o.coffee ? ' und Buy Me a Coffee' : ''}). Daten werden dorthin erst übertragen, wenn du einen solchen Link anklickst; dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters.</p>
<h2>Kontakt per E-Mail</h2><p>Wenn du mir schreibst, verwende ich deine Angaben nur, um deine Nachricht zu beantworten (Art. 6 Abs. 1 lit. f DSGVO), und lösche sie, sobald sie dafür nicht mehr gebraucht werden.</p>
<h2>Deine Rechte</h2><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.</p>`,

en: o => `<p><small>Last updated: December 2026</small></p>
<h2>Controller</h2><p>${o.cfg('name')}${addr(o)}<br>Email: ${o.mail()}</p>
<h2>In short</h2><p>This website and the Life Compass app do not collect any personal data themselves. ${o.counter ? 'There are no accounts, no cookies, no ads and no cross-site tracking. The only exception is an anonymous visitor count (see below).' : 'There are no accounts, no cookies, no analytics or tracking tools, no ads and no embedded third-party content.'} Fonts and images are served directly from this server.</p>
<h2>Hosting</h2><p>This website is hosted on GitHub Pages (GitHub Inc., USA). When you visit, GitHub automatically processes technical data such as your IP address, date and time and browser details in order to deliver the site and protect it from attacks. The legal basis is my legitimate interest in a secure, working website (Art. 6(1)(f) GDPR). Data may be transferred to the USA. Details: <a href="${GH}">GitHub privacy statement</a>.</p>
${o.counter ? `<h2>Visitor count</h2><p>To see how many people visit the website, I use GoatCounter, a privacy-friendly counting service. When a page is opened, the page address, the referring page, browser and screen details and the approximate country are sent to GoatCounter. GoatCounter sets no cookies and, according to its own information, does not store IP addresses; I only see aggregated numbers. The legal basis is my legitimate interest in anonymous audience measurement (Art. 6(1)(f) GDPR). Details: <a href="${GC}">GoatCounter privacy information</a>.</p>` : ''}
<h2>Web version of the test</h2><p>Your answers, results, notes and chosen language are stored only in your browser’s storage (local storage) and are never transmitted. You can delete them at any time – with “Start over”, with “Delete” in your history, or by clearing this site’s data in your browser.</p>
<h2>iPhone app</h2><p>In the app, too, everything you enter stays on your device only. Weekly reminders are optional local iOS notifications. Nothing is shared unless you tap “Share” yourself. When you download the app, Apple processes data under its own privacy policy.</p>
<h2>Links to other websites</h2><p>This website links to other services (e.g. the App Store${o.coffee ? ' and Buy Me a Coffee' : ''}). Data is only transferred there when you click such a link; the provider’s privacy policy then applies.</p>
<h2>Contact by email</h2><p>If you write to me, I use your details only to answer your message (Art. 6(1)(f) GDPR) and delete them once they are no longer needed for that.</p>
<h2>Your rights</h2><p>You have the right of access, rectification, erasure, restriction of processing, data portability and objection. You can also lodge a complaint with a data protection authority.</p>`,

es: o => `<p><small>Última actualización: diciembre de 2026</small></p>
<h2>Responsable</h2><p>${o.cfg('name')}${addr(o)}<br>Correo electrónico: ${o.mail()}</p>
<h2>En resumen</h2><p>Esta web y la app Brújula vital no recopilan por sí mismas ningún dato personal. ${o.counter ? 'No hay cuentas, ni cookies, ni publicidad, ni seguimiento entre sitios. La única excepción es un recuento anónimo de visitas (ver más abajo).' : 'No hay cuentas, ni cookies, ni herramientas de análisis o seguimiento, ni publicidad, ni contenidos de terceros integrados.'} Las fuentes y las imágenes se sirven directamente desde este servidor.</p>
<h2>Alojamiento</h2><p>Esta web está alojada en GitHub Pages (GitHub Inc., EE. UU.). Al visitarla, GitHub trata automáticamente datos técnicos como tu dirección IP, la fecha y la hora y datos de tu navegador para mostrar la página y protegerla de ataques. La base jurídica es mi interés legítimo en una web segura y que funcione (art. 6.1.f RGPD). Los datos pueden transferirse a EE. UU. Más información: <a href="${GH}">declaración de privacidad de GitHub</a>.</p>
${o.counter ? `<h2>Recuento de visitas</h2><p>Para saber cuántas personas visitan la web uso GoatCounter, un servicio de recuento respetuoso con la privacidad. Al abrir una página se envían a GoatCounter la dirección de la página, la página de procedencia, datos del navegador y de la pantalla y el país aproximado. GoatCounter no usa cookies y, según sus propios datos, no guarda direcciones IP; yo solo veo cifras agregadas. La base jurídica es mi interés legítimo en una medición anónima de audiencia (art. 6.1.f RGPD). Más información: <a href="${GC}">privacidad de GoatCounter</a>.</p>` : ''}
<h2>Versión web del test</h2><p>Tus respuestas, resultados, notas y el idioma elegido se guardan solo en el almacenamiento de tu navegador (local storage) y nunca se transmiten. Puedes borrarlos cuando quieras con «Empezar de nuevo», con «Eliminar» en el historial o borrando los datos de este sitio en tu navegador.</p>
<h2>App para iPhone</h2><p>También en la app todo lo que introduces se queda solo en tu dispositivo. Los recordatorios semanales son notificaciones locales opcionales de iOS. Solo se comparte algo si tú tocas «Compartir». Al descargar la app, Apple trata datos según su propia política de privacidad.</p>
<h2>Enlaces a otras webs</h2><p>Esta web enlaza a otros servicios (p. ej. el App Store${o.coffee ? ' y Buy Me a Coffee' : ''}). Solo se transmiten datos si haces clic en uno de esos enlaces; entonces se aplica la política de privacidad de ese proveedor.</p>
<h2>Contacto por correo</h2><p>Si me escribes, uso tus datos solo para responder a tu mensaje (art. 6.1.f RGPD) y los borro cuando ya no son necesarios para ello.</p>
<h2>Tus derechos</h2><p>Tienes derecho de acceso, rectificación, supresión, limitación del tratamiento, portabilidad y oposición. También puedes presentar una reclamación ante una autoridad de protección de datos.</p>`,

fr: o => `<p><small>Dernière mise à jour\u00a0: décembre 2026</small></p>
<h2>Responsable</h2><p>${o.cfg('name')}${addr(o)}<br>E-mail\u00a0: ${o.mail()}</p>
<h2>En bref</h2><p>Ce site et l’app Boussole de vie ne collectent eux-mêmes aucune donnée personnelle. ${o.counter ? 'Il n’y a ni compte, ni cookies, ni publicité, ni suivi d’un site à l’autre. Seule exception\u00a0: un comptage anonyme des visites (voir ci-dessous).' : 'Il n’y a ni compte, ni cookies, ni outil d’analyse ou de suivi, ni publicité, ni contenu tiers intégré.'} Les polices et les images sont servies directement depuis ce serveur.</p>
<h2>Hébergement</h2><p>Ce site est hébergé sur GitHub Pages (GitHub Inc., États-Unis). Lors de ta visite, GitHub traite automatiquement des données techniques comme ton adresse IP, la date et l’heure et des informations sur ton navigateur afin d’afficher le site et de le protéger contre les attaques. La base légale est mon intérêt légitime à disposer d’un site sûr et fonctionnel (art. 6, par. 1, point f du RGPD). Des données peuvent être transférées aux États-Unis. Détails\u00a0: <a href="${GH}">déclaration de confidentialité de GitHub</a>.</p>
${o.counter ? `<h2>Comptage des visites</h2><p>Pour savoir combien de personnes visitent le site, j’utilise GoatCounter, un service de comptage respectueux de la vie privée. Lors de l’ouverture d’une page, l’adresse de la page, la page de provenance, des informations sur le navigateur et l’écran ainsi que le pays approximatif sont transmis à GoatCounter. GoatCounter ne dépose aucun cookie et, selon ses propres indications, ne conserve pas les adresses IP\u00a0; je ne vois que des chiffres agrégés. La base légale est mon intérêt légitime à une mesure d’audience anonyme (art. 6, par. 1, point f du RGPD). Détails\u00a0: <a href="${GC}">confidentialité de GoatCounter</a>.</p>` : ''}
<h2>Version web du test</h2><p>Tes réponses, résultats, notes et la langue choisie sont enregistrés uniquement dans le stockage de ton navigateur (local storage) et ne sont jamais transmis. Tu peux les supprimer à tout moment avec «\u00a0Recommencer\u00a0», avec «\u00a0Supprimer\u00a0» dans l’historique ou en effaçant les données de ce site dans ton navigateur.</p>
<h2>App iPhone</h2><p>Dans l’app aussi, tout ce que tu saisis reste uniquement sur ton appareil. Les rappels hebdomadaires sont des notifications locales facultatives d’iOS. Rien n’est partagé sans que tu touches «\u00a0Partager\u00a0». Lors du téléchargement, Apple traite des données selon sa propre politique de confidentialité.</p>
<h2>Liens vers d’autres sites</h2><p>Ce site renvoie vers d’autres services (par ex. l’App Store${o.coffee ? ' et Buy Me a Coffee' : ''}). Des données n’y sont transmises que si tu cliques sur un tel lien\u00a0; la politique de confidentialité du fournisseur s’applique alors.</p>
<h2>Contact par e-mail</h2><p>Si tu m’écris, j’utilise tes données uniquement pour répondre à ton message (art. 6, par. 1, point f du RGPD) et je les supprime dès qu’elles ne sont plus nécessaires.</p>
<h2>Tes droits</h2><p>Tu as un droit d’accès, de rectification, d’effacement, de limitation du traitement, de portabilité et d’opposition. Tu peux aussi introduire une réclamation auprès d’une autorité de protection des données.</p>`
},

imprint: {
de: o => `<h2>Angaben gemäß § 5 DDG</h2><p>${o.cfg('name')}<br>${o.cfg('street')}<br>${o.cfg('city')}<br>Deutschland</p>
<h2>Kontakt</h2><p>E-Mail: ${o.mail()}</p>
<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2><p>${o.cfg('name')}, Anschrift wie oben</p>
<h2>Hinweis</h2><p>Der Lebenskompass ist ein kostenloses, privat betriebenes Projekt und ein Werkzeug zur Selbstreflexion – kein psychologischer Test und kein Ersatz für Beratung oder Therapie.</p>`,
en: o => `<p><small>Legal notice required under German law (§ 5 DDG).</small></p><h2>Information</h2><p>${o.cfg('name')}<br>${o.cfg('street')}<br>${o.cfg('city')}<br>Germany</p>
<h2>Contact</h2><p>Email: ${o.mail()}</p>
<h2>Responsible for content (§ 18(2) MStV)</h2><p>${o.cfg('name')}, address as above</p>
<h2>Note</h2><p>Life Compass is a free, privately run project and a tool for self-reflection – not a psychological test and no substitute for counselling or therapy.</p>`,
es: o => `<p><small>Aviso legal exigido por la ley alemana (§ 5 DDG).</small></p><h2>Datos</h2><p>${o.cfg('name')}<br>${o.cfg('street')}<br>${o.cfg('city')}<br>Alemania</p>
<h2>Contacto</h2><p>Correo electrónico: ${o.mail()}</p>
<h2>Responsable del contenido (§ 18.2 MStV)</h2><p>${o.cfg('name')}, dirección arriba indicada</p>
<h2>Nota</h2><p>Brújula vital es un proyecto gratuito y privado, y una herramienta de autorreflexión: no es un test psicológico ni sustituye el asesoramiento o la terapia.</p>`,
fr: o => `<p><small>Mentions exigées par le droit allemand (§ 5 DDG).</small></p><h2>Informations</h2><p>${o.cfg('name')}<br>${o.cfg('street')}<br>${o.cfg('city')}<br>Allemagne</p>
<h2>Contact</h2><p>E-mail\u00a0: ${o.mail()}</p>
<h2>Responsable du contenu (§ 18, al. 2 MStV)</h2><p>${o.cfg('name')}, adresse ci-dessus</p>
<h2>Remarque</h2><p>Boussole de vie est un projet gratuit, mené à titre privé, et un outil de réflexion personnelle – ni un test psychologique, ni un substitut à un accompagnement ou à une thérapie.</p>`
}
};
}
