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
  var fbtns = $$('.filters button'), items = $$('#grid [data-type]');
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      fbtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      items.forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-type') === f); });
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
    chk('f-mail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#f-mail').value.trim()) ? '' : 'Veuillez saisir une adresse e-mail valide.');
    chk('f-date', $('#f-date').value ? '' : 'Veuillez choisir une date.');
    var p = parseInt($('#f-pers').value, 10);
    chk('f-pers', p >= 1 ? '' : 'Veuillez indiquer le nombre de personnes.');
    if (!ok) { result.hidden = true; first.focus(); return; }
    result.innerHTML = '<strong>Mode démo : aucune demande n\'a été envoyée</strong>' +
      '<p>Pour une demande réelle, contactez l\'agence :</p><ul>' +
      '<li>Bureau : <a href="tel:+33494544978">+33 (0)4 94 54 49 78</a></li>' +
      '<li>Pauline : <a href="tel:+33628847578">06 28 84 75 78</a></li>' +
      '<li>Xavier : <a href="tel:+33628847577">06 28 84 75 77</a></li>' +
      '<li><a href="mailto:aaznautisme.santalucia@gmail.com">aaznautisme.santalucia@gmail.com</a></li></ul>';
    result.hidden = false;
  });
  ['f-nom', 'f-mail', 'f-date', 'f-pers'].forEach(function (id) {
    $('#' + id).addEventListener('input', function () { setErr(id, ''); });
  });

  /* Assistant par règles */
  var toggle = $('#bot-toggle'), panel = $('#bot-panel'), log = $('#bot-log'), bform = $('#bot-form'), input = $('#bot-input'), chips = $('#bot-chips');
  var CONTACT = 'Bureau <a href="tel:+33494544978">+33 (0)4 94 54 49 78</a> · Pauline <a href="tel:+33628847578">06 28 84 75 78</a> · Xavier <a href="tel:+33628847577">06 28 84 75 77</a> · <a href="mailto:aaznautisme.santalucia@gmail.com">aaznautisme.santalucia@gmail.com</a>';
  var RULES = [
    { k: ['prix', 'tarif', 'cout', 'combien', 'devis', 'euro', 'budget', 'saison'], a: 'Tarif affiché : Fanale 700 à 510 € / jour en basse saison et 610 € / jour en haute saison. Pour tous les autres modèles, le tarif est communiqué sur demande : <a href="#devis">demander un devis</a>.' },
    { k: ['skipper', 'permis', 'equipage', 'capitaine', 'licence'], a: 'A à Z Nautisme loue ses bateaux avec ou sans équipage. Pour les conditions précises, contactez le bureau : <a href="tel:+33494544978">+33 (0)4 94 54 49 78</a>.' },
    { k: ['flotte', 'bateau', 'modele', 'fanale', 'karnic', 'marlin', 'abaco', 'ocqueteau', 'camarat', 'selva', 'quicksilver', 'semi-rigide', 'location', 'louer'], a: 'La flotte : Fanale 700, Karnic SL602, Marlin 24 SR, Ocqueteau Abaco 800, Jeanneau Cap Camarat 555WA, Selva D 6.50 Family, Quicksilver 675 Open et Fanale 600. Voir <a href="#flotte">la flotte</a>.' },
    { k: ['itineraire', 'destination', 'activite', 'balade', 'sortie', 'extra', 'bouee', 'ski', 'wakeboard', 'service', 'vente', 'entretien', 'gardiennage'], a: 'En extras : bouée tractée, ski nautique et wakeboard. L’agence propose aussi la vente, l’entretien et le gardiennage. Voir <a href="#extras">les extras</a>.' },
    { k: ['port', 'adresse', 'localisation', 'situe', 'raphael', 'santa', 'lucia', 'quai', 'acces', 'venir'], a: 'Port Santa Lucia, Quai d’honneur, 83700 Saint-Raphaël (Var, France).' },
    { k: ['contact', 'telephone', 'tel', 'appeler', 'mail', 'joindre', 'email', 'pauline', 'xavier', 'bureau'], a: CONTACT + '.' },
    { k: ['bonjour', 'salut', 'hello', 'bonsoir'], a: 'Bonjour ! Je peux vous renseigner sur la flotte, l’équipage, les tarifs, les extras, le port ou le contact.' }
  ];
  var FALLBACK = 'Je n’ai pas bien compris, mais je peux vous renseigner sur : la flotte, l’équipage et le permis, les prix et devis, les extras et services, la localisation du port ou le contact.';
  var CHIPS = ['La flotte', 'Avec ou sans équipage', 'Prix et devis', 'Extras', 'Où est le port ?', 'Contact'];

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
  add('Bonjour, je suis l’assistant d’A à Z Nautisme. Que souhaitez-vous savoir ?');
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
