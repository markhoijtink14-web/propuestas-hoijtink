/* Domaine de la Tuilière — configuration de l'assistant (aucune IA générative) */
var CONFIG = {
  contact: { tels: [['+41 21 824 15 48', '+41218241548'], ['+41 79 214 32 94', '+41792143294']], mail: 'philippe.straub@bluewin.ch' },
  greeting: 'Bonjour, je suis l’assistant du Domaine de la Tuilière. Je peux vous renseigner sur les vins, la dégustation, l’accès ou le contact.',
  chips: ['Quels vins ?', 'Dégustation et horaires', 'Où êtes-vous ?', 'Contact', 'Prix', 'Un vin pour du poisson ?'],
  fallback: 'Je n’ai pas bien compris. Je peux répondre sur : <a href="#vins">les vins et cépages</a>, <a href="#degustation">la dégustation et les horaires</a>, la localisation, le <a href="#contact">contact</a>, les prix, ou vous conseiller un vin selon votre plat.',
  intents: [
    { keys: ['poisson', 'lac', 'perche', 'fondue', 'fruits de mer', 'huitre', 'blanc', 'chasselas', 'chardonnay', 'chaponniere', 'fromage'],
      answer: 'À titre indicatif : pour un poisson du lac, le <strong>Chasselas Vinzel Grand Cru « Clos des Chaponnières » 2023</strong> ou le <strong>Chardonnay « Cuvée Tradition » 2023</strong> sont deux vins blancs du domaine. Découvrez-les dans <a href="#vins">la carte des vins</a>.' },
    { keys: ['viande', 'boeuf', 'gibier', 'grillade', 'rouge', 'pinot', 'gamay', 'charcuterie', 'roti'],
      answer: 'Pour une viande ou une charcuterie, le domaine propose deux vins rouges : le <strong>Pinot Noir</strong> et le <strong>Gamay</strong>. Voir <a href="#vins">la carte des vins</a>.' },
    { keys: ['aperitif', 'apero', 'rose', 'en ete', 'terrasse', 'pergola'],
      answer: 'Pour l’apéritif, le domaine propose un <strong>Rosé</strong>. Le caveau peut aussi servir produits du terroir et apéritif ; en été, la pergola est à disposition. Voir <a href="#degustation">dégustation &amp; visites</a>.' },
    { keys: ['vin', 'vins', 'cepage', 'cepages', 'carte', 'bouteille', 'millesime', 'gamme', 'proposez'],
      answer: 'Le domaine propose cinq vins : <strong>Chasselas Vinzel Grand Cru « Clos des Chaponnières » 2023</strong> et <strong>Chardonnay « Cuvée Tradition » 2023</strong> (blancs), un <strong>Rosé</strong>, un <strong>Pinot Noir</strong> et un <strong>Gamay</strong> (rouges). Détails : <a href="#vins">les vins</a>.' },
    { keys: ['prix', 'tarif', 'tarifs', 'cout', 'combien', 'euro', 'franc', 'chf'],
      answer: 'Tarif au domaine / sur demande. Vous pouvez nous écrire via le <a href="#contact">contact</a>.' },
    { keys: ['degustation', 'deguster', 'visite', 'visiter', 'horaire', 'horaires', 'ouvert', 'ouverture', 'rendez', 'reserver', 'reservation', 'groupe', 'caveau', 'personnes'],
      answer: 'Le caveau et sa salle de dégustation accueillent jusqu’à 20 personnes, du lundi au vendredi <strong>sur rendez-vous</strong>. Une pergola est disponible en été. Faites votre demande dans <a href="#degustation">le formulaire</a> (mode démo) ou appelez le <a href="tel:+41218241548">+41 21 824 15 48</a>.' },
    { keys: ['ou etes', 'ou est', 'ou se', 'adresse', 'acces', 'localisation', 'situe', 'trouver', 'route', 'vinzel', 'geneve', 'lausanne', 'venir'],
      answer: 'Le domaine est au <strong>Chemin de la Tuilière 8, 1184 Vinzel</strong> (Vaud, La Côte), entre Genève et Lausanne.' },
    { keys: ['contact', 'contacter', 'telephone', 'tel', 'appeler', 'mail', 'email', 'courriel', 'ecrire', 'joindre', 'numero'],
      answer: 'Téléphone : <a href="tel:+41218241548">+41 21 824 15 48</a> ou <a href="tel:+41792143294">+41 79 214 32 94</a>. E-mail : <a href="mailto:philippe.straub@bluewin.ch">philippe.straub@bluewin.ch</a>.' },
    { keys: ['histoire', 'famille', 'straub', 'domaine', 'depuis', 'tonnelier', 'hectare', 'surface'],
      answer: 'Fondée en 1870 par Jean Straub, maître tonnelier, la maison est dirigée par Philippe Straub depuis 1991. Le domaine compte 18 ha dont 2,6 ha de vigne. Lire <a href="#domaine">l’histoire du domaine</a>.' },
    { keys: ['bonjour', 'salut', 'bonsoir', 'merci', 'hello'],
      answer: 'Avec plaisir ! Que souhaitez-vous savoir : les vins, la dégustation, l’accès ou le contact ?' }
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
