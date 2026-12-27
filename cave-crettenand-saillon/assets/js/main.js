/* Cave Pierre-Antoine Crettenand — configuration de l'assistant (aucune IA générative) */
var CONFIG = {
  contact: { tels: [['027 744 29 60', '+41277442960'], ['079 220 31 20', '+41792203120']], mail: 'pierre-antoine.crettenand@bluewin.ch' },
  greeting: 'Bonjour ! Je suis l’assistant de la Cave Crettenand. Posez-moi une question sur les vins, la dégustation, l’accès ou le contact.',
  chips: ['Quels vins ?', 'Horaires de dégustation', 'Où est la cave ?', 'Contact', 'Prix', 'Un vin pour l’apéritif ?', 'Tavolata'],
  fallback: 'Je n’ai pas bien compris. Je peux répondre sur : <a href="#vins">les vins et cépages</a>, <a href="#degustation">la dégustation, les horaires et les expériences</a>, la localisation, le <a href="#contact">contact</a>, les prix, ou vous suggérer un vin selon votre plat.',
  intents: [
    { keys: ['poisson', 'lac', 'fruits de mer', 'fromage', 'raclette', 'fendant', 'petite arvine', 'arvine', 'blanc', 'johannisberg', 'ermitage', 'vendanges tardives', 'dessert'],
      answer: 'À titre indicatif, la cave propose plusieurs blancs : <strong>Fendant</strong>, <strong>Petite Arvine</strong>, <strong>Johannisberg</strong>, <strong>Ermitage</strong>, <strong>Assemblage blanc</strong> et <strong>Vendanges tardives</strong>. Pour le fromage ou le poisson, le Fendant est un blanc valaisan classique ; pour un dessert, vous pouvez demander les Vendanges tardives. Voir <a href="#vins">l’index des vins</a>.' },
    { keys: ['viande', 'boeuf', 'gibier', 'grillade', 'rouge', 'divico', 'charcuterie', 'syrah'],
      answer: 'Côté rouges : le <strong>Divico</strong> et l’<strong>Assemblage rouge</strong>. Selon votre plat (viande, charcuterie), demandez conseil à la cave. Voir <a href="#vins">l’index des vins</a>.' },
    { keys: ['aperitif', 'apero', 'rose', 'oeil de perdrix', 'perdrix', 'en ete'],
      answer: 'Pour l’apéritif, la cave propose l’<strong>Œil de Perdrix</strong> et le <strong>Rosé de Pinot et Syrah</strong>. Voir <a href="#vins">l’index des vins</a>.' },
    { keys: ['sans alcool', 'jus', 'enfant', 'eau de vie', 'eau-de-vie', 'carton', 'cartons', 'coffret', 'cadeau', 'alcool'],
      answer: 'En plus des vins, la cave propose de l’<strong>eau-de-vie</strong>, du <strong>jus</strong>, des <strong>cartons de dégustation</strong> et un <strong>nouveau vin sans alcool</strong>. Voir <a href="#vins">l’index</a>.' },
    { keys: ['tavolata', 'experience', 'experiences', 'devenez', 'vigneron le temps', 'table', 'repas'],
      answer: 'La cave propose deux expériences : la <strong>Tavolata</strong> (une longue table sous la vigne) et <strong>« Devenez vigneron le temps d’une dégustation »</strong>. Dates et modalités sur demande : <a href="#degustation">voir la section</a>.' },
    { keys: ['vin', 'vins', 'cepage', 'cepages', 'carte', 'bouteille', 'millesime', 'gamme', 'assemblage', 'assemblages', 'proposez'],
      answer: 'Cépages et spécialités : Fendant, Petite Arvine, Œil de Perdrix, Johannisberg, Divico, Ermitage, ainsi que les assemblages de vigneron (blanc, vendanges tardives, rouge, rosé de Pinot et Syrah). Tout est dans <a href="#vins">l’index des vins</a>.' },
    { keys: ['prix', 'tarif', 'tarifs', 'cout', 'combien', 'euro', 'franc', 'chf'],
      answer: 'Tarif au domaine / sur demande. Voir <a href="#contact">les coordonnées</a>.' },
    { keys: ['degustation', 'deguster', 'visite', 'visiter', 'horaire', 'horaires', 'ouvert', 'ouverture', 'rendez', 'reserver', 'reservation', 'groupe', 'vendredi', 'samedi', 'vente'],
      answer: 'Dégustation et vente : <strong>vendredi et samedi matin, ou sur rendez-vous</strong>. Faites une demande via <a href="#reservation">le formulaire</a> (mode démo) ou appelez le <a href="tel:+41277442960">027 744 29 60</a>.' },
    { keys: ['ou est', 'ou se', 'ou etes', 'adresse', 'acces', 'localisation', 'situe', 'trouver', 'route', 'saillon', 'valais', 'venir', 'tobrouk'],
      answer: 'La cave est à la <strong>Route de Tobrouk 14, 1913 Saillon</strong> (Valais).' },
    { keys: ['contact', 'contacter', 'telephone', 'tel', 'appeler', 'mail', 'email', 'courriel', 'ecrire', 'joindre', 'numero'],
      answer: 'Téléphone : <a href="tel:+41277442960">027 744 29 60</a> ou <a href="tel:+41792203120">079 220 31 20</a>. E-mail : <a href="mailto:pierre-antoine.crettenand@bluewin.ch">pierre-antoine.crettenand@bluewin.ch</a>.' },
    { keys: ['histoire', 'vigneron', 'pierre antoine', 'crettenand', 'hectare', 'hectares', 'maitrise', 'surface', 'production', 'bouteilles par'],
      answer: 'Pierre-Antoine Crettenand a obtenu la maîtrise fédérale de viticulteur indépendant à 21 ans. Il exploite 8 ha à Saillon pour environ 30&#8239;000 bouteilles par an. Lire <a href="#cave">la présentation de la cave</a>.' },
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
