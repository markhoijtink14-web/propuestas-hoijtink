(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Menu mobile */
  var burger = $('.burger'), nav = $('#menu');
  function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Ouvrir le menu'); }
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });

  /* Filtre activités */
  var fbtns = $$('.filters button'), items = $$('#acts [data-type]');
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      fbtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      items.forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-type') === f); });
    });
  });

  /* Formulaire démo */
  var form = $('#devis-form'), result = $('#form-result');
  function setErr(id, msg) {
    var f = $('#' + id), e = $('#e-' + id.slice(2));
    if (msg) { f.setAttribute('aria-invalid', 'true'); e.textContent = msg; }
    else { f.removeAttribute('aria-invalid'); e.textContent = ''; }
    return !msg;
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var ok = true, first = null;
    function chk(id, msg) { var r = setErr(id, msg); if (!r && !first) first = $('#' + id); ok = ok && r; }
    chk('f-nom', $('#f-nom').value.trim() ? '' : 'Veuillez indiquer votre nom.');
    chk('f-mail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#f-mail').value.trim()) ? '' : 'Veuillez saisir une adresse e-mail valide.');
    chk('f-date', $('#f-date').value ? '' : 'Veuillez choisir une date.');
    var p = parseInt($('#f-pers').value, 10);
    chk('f-pers', p >= 1 && p <= 9 ? '' : 'Indiquez un nombre de personnes entre 1 et 9.');
    if (!ok) { result.hidden = true; first.focus(); return; }
    result.innerHTML = '<strong>Mode démo : aucune demande n\'a été envoyée</strong>' +
      '<p>Pour une demande réelle, contactez le club : <a href="tel:+41799253215">+41 79 925 32 15</a> · <a href="mailto:platinumseaandsky@gmail.com">platinumseaandsky@gmail.com</a></p>';
    result.hidden = false;
  });
  ['f-nom', 'f-mail', 'f-date', 'f-pers'].forEach(function (id) {
    $('#' + id).addEventListener('input', function () { setErr(id, ''); });
  });

  /* Assistant par règles */
  var toggle = $('#bot-toggle'), panel = $('#bot-panel'), log = $('#bot-log'), bform = $('#bot-form'), input = $('#bot-input'), chips = $('#bot-chips');
  var TEL = '<a href="tel:+41799253215">+41 79 925 32 15</a>', MAIL = '<a href="mailto:platinumseaandsky@gmail.com">platinumseaandsky@gmail.com</a>';
  var RULES = [
    { k: ['prix', 'tarif', 'cout', 'combien', 'devis', 'franc', 'chf', 'budget'], a: 'Tarif sur demande / devis personnalisé pour chaque sortie. <a href="#reserver">Demander un devis</a>.' },
    { k: ['skipper', 'permis', 'licence', 'capitaine', 'pilote'], a: 'Nautilus Club propose des sorties privées avec skipper pour les personnes sans permis, ainsi que le boat-sharing.' },
    { k: ['flotte', 'bateau', 'bayliner', 'vr6', 'cuddy', 'modele', 'cv', 'capacite', 'personnes'], a: 'Le bateau : Bayliner VR6 Cuddy, modèle 2024, 250 CV, jusqu’à 9 personnes skipper inclus. Voir <a href="#bateau">le bateau</a>.' },
    { k: ['itineraire', 'destination', 'activite', 'balade', 'peche', 'apero', 'coucher', 'wakeboard', 'bouee', 'ski', 'sortie', 'leman', 'lac'], a: 'Activités proposées : balade sur le Léman, pêche, apéro au coucher du soleil, wakeboard, bouée tractée et ski nautique. Voir les <a href="#activites">activités</a>.' },
    { k: ['port', 'adresse', 'localisation', 'situe', 'lutry', 'ouchy', 'vieux-stand', 'acces', 'venir', 'emplacement'], a: 'Port du Vieux-Stand, Route d’Ouchy, 1095 Lutry, emplacement 411 (Vaud, Suisse — Lac Léman).' },
    { k: ['contact', 'telephone', 'tel', 'appeler', 'mail', 'joindre', 'email', 'whatsapp'], a: 'Téléphone : ' + TEL + ' · E-mail : ' + MAIL + '.' },
    { k: ['boat-sharing', 'boat sharing', 'club', 'partage'], a: 'Nautilus Club est un club nautique sur le Lac Léman : boat-sharing et sorties privées avec skipper.' },
    { k: ['bonjour', 'salut', 'hello', 'bonsoir'], a: 'Bonjour ! Je peux vous renseigner sur le bateau, le skipper, les prix, les activités, le port ou le contact.' }
  ];
  var FALLBACK = 'Je n’ai pas bien compris, mais je peux vous renseigner sur : le bateau, le skipper et le permis, les prix et devis, les activités sur le lac, la localisation du port ou le contact.';
  var CHIPS = ['Le bateau', 'Skipper / permis', 'Prix et devis', 'Activités', 'Où est le port ?', 'Contact'];

  function norm(s) { return ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') + ' '; }
  function add(html, me) {
    var d = document.createElement('div');
    d.className = 'msg ' + (me ? 'me' : 'bot-m');
    if (me) d.textContent = html; else d.innerHTML = html;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  function answer(q) {
    var n = norm(q);
    for (var i = 0; i < RULES.length; i++) for (var j = 0; j < RULES[i].k.length; j++) if (n.indexOf(RULES[i].k[j]) > -1) return RULES[i].a;
    return FALLBACK;
  }
  function ask(q) { if (!q.trim()) return; add(q, true); add(answer(q)); }
  CHIPS.forEach(function (c) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = c;
    b.addEventListener('click', function () { ask(c); }); chips.appendChild(b);
  });
  add('Bonjour, je suis l’assistant de Nautilus Club. Que souhaitez-vous savoir ?');
  function setBot(open) {
    panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open));
    if (open) input.focus(); else toggle.focus();
  }
  toggle.addEventListener('click', function () { setBot(panel.hidden); });
  $('.bot-close').addEventListener('click', function () { setBot(false); });
  bform.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!panel.hidden) setBot(false);
    if (nav.classList.contains('open')) { closeMenu(); burger.focus(); }
  });
})();
