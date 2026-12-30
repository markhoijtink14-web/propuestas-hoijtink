(function () {
  'use strict';
  var CFG = {
 "lang": "fr",
 "botName": "Assistant Lauber Nautic",
 "chips": [
  "Nos services",
  "Prix",
  "Prendre RDV",
  "Permis bateau",
  "Où sommes-nous ?",
  "Contact"
 ],
 "greeting": "Bonjour, je suis l'assistant du chantier Lauber Nautic. Que souhaitez-vous savoir ?",
 "fallback": "Je n'ai pas bien compris. Je peux vous renseigner sur : nos services, les prix, la prise de rendez-vous, le permis bateau, la situation du chantier ou le contact.",
 "contactHtml": "<a href=\"tel:+41798437244\">+41 79 843 72 44</a> · <a href=\"mailto:info@lauber-nautic.ch\">info@lauber-nautic.ch</a>",
 "rules": [
  {
   "k": [
    "prix",
    "tarif",
    "cout",
    "combien",
    "devis",
    "budget",
    "euro"
   ],
   "a": "Les tarifs sont communiqués <strong>sur demande</strong>. <a href=\"#contact\">Faites votre demande</a>, appelez le <a href=\"tel:+41798437244\">+41 79 843 72 44</a> ou écrivez à <a href=\"mailto:info@lauber-nautic.ch\">info@lauber-nautic.ch</a>."
  },
  {
   "k": [
    "permis",
    "amobateau",
    "formation",
    "cours",
    "ecole",
    "categorie"
   ],
   "a": "Cours de permis bateau à moteur catégorie A, reconnus par Amobateau. Comptez 15 à 25 h de formation recommandées, de avril à octobre. Voir la section <a href=\"#permis\">Permis bateau</a>."
  },
  {
   "k": [
    "location",
    "louer",
    "bateau ecole"
   ],
   "a": "Le chantier propose bateau-école et location : le bateau-école se loue pour jusqu'à 6 personnes. Tarifs sur demande : <a href=\"tel:+41798437244\">+41 79 843 72 44</a>."
  },
  {
   "k": [
    "stockage",
    "hivernage",
    "hiver",
    "vigilance",
    "surveillance",
    "hangar"
   ],
   "a": "Stockage et hivernage en intérieur « premium », avec vidéosurveillance. Voir <a href=\"#stockage\">Stockage &amp; hivernage</a>."
  },
  {
   "k": [
    "rdv",
    "rendez",
    "reserv",
    "reservation",
    "prendre"
   ],
   "a": "Pour prendre rendez-vous, remplissez le <a href=\"#contact\">formulaire</a> (mode démo), appelez le <a href=\"tel:+41798437244\">+41 79 843 72 44</a> ou écrivez à <a href=\"mailto:info@lauber-nautic.ch\">info@lauber-nautic.ch</a>."
  },
  {
   "k": [
    "adresse",
    "situe",
    " ou ",
    "localisation",
    "saint prex",
    "venir",
    "acces",
    "plan",
    "leman"
   ],
   "a": "Lauber Nautic, Chemin de Perreret 6, 1162 Saint-Prex (Vaud), sur l'arc lémanique, entre Genève et Montreux."
  },
  {
   "k": [
    "contact",
    "telephone",
    " tel ",
    "appeler",
    "mail",
    "joindre",
    "email",
    "e mail"
   ],
   "a": "Téléphone : <a href=\"tel:+41798437244\">+41 79 843 72 44</a> · E-mail : <a href=\"mailto:info@lauber-nautic.ch\">info@lauber-nautic.ch</a>."
  },
  {
   "k": [
    "service",
    "offre",
    "propos",
    "vente",
    "neuf",
    "occasion",
    "marque",
    "finnmaster",
    "quarken",
    "grandezza",
    "trimarchi",
    "entretien",
    "reparation",
    "construction",
    "restauration",
    "bateau"
   ],
   "a": "Le chantier propose : vente de bateaux neufs (Finnmaster, Quarken, Grandezza, Trimarchi) et d'occasion, entretien et réparation, construction et restauration, bateau-école et location, stockage et hivernage. Voir <a href=\"#chantier\">Le chantier</a>."
  },
  {
   "k": [
    "bonjour",
    "salut",
    "hello",
    "bonsoir",
    "coucou"
   ],
   "a": "Bonjour ! Je peux vous renseigner sur les services, les prix, le rendez-vous, le permis bateau, la situation ou le contact."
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
