/* Domaine Christian Dugon — configuration de l'assistant (aucune IA générative) */
var CONFIG = {
  contact: { tels: [['024 441 35 01', '+41244413501'], ['078 720 93 03', '+41787209303'], ['079 410 17 87', '+41794101787']], mail: 'c.dugon@bluewin.ch' },
  greeting: 'Bonjour, je suis l’assistant du Domaine Dugon. Je peux répondre sur le domaine, la gamme, la dégustation, l’accès ou le contact.',
  chips: ['Quels vins ?', 'Dégustation et horaires', 'Où êtes-vous ?', 'Contact', 'Prix', 'Quel vin pour un plat ?', 'Le vignoble'],
  fallback: 'Je n’ai pas bien compris. Je peux répondre sur : <a href="#vins">la gamme et les cépages</a>, <a href="#degustation">la dégustation et les horaires</a>, <a href="#domaine">le domaine et le vignoble</a>, la localisation, le <a href="#contact">contact</a> ou les prix.',
  intents: [
    { keys: ['poisson', 'lac', 'fromage', 'viande', 'gibier', 'plat', 'accord', 'accompagner', 'aperitif', 'apero', 'dessert', 'repas', 'blanc', 'rouge', 'rose', 'goût', 'gout'],
      answer: 'Je n’ai pas la liste détaillée des cuvées : le domaine cultive environ 20 cépages et présente sa gamme complète sur place. Pour un accord avec votre plat, le mieux est de demander conseil au domaine : <a href="#contact">contact</a> ou <a href="#degustation">demande de dégustation</a>.' },
    { keys: ['vin', 'vins', 'cepage', 'cepages', 'carte', 'bouteille', 'millesime', 'gamme', 'proposez', 'concours', 'prime', 'primes', 'medaille'],
      answer: 'Le domaine cultive environ <strong>20 cépages</strong> et ses vins ont été primés dans des concours. La gamme complète est présentée au domaine / sur demande. Voir <a href="#vins">la gamme</a>.' },
    { keys: ['prix', 'tarif', 'tarifs', 'cout', 'combien', 'euro', 'franc', 'chf'],
      answer: 'Tarif au domaine / sur demande. Voir <a href="#contact">les coordonnées</a>.' },
    { keys: ['degustation', 'deguster', 'visite', 'visiter', 'horaire', 'horaires', 'ouvert', 'ouverture', 'rendez', 'reserver', 'reservation', 'groupe', 'groupes'],
      answer: 'Le domaine accueille dégustations et groupes. Horaires : <strong>sur demande / sur rendez-vous</strong>. Faites une demande via <a href="#degustation">le formulaire</a> (mode démo) ou appelez le <a href="tel:+41244413501">024 441 35 01</a>.' },
    { keys: ['ou etes', 'ou est', 'ou se', 'adresse', 'acces', 'localisation', 'situe', 'trouver', 'bofflens', 'orbe', 'venir', 'agiez', 'corcelles'],
      answer: 'Le domaine est au <strong>Derrière l’Eglise 8, 1353 Bofflens</strong> (Vaud, Côtes de l’Orbe). Les vignes sont à Corcelles-sur-Chavornay (3 ha) et Agiez (1 ha).' },
    { keys: ['contact', 'contacter', 'telephone', 'tel', 'appeler', 'mail', 'email', 'courriel', 'ecrire', 'joindre', 'numero'],
      answer: 'Téléphone : <a href="tel:+41244413501">024 441 35 01</a>, <a href="tel:+41787209303">078 720 93 03</a> ou <a href="tel:+41794101787">079 410 17 87</a>. E-mail : <a href="mailto:c.dugon@bluewin.ch">c.dugon@bluewin.ch</a>.' },
    { keys: ['histoire', 'domaine', 'vignoble', 'vigne', 'vignes', 'depuis', 'hectare', 'hectares', 'surface', 'cep', 'ceps', 'densite', 'christian', 'stephanie', 'famille'],
      answer: 'Le domaine se développe depuis <strong>1982</strong> dans les Côtes de l’Orbe : 3 ha à Corcelles-sur-Chavornay + 1 ha à Agiez, environ 20 cépages, densité limitée à 7&#160;500 ceps/ha. Il est dirigé par Christian et Stéphanie. Voir <a href="#domaine">le domaine</a>.' },
    { keys: ['bonjour', 'salut', 'bonsoir', 'merci', 'hello'],
      answer: 'Avec plaisir ! Que souhaitez-vous savoir : le domaine, la gamme, la dégustation, l’accès ou le contact ?' }
  ]
};

/* ---------- Moteur commun : menu, filtres, formulaire démo, assistant par règles ---------- */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var norm = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').toLowerCase(); };

  /* Menu mobile */
  var burger = $('.burger'), nav = $('.nav');
  if (burger && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  }

  /* Filtres */
  var chips = $$('[data-filter]');
  if (chips.length) {
    var items = $$('[data-type]');
    var counter = $('#vins-count');
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var f = c.getAttribute('data-filter'), n = 0;
        chips.forEach(function (o) { var on = o === c; o.classList.toggle('is-on', on); o.setAttribute('aria-pressed', String(on)); });
        items.forEach(function (it) {
          var show = f === 'tous' || it.getAttribute('data-type').split(' ').indexOf(f) > -1;
          it.hidden = !show; if (show) n++;
        });
        if (counter) counter.textContent = n + (n > 1 ? ' vins affichés' : ' vin affiché');
      });
    });
  }

  /* Formulaire démo */
  var form = $('#form-demo');
  if (form) {
    var dateIn = $('#f-date');
    if (dateIn) { var t = new Date(); dateIn.min = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); }
    var res = $('#form-result');
    var rules = [
      ['#f-nom', '#e-nom', function (v) { return v.trim().length > 1; }, 'Veuillez indiquer votre nom.'],
      ['#f-mail', '#e-mail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, 'Veuillez saisir une adresse e-mail valide.'],
      ['#f-date', '#e-date', function (v) { return !!v && (!dateIn.min || v >= dateIn.min); }, 'Veuillez choisir une date à venir.'],
      ['#f-pers', '#e-pers', function (v) { var n = parseInt(v, 10); return n >= 1 && n <= 200; }, 'Indiquez le nombre de personnes.']
    ];
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null, ok = true;
      rules.forEach(function (r) {
        var inp = $(r[0]), err = $(r[1]), good = r[2](inp.value);
        err.textContent = good ? '' : r[3];
        inp.setAttribute('aria-invalid', String(!good));
        if (good) inp.removeAttribute('aria-describedby'); else inp.setAttribute('aria-describedby', r[1].slice(1));
        if (!good) { ok = false; if (!first) first = inp; }
      });
      if (!ok) { res.hidden = true; first.focus(); return; }
      var c = CONFIG.contact;
      res.innerHTML = '<strong>Mode démo : votre demande n’a pas été envoyée.</strong> Pour réserver, contactez directement la cave au ' +
        c.tels.map(function (t) { return '<a href="tel:' + t[1] + '">' + t[0] + '</a>'; }).join(' ou ') +
        ' ou par e-mail à <a href="mailto:' + c.mail + '">' + c.mail + '</a>.';
      res.hidden = false; res.focus();
    });
  }

  /* Assistant par règles */
  var toggle = $('#bot-toggle'), panel = $('#bot-panel'), log = $('#bot-log'), input = $('#bot-input'), bform = $('#bot-form'), chipBox = $('#bot-chips');
  if (!toggle || !panel) return;
  var greeted = false;

  function add(who, html) {
    var d = document.createElement('div');
    d.className = 'msg msg-' + who;
    if (who === 'user') d.textContent = html; else d.innerHTML = html;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    return d;
  }
  function answer(q) {
    var n = ' ' + norm(q).replace(/[^a-z0-9]+/g, ' ') + ' ';
    var best = null, bestScore = 0;
    CONFIG.intents.forEach(function (it) {
      var s = 0;
      it.keys.forEach(function (k) { if (n.indexOf(' ' + k) > -1 || (k.length > 4 && n.indexOf(k) > -1)) s += k.length > 3 ? 2 : 1; });
      if (s > bestScore) { bestScore = s; best = it; }
    });
    return best ? best.answer : CONFIG.fallback;
  }
  function send(q) {
    q = q.trim(); if (!q) return;
    add('user', q);
    window.setTimeout(function () { add('bot', answer(q)); }, 250);
  }
  function openBot(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer l’assistant de cave' : 'Ouvrir l’assistant de cave');
    if (open) {
      if (!greeted) { add('bot', CONFIG.greeting); greeted = true; }
      input.focus();
    } else toggle.focus();
  }
  CONFIG.chips.forEach(function (c) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'bot-chip'; b.textContent = c;
    b.addEventListener('click', function () { send(c); });
    chipBox.appendChild(b);
  });
  toggle.addEventListener('click', function () { openBot(panel.hidden); });
  $('#bot-close').addEventListener('click', function () { openBot(false); });
  bform.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); input.value = ''; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) openBot(false); });
  log.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && a.getAttribute('href').charAt(0) === '#') panel.hidden = true, toggle.setAttribute('aria-expanded', 'false'); });
})();
