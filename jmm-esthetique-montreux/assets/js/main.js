(function () {
  'use strict';
  var CFG = {
 "lang": "fr",
 "botName": "Assistant JMM Esthétique",
 "chips": [
  "Nos soins",
  "Prix",
  "Rendez-vous",
  "Où êtes-vous ?",
  "Horaires",
  "Contact"
 ],
 "greeting": "Bonjour, je suis l'assistant de JMM Esthétique Montreux. Que souhaitez-vous savoir ?",
 "fallback": "Je n'ai pas bien compris, mais je peux vous renseigner sur : les soins, les prix, la prise de rendez-vous, l'adresse, les horaires ou le contact.",
 "contactHtml": "<a href=\"tel:+41219637763\">+41 21 963 77 63</a> (dermatologie) · <a href=\"tel:+41775351375\">+41 77 535 13 75</a> (esthétique) · <a href=\"mailto:jmmesthetiquemontreux@bluewin.ch\">jmmesthetiquemontreux@bluewin.ch</a>",
 "rules": [
  {
   "k": [
    "prix",
    "tarif",
    "cout",
    "combien",
    "budget",
    "devis"
   ],
   "a": "Les tarifs sont communiqués <strong>sur demande</strong>. Contactez le cabinet : <a href=\"tel:+41775351375\">+41 77 535 13 75</a> (esthétique) ou <a href=\"mailto:jmmesthetiquemontreux@bluewin.ch\">jmmesthetiquemontreux@bluewin.ch</a>."
  },
  {
   "k": [
    "rendez",
    "rdv",
    "reserv",
    "consultation",
    "prendre"
   ],
   "a": "Pour prendre rendez-vous, utilisez le <a href=\"#contact\">formulaire de contact</a> ou appelez : dermatologie <a href=\"tel:+41219637763\">+41 21 963 77 63</a>, esthétique <a href=\"tel:+41775351375\">+41 77 535 13 75</a>."
  },
  {
   "k": [
    "horaire",
    "ouvert",
    "heure",
    "quand"
   ],
   "a": "Le cabinet est ouvert du lundi au vendredi, de 8h00 à 12h00 et de 14h00 à 18h00."
  },
  {
   "k": [
    "adresse",
    "situe",
    "ou etes",
    "localisation",
    "montreux",
    "acces",
    "venir",
    "trouve"
   ],
   "a": "JMM Esthétique Montreux se trouve à la Grand'Rue 40, 1820 Montreux (Vaud, Suisse)."
  },
  {
   "k": [
    "contact",
    "telephone",
    " tel ",
    "appeler",
    "mail",
    "joindre",
    "whatsapp"
   ],
   "a": "Dermatologie : <a href=\"tel:+41219637763\">+41 21 963 77 63</a> · <a href=\"mailto:cab.medical@bluewin.ch\">cab.medical@bluewin.ch</a><br>Esthétique / WhatsApp : <a href=\"tel:+41775351375\">+41 77 535 13 75</a> · <a href=\"mailto:jmmesthetiquemontreux@bluewin.ch\">jmmesthetiquemontreux@bluewin.ch</a>"
  },
  {
   "k": [
    "soin",
    "service",
    "offre",
    "propose",
    "dermato",
    "esthetique",
    "laser",
    "peeling",
    "hydrafacial",
    "prp",
    "injection",
    "nutrition",
    "cosmetique",
    "chirurgie"
   ],
   "a": "Le cabinet propose : dermatologie, esthétique, chirurgie esthétique, nutrition et cosmétique, avec notamment des injections, lasers, peelings, Hydrafacial et PRP. Voir la section <a href=\"#soins\">Soins</a>."
  },
  {
   "k": [
    "bonjour",
    "salut",
    "hello",
    "bonsoir",
    " coucou "
   ],
   "a": "Bonjour ! Je peux vous renseigner sur les soins, les prix, les rendez-vous, l'adresse, les horaires ou le contact."
  }
 ],
 "S": {
  "open": "Ouvrir le menu",
  "close": "Fermer le menu",
  "errNom": "Veuillez indiquer votre nom.",
  "errMail": "Veuillez saisir une adresse e-mail valide.",
  "demo": "Mode démo : aucune demande n'a été envoyée.",
  "real": "Pour une demande réelle, contactez-nous :"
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
