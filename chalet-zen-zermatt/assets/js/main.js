(function () {
  'use strict';
  var CFG = {
 "lang": "de",
 "botName": "Chalet Zen",
 "chips": [
  "Das Chalet",
  "Preise",
  "Reservierung",
  "Lage",
  "Kontakt"
 ],
 "greeting": "Guten Tag! Ich beantworte gern Fragen zum Zen Chalet, zu Preisen, zur Reservierung, zur Lage und zum Kontakt.",
 "fallback": "Dazu habe ich leider keine Antwort. Fragen Sie mich gern zu: Chalet und Ausstattung, Preisen, Reservierung, Lage oder Kontakt.",
 "contactHtml": "<a href=\"tel:+41799161372\">+41 79 916 13 72</a> · <a href=\"mailto:info@chalet-zen.com\">info@chalet-zen.com</a>",
 "rules": [
  {
   "k": [
    "prix",
    "preis",
    "tarif",
    "kosten",
    "wieviel",
    "wie viel",
    "teuer",
    "franken",
    " chf "
   ],
   "a": "Die Preise nennen wir <strong>auf Anfrage</strong>. Schreiben Sie an <a href=\"mailto:info@chalet-zen.com\">info@chalet-zen.com</a> oder rufen Sie an: <a href=\"tel:+41799161372\">+41 79 916 13 72</a>."
  },
  {
   "k": [
    "reserv",
    "buch",
    "anfrage",
    "verfuegbar",
    "termin",
    "mieten",
    "miete"
   ],
   "a": "Nutzen Sie das <a href=\"#kontakt\">Anfrageformular</a> oder kontaktieren Sie uns direkt: <a href=\"tel:+41799161372\">+41 79 916 13 72</a> · <a href=\"mailto:info@chalet-zen.com\">info@chalet-zen.com</a>."
  },
  {
   "k": [
    "penthouse",
    "16 gaeste",
    "zusammen"
   ],
   "a": "Neben dem privaten Chalet gibt es ein benachbartes Penthouse. Beide lassen sich einzeln oder zusammen mieten, gemeinsam für bis zu 16 Gäste. Mehr dazu im Bereich <a href=\"#penthouse\">Penthouse</a>."
  },
  {
   "k": [
    "lage",
    "adresse",
    "wo ",
    "zermatt",
    "piste",
    "lift",
    "matterhorn",
    "zentrum",
    "anfahrt",
    "ort"
   ],
   "a": "Zen Steckenstrasse 60, 3920 Zermatt. Das Chalet liegt rund 100 m von der Piste und vom Hauptlift Richtung Klein-Matterhorn-Gletscher entfernt, das Zentrum ist in wenigen Minuten erreichbar."
  },
  {
   "k": [
    "kontakt",
    "telefon",
    "anrufen",
    "mail",
    "erreichen",
    "nummer"
   ],
   "a": "Telefon: <a href=\"tel:+41799161372\">+41 79 916 13 72</a> · E-Mail: <a href=\"mailto:info@chalet-zen.com\">info@chalet-zen.com</a>."
  },
  {
   "k": [
    "chalet",
    "ausstattung",
    "zimmer",
    "schlafzimmer",
    "bad",
    "sauna",
    "jacuzzi",
    "whirlpool",
    "gaeste",
    "personen",
    "angebot",
    "leistung",
    "service",
    "reinigung",
    "koch",
    "fruehstueck",
    "massage",
    "salon"
   ],
   "a": "Das Zen Chalet bietet Platz für 10 Gäste: 4 Schlafzimmer, 5 Badezimmer, zwei Salons, Massageraum, Outdoor-Jacuzzi und Sauna in der Gondel. Drei Schlafzimmer haben einen Südbalkon mit Matterhornblick. Im Winter gibt es tägliche Reinigung; privater Koch oder Frühstück auf Anfrage."
  },
  {
   "k": [
    "hallo",
    "guten tag",
    "gruezi",
    "guten abend",
    "guten morgen",
    "servus"
   ],
   "a": "Guten Tag! Ich informiere Sie über das Chalet, Preise, Reservierung, Lage und Kontakt."
  }
 ],
 "S": {
  "open": "Menü öffnen",
  "close": "Menü schliessen",
  "errNom": "Bitte geben Sie Ihren Namen an.",
  "errMail": "Bitte geben Sie eine gültige E-Mail-Adresse an.",
  "demo": "Demo-Modus: Es wurde keine Anfrage gesendet.",
  "real": "Für eine echte Anfrage kontaktieren Sie uns direkt:"
 }
};
  var S = CFG.S;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Menu mobile */
  var burger = $('.burger'), nav = $('#menu');
  function closeMenu() {
    nav.classList.remove('open'); document.body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', S.open);
  }
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? S.close : S.open);
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  /* Formulaire démo : validation locale, aucun envoi */
  var form = $('#contact-form') || $('form[novalidate]'), result = $('#form-result');
  function setErr(id, msg) {
    var f = $('#' + id), e = $('#e-' + id.slice(2));
    if (msg) { f.setAttribute('aria-invalid', 'true'); if (e) e.textContent = msg; }
    else { f.removeAttribute('aria-invalid'); if (e) e.textContent = ''; }
    return !msg;
  }
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = true, first = null;
      function chk(id, msg) { var r = setErr(id, msg); if (!r && !first) first = $('#' + id); ok = ok && r; }
      chk('f-nom', $('#f-nom').value.trim() ? '' : S.errNom);
      chk('f-mail', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#f-mail').value.trim()) ? '' : S.errMail);
      if (!ok) { result.hidden = true; first.focus(); return; }
      result.innerHTML = '<strong>' + S.demo + '</strong><p>' + S.real + ' ' + CFG.contactHtml + '</p>';
      result.hidden = false;
      if (result.scrollIntoView) result.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    ['f-nom', 'f-mail'].forEach(function (id) {
      $('#' + id).addEventListener('input', function () { setErr(id, ''); });
    });
  }

  /* Assistant par règles (aucune IA générative, aucun appel réseau) */
  var toggle = $('#bot-toggle'), panel = $('#bot-panel'), log = $('#bot-log'), bform = $('#bot-form'), input = $('#bot-input');
  function norm(s) { return ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, ' ') + ' '; }
  function add(html, me) {
    var d = document.createElement('div');
    d.className = 'msg ' + (me ? 'me' : 'bot-m');
    if (me) d.textContent = html; else d.innerHTML = html;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  /* Mot-clé : sous-chaîne ; entouré d'espaces = mot entier */
  function kw(k) { return (/^\s/.test(k) ? ' ' : '') + norm(k).trim() + (/\s$/.test(k) ? ' ' : ''); }
  function answer(q) {
    var n = norm(q), i, j;
    for (i = 0; i < CFG.rules.length; i++)
      for (j = 0; j < CFG.rules[i].k.length; j++)
        if (n.indexOf(kw(CFG.rules[i].k[j])) > -1) return CFG.rules[i].a;
    return CFG.fallback;
  }
  function ask(q) { if (!q.trim()) return; add(q, true); add(answer(q)); }
  $$('#bot-chips button').forEach(function (b) {
    b.addEventListener('click', function () { ask(b.textContent); });
  });
  add(CFG.greeting);
  function setBot(open) {
    panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open));
    if (open) input.focus(); else toggle.focus();
  }
  toggle.addEventListener('click', function () { setBot(panel.hidden); });
  $('.bot-close').addEventListener('click', function () { setBot(false); });
  bform.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; input.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!panel.hidden) setBot(false);
    if (nav && nav.classList.contains('open')) { closeMenu(); burger.focus(); }
  });
})();
