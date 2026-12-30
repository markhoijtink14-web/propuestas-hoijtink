(function () {
  'use strict';
  var CFG = {
 "lang": "fr",
 "botName": "Assistant Chalet 345",
 "chips": [
  "Le chalet",
  "Tarifs",
  "Réserver",
  "Où se trouve-t-il ?",
  "Contact"
 ],
 "greeting": "Bonjour, je suis l'assistant de Chalet 345. Que souhaitez-vous savoir ?",
 "fallback": "Je n'ai pas bien compris, mais je peux vous renseigner sur : le chalet et ses espaces, les tarifs, la réservation, la situation aux Gets ou le contact.",
 "contactHtml": "<a href=\"tel:+447932373255\">+44 (0)7932 373 255</a> · <a href=\"mailto:vantulder@hotmail.co.uk\">vantulder@hotmail.co.uk</a>",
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
   "a": "Les tarifs sont communiqués <strong>sur demande</strong>. Envoyez vos dates via le <a href=\"#reserver\">formulaire</a>, par téléphone au <a href=\"tel:+447932373255\">+44 (0)7932 373 255</a> ou par e-mail : <a href=\"mailto:vantulder@hotmail.co.uk\">vantulder@hotmail.co.uk</a>."
  },
  {
   "k": [
    "reserv",
    "disponib",
    "sejour",
    "dates",
    "arrivee",
    "louer",
    "location"
   ],
   "a": "Le chalet se loue en usage exclusif. Pour réserver, remplissez le <a href=\"#reserver\">formulaire</a> avec votre date d'arrivée souhaitée, ou contactez le propriétaire au <a href=\"tel:+447932373255\">+44 (0)7932 373 255</a> / <a href=\"mailto:vantulder@hotmail.co.uk\">vantulder@hotmail.co.uk</a>."
  },
  {
   "k": [
    "situe",
    "adresse",
    "ou est",
    "ou se",
    "les gets",
    "acces",
    "remontee",
    "centre",
    "pied",
    "localisation",
    "venir"
   ],
   "a": "Le chalet est aux Gets, en Haute-Savoie, à cinq minutes à pied des remontées mécaniques et du centre, avec des vues plein sud sur la station. Voir la <a href=\"#situation\">situation</a>."
  },
  {
   "k": [
    "contact",
    "telephone",
    "appeler",
    "mail",
    "joindre",
    "whatsapp",
    " tel "
   ],
   "a": "Téléphone : <a href=\"tel:+447932373255\">+44 (0)7932 373 255</a> · E-mail : <a href=\"mailto:vantulder@hotmail.co.uk\">vantulder@hotmail.co.uk</a>."
  },
  {
   "k": [
    "chalet",
    "offre",
    "propose",
    "propos",
    "service",
    "chambre",
    "personne",
    "sauna",
    "cheminee",
    "poele",
    "terrasse",
    "espace",
    "equipement",
    "etoile",
    "salle",
    "niveau",
    "autonomie"
   ],
   "a": "Chalet de luxe cinq étoiles en usage exclusif, en autonomie (self-catering) : trois niveaux, cinq chambres, jusqu'à dix personnes, cheminée à bois, sauna, grande terrasse, salle de TV et de jeux et vues plein sud sur Les Gets. Voir les <a href=\"#espaces\">espaces</a>."
  },
  {
   "k": [
    "bonjour",
    "salut",
    "hello",
    "bonsoir",
    "coucou"
   ],
   "a": "Bonjour ! Je peux vous renseigner sur le chalet, les tarifs, la réservation, la situation ou le contact."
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
