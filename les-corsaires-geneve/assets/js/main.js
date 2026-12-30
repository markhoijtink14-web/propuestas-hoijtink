(function () {
  'use strict';
  var CFG = {
 "lang": "fr",
 "botName": "Assistant Les Corsaires",
 "chips": [
  "Nos offres",
  "Prix",
  "Réservation",
  "Où sommes-nous ?",
  "Contact"
 ],
 "greeting": "Bonjour ! Je peux vous renseigner sur la location, les cours, les prix, la réservation, la situation ou le contact.",
 "fallback": "Je n'ai pas bien compris. Je peux vous parler de : nos offres (location et cours), les prix, la réservation, la situation du port ou le contact.",
 "contactHtml": "<a href=\"tel:+41227354300\">+41 22 735 43 00</a> · <a href=\"mailto:info@lescorsaires.ch\">info@lescorsaires.ch</a>",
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
   "a": "Les tarifs sont communiqués <strong>sur demande</strong>. Écrivez-nous via le <a href=\"#reserver\">formulaire</a>, au <a href=\"tel:+41227354300\">+41 22 735 43 00</a> ou à <a href=\"mailto:info@lescorsaires.ch\">info@lescorsaires.ch</a>."
  },
  {
   "k": [
    "reserv",
    "rendez",
    "disponib",
    "date",
    "louer"
   ],
   "a": "Pour réserver, utilisez le <a href=\"#reserver\">formulaire de contact</a> (version démo) ou appelez le <a href=\"tel:+41227354300\">+41 22 735 43 00</a>. Écrivez aussi à <a href=\"mailto:info@lescorsaires.ch\">info@lescorsaires.ch</a>. Ouvert 7 j/7 de mars à octobre."
  },
  {
   "k": [
    "offre",
    "service",
    "location",
    "cours",
    "voile",
    "moteur",
    "permis",
    "ecole",
    "flotte",
    "bateau",
    "navigation",
    "propos"
   ],
   "a": "Les Corsaires proposent la <strong>location de bateaux</strong> (avec ou sans permis), des <strong>cours de bateau à moteur</strong> et des <strong>cours de voile</strong>, collectifs ou personnalisés. La flotte compte plus de cinquante embarcations. Voir <a href=\"#sur-leau\">nos offres</a>."
  },
  {
   "k": [
    "adresse",
    "situation",
    "situe",
    "ou etes",
    "ou sommes",
    "venir",
    "acces",
    "port",
    "quai",
    "geneve",
    "localisation",
    "horaire",
    "ouvert",
    "ouverture",
    "saison"
   ],
   "a": "Quai Gustave-Ador 33, 1207 Genève. Ouvert sept jours sur sept, de mars à octobre. Voir <a href=\"#port\">le port</a>."
  },
  {
   "k": [
    "contact",
    "telephone",
    "appeler",
    "mail",
    "joindre",
    "email",
    " tel "
   ],
   "a": "Téléphone : <a href=\"tel:+41227354300\">+41 22 735 43 00</a> · E-mail : <a href=\"mailto:info@lescorsaires.ch\">info@lescorsaires.ch</a>."
  },
  {
   "k": [
    "bonjour",
    "salut",
    "hello",
    "bonsoir",
    "coucou"
   ],
   "a": "Bonjour ! Je peux vous renseigner sur nos offres, les prix, la réservation, la situation du port ou le contact."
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
