(function () {
  'use strict';
  var CFG = {
 "lang": "fr",
 "botName": "iSki Megève",
 "chips": [
  "Les cours",
  "Tarifs",
  "Réserver",
  "Points de rendez-vous",
  "Contact"
 ],
 "greeting": "Bonjour, je suis l'assistant d'iSki Megève. Que souhaitez-vous savoir ?",
 "fallback": "Je n'ai pas bien compris. Je peux vous renseigner sur : les cours (ski, snowboard, hors-piste, randonnée), les tarifs, la réservation, les points de rendez-vous ou le contact.",
 "contactHtml": "<a href=\"tel:+33616248062\">+33 (0)6 16 24 80 62</a> · <a href=\"mailto:iskimegeve@me.com\">iskimegeve@me.com</a>",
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
   "a": "Les tarifs sont communiqués <strong>sur demande</strong>. Écrivez-nous via le <a href=\"#reserver\">formulaire</a>, par téléphone au <a href=\"tel:+33616248062\">+33 (0)6 16 24 80 62</a> ou par e-mail : <a href=\"mailto:iskimegeve@me.com\">iskimegeve@me.com</a>."
  },
  {
   "k": [
    "reserv",
    "rendez vous pour",
    "inscri",
    "disponib",
    "date"
   ],
   "a": "Pour réserver un cours, remplissez le <a href=\"#reserver\">formulaire</a> en indiquant la date souhaitée, ou contactez l'école : <a href=\"tel:+33616248062\">+33 (0)6 16 24 80 62</a> · <a href=\"mailto:iskimegeve@me.com\">iskimegeve@me.com</a>."
  },
  {
   "k": [
    "point",
    "rdv",
    "rendez",
    "retrouv",
    "caboche",
    "princesse",
    "ski shop",
    "hotel",
    "chalet"
   ],
   "a": "Les points de rendez-vous : Mont d'Arbois, Ski Shop, La Caboche, La Princesse, ou directement à votre hôtel ou votre chalet. Voir <a href=\"#rendez-vous\">les points de rendez-vous</a>."
  },
  {
   "k": [
    "adresse",
    "situe",
    " ou ",
    "lieu",
    "megeve",
    "arbois",
    "acces",
    "venir",
    "localis"
   ],
   "a": "L'école est à Megève, au Mont d'Arbois. Aucune adresse postale n'est indiquée : pour un point de rendez-vous précis, contactez-nous au <a href=\"tel:+33616248062\">+33 (0)6 16 24 80 62</a>."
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
   "a": "Téléphone : <a href=\"tel:+33616248062\">+33 (0)6 16 24 80 62</a> · E-mail : <a href=\"mailto:iskimegeve@me.com\">iskimegeve@me.com</a>."
  },
  {
   "k": [
    "enfant",
    " age ",
    "famille",
    " ami",
    "collectif",
    "groupe",
    "niveau"
   ],
   "a": "Uniquement des cours particuliers, individuels ou pour la famille et les amis, pour adultes et enfants dès 7 ans. L'école ne propose pas de cours collectifs."
  },
  {
   "k": [
    "cours",
    "offre",
    "service",
    "ski",
    "snowboard",
    "surf",
    "hors piste",
    "freeride",
    "randonnee",
    "raquette",
    "propos",
    "activite",
    "ecole"
   ],
   "a": "L'école propose des cours particuliers de ski et de snowboard, du hors-piste et du freeride, de la randonnée à ski et des sorties en raquettes, pour adultes et enfants dès 7 ans. Voir <a href=\"#cours\">les cours</a>."
  },
  {
   "k": [
    "bonjour",
    "salut",
    "hello",
    "bonsoir",
    "coucou"
   ],
   "a": "Bonjour ! Je peux vous parler des cours, des tarifs, de la réservation, des points de rendez-vous ou du contact."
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
