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

  /* Filtre flotte */
  var fbtns = $$('.filters button'), items = $$('[data-type]'), sub = $('.sub');
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      fbtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      items.forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-type') === f); });
      sub.hidden = (f === 'tarif');
    });
  });

  /* Pré-sélection du bateau */
  $$('[data-boat]').forEach(function (a) {
    a.addEventListener('click', function () { $('#f-bateau').value = a.getAttribute('data-boat'); });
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
    var m = $('#f-mail').value.trim();
    chk('f-mail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m) ? '' : 'Veuillez saisir une adresse e-mail valide.');
    chk('f-date', $('#f-date').value ? '' : 'Veuillez choisir une date.');
    var p = parseInt($('#f-pers').value, 10);
    chk('f-pers', p >= 1 ? '' : 'Veuillez indiquer le nombre de personnes.');
    if (!ok) { result.hidden = true; first.focus(); return; }
    result.innerHTML = '<strong>Mode démo : aucune demande n\'a été envoyée</strong>' +
      '<p>Pour une demande réelle, contactez l\'agence : <a href="tel:+33493497404">04 93 49 74 04</a> · <a href="mailto:info@winnerboat.com">info@winnerboat.com</a></p>';
    result.hidden = false;
  });
  ['f-nom', 'f-mail', 'f-date', 'f-pers'].forEach(function (id) {
    $('#' + id).addEventListener('input', function () { setErr(id, ''); });
  });

  /* Assistant par règles */
  var toggle = $('#bot-toggle'), panel = $('#bot-panel'), log = $('#bot-log'), bform = $('#bot-form'), input = $('#bot-input'), chips = $('#bot-chips');
  var TEL = '<a href="tel:+33493497404">04 93 49 74 04</a>', MAIL = '<a href="mailto:info@winnerboat.com">info@winnerboat.com</a>';
  var RULES = [
    { k: ['prix', 'tarif', 'cout', 'combien', 'devis', 'euro', 'budget'], a: 'Tarifs officiels TTC par jour : Saxdor 320 GTO 1 950 € · Riviera 4600 Sport 2 700 € · Prestige 460 2 900 € · Cap Camarat 10.50 WA 1 650 €. Pour les autres modèles, le tarif est communiqué sur demande : <a href="#devis">demander un devis</a>.' },
    { k: ['skipper', 'permis', 'equipage', 'capitaine'], a: 'Les sorties se font avec skipper. Saxdor 320 GTO : skipper obligatoire. Riviera 4600 Sport : uniquement avec skipper professionnel. Prestige 460 : skipper inclus. Pour les autres modèles, contactez l’agence : ' + TEL + '.' },
    { k: ['flotte', 'bateau', 'yacht', 'modele', 'saxdor', 'riviera', 'prestige', 'camarat', 'absolute', 'sessa', 'merry', 'regina', 'fim'], a: 'La flotte : Saxdor 320 GTO, Riviera 4600 Sport, Prestige 460, Cap Camarat 10.50 WA, ainsi que Merry Fisher 1295, FIM Regina 500, Sessa Key Largo 34, Absolute 56 Hard Top et Absolute 60 Fly (tarif sur demande). Voir la <a href="#flotte">section flotte</a>.' },
    { k: ['itineraire', 'destination', 'activite', 'balade', 'sortie', 'lerins', 'iles', 'esterel', 'antibes', 'tropez', 'monaco', 'villefranche', 'excursion'], a: 'Au départ du Port de La Napoule : Îles de Lérins (~15 min), Massif de l’Estérel &amp; Cap d’Antibes (~30 min), Saint-Tropez &amp; Villefranche / Monaco (~1 h). Voir les <a href="#destinations">destinations</a>.' },
    { k: ['port', 'adresse', 'localisation', 'situe', 'napoule', 'cannes', 'acces', 'venir'], a: 'Baie de Cannes, Port de La Napoule, F-06210 Mandelieu-la-Napoule (France).' },
    { k: ['contact', 'telephone', 'tel', 'appeler', 'mail', 'joindre', 'email'], a: 'Téléphone : ' + TEL + ' · E-mail : ' + MAIL + '.' },
    { k: ['bonjour', 'salut', 'hello', 'bonsoir'], a: 'Bonjour ! Je peux vous renseigner sur la flotte, le skipper, les tarifs, les destinations, le port ou le contact.' }
  ];
  var FALLBACK = 'Je n’ai pas bien compris, mais je peux vous renseigner sur : la flotte, le skipper et le permis, les prix et devis, les destinations, la localisation du port ou le contact.';
  var CHIPS = ['La flotte', 'Skipper / permis', 'Prix et devis', 'Destinations', 'Où est le port ?', 'Contact'];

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
  add('Bonjour, je suis l’assistant de Winner Boat. Que souhaitez-vous savoir ?');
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
