(function () {
  'use strict';
  var CFG = {
 "lang": "fr",
 "botName": "Assistant Chamonix Ski",
 "chips": [
  "Notre offre",
  "Prix",
  "Réserver",
  "Où êtes-vous ?",
  "Horaires",
  "Contact"
 ],
 "greeting": "Bonjour, je suis l'assistant de Chamonix Ski. Que souhaitez-vous savoir ?",
 "fallback": "Je n'ai pas bien compris. Je peux vous renseigner sur : l'offre de location, les prix, la réservation, l'adresse et les horaires, ou le contact.",
 "contactHtml": "<a href=\"tel:+33450555480\">+33 (0)4 50 55 54 80</a> · <a href=\"mailto:contact@chamonixski.com\">contact@chamonixski.com</a>",
 "rules": [
  {
   "k": [
    "prix",
    "tarif",
    "cout",
    "combien",
    "budget",
    "euro"
   ],
   "a": "Les tarifs : Sur demande. Écrivez-nous via le <a href=\"#reserver\">formulaire</a>, par e-mail à <a href=\"mailto:contact@chamonixski.com\">contact@chamonixski.com</a> ou appelez le <a href=\"tel:+33450555480\">+33 (0)4 50 55 54 80</a>."
  },
  {
   "k": [
    "reserv",
    "booking",
    "louer ma",
    "date"
   ],
   "a": "Vous pouvez réserver en ligne. Le 7ème jour de location est offert. Envoyez aussi votre demande via le <a href=\"#reserver\">formulaire</a> ou appelez le <a href=\"tel:+33450555480\">+33 (0)4 50 55 54 80</a>."
  },
  {
   "k": [
    "horaire",
    "ouvert",
    "ouverture",
    "heure"
   ],
   "a": "Le magasin est ouvert 7j/7, de 8h00 à 19h30 en saison d'hiver."
  },
  {
   "k": [
    "adresse",
    "situe",
    "ou etes",
    "ou est",
    "acces",
    "localisation",
    "venir",
    "centre"
   ],
   "a": "117 Route des Pècles, 74400 Chamonix, à deux pas du centre-ville. Voir la section <a href=\"#acces\">Accès</a>."
  },
  {
   "k": [
    "contact",
    "telephone",
    " tel ",
    "appeler",
    "mail",
    "joindre"
   ],
   "a": "Téléphone : <a href=\"tel:+33450555480\">+33 (0)4 50 55 54 80</a> · E-mail : <a href=\"mailto:contact@chamonixski.com\">contact@chamonixski.com</a>."
  },
  {
   "k": [
    "offre",
    "propose",
    "propos",
    "service",
    "location",
    "ski",
    "snowboard",
    "surf",
    "atelier",
    "magasin",
    "materiel",
    "7eme",
    "offert",
    "gratuit"
   ],
   "a": "Nous proposons la location de skis et de snowboards, dans un magasin avec atelier. Réservation en ligne possible, et le 7ème jour de location est offert. Voir la <a href=\"#offre\">section offre</a>."
  },
  {
   "k": [
    "bonjour",
    "salut",
    "hello",
    "bonsoir",
    "coucou"
   ],
   "a": "Bonjour ! Je peux vous renseigner sur l'offre de location, les prix, la réservation, l'adresse, les horaires ou le contact."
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
