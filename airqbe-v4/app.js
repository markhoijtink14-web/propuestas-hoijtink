/* AirQ'be v4 — static demo, no frameworks. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEMO_NOTICE = 'Demo only: this form does not send anything. Contact Creative Structures at +31 (0)76 2100401 or info@creativeairqbe.nl.';

  /* ---------- Reveal on scroll (content stays visible if JS or IO is missing) ---------- */
  if ('IntersectionObserver' in window && !reduceMotion) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach(el => io.observe(el));
  }

  /* ---------- Mobile nav ---------- */
  const mBtn = $('#mobile-toggle'), nav = $('#nav-links');
  if (mBtn && nav) {
    mBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); mBtn.setAttribute('aria-expanded', String(o)); });
    $$('a', nav).forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); mBtn.setAttribute('aria-expanded', 'false'); }));
  }

  /* ---------- Sticky quote button hides while the quote section is on screen ---------- */
  const sq = $('#sticky-quote'), quoteSec = $('#quote');
  if (sq && quoteSec && 'IntersectionObserver' in window) {
    const heroSec = $('#top'), mq = window.matchMedia('(max-width: 700px)');
    const state = { quote: false, hero: false };
    const apply = () => sq.classList.toggle('is-hidden', state.quote || (state.hero && mq.matches));
    new IntersectionObserver(es => es.forEach(e => { state.quote = e.isIntersecting; apply(); }), { threshold: 0.25 }).observe(quoteSec);
    /* On mobile the fixed button would cover the hero photo, so it waits until the hero scrolls away */
    if (heroSec) new IntersectionObserver(es => es.forEach(e => { state.hero = e.isIntersecting; apply(); }), { threshold: 0.05 }).observe(heroSec);
    mq.addEventListener && mq.addEventListener('change', apply);
  }

  /* ---------- Cover viewer ---------- */
  (function covers() {
    const stage = $('#cover-stage'), track = $('#covers-track');
    if (!stage) return;
    const imgs = $$('.cover-img', stage), thumbs = $$('.cover-thumb');
    const names = ['White AirQ’be cover', 'Red Coca-Cola cover', 'Black Creative Structures cover', 'Light grey base', 'Gradient cover'];
    const n = imgs.length;
    let idx = 0, manualY = null;
    function show(i) {
      idx = (i + n) % n;
      imgs.forEach((im, k) => { im.classList.toggle('is-on', k === idx); im.setAttribute('aria-hidden', String(k !== idx)); });
      thumbs.forEach((t, k) => { t.classList.toggle('active', k === idx); t.setAttribute('aria-pressed', String(k === idx)); });
      $('#cover-name').textContent = names[idx];
      $('#cover-count').textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    }
    function manual(i) { manualY = window.scrollY; show(i); }
    stage.addEventListener('click', () => manual(idx + 1));
    thumbs.forEach(t => t.addEventListener('click', () => manual(Number(t.dataset.i))));

    const mq = window.matchMedia('(min-width: 981px) and (prefers-reduced-motion: no-preference)');
    let ticking = false;
    function onScroll() {
      ticking = false;
      if (!mq.matches) return;
      if (manualY !== null) { if (Math.abs(window.scrollY - manualY) < 140) return; manualY = null; }
      const r = track.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const span = r.height - vh;
      if (span <= 0) return;
      const p = Math.min(0.999, Math.max(0, -r.top / span));
      const i = Math.floor(p * n);
      if (i !== idx) show(i);
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    show(0);
  })();

  /* ---------- Carousels ---------- */
  $$('[data-carousel]').forEach(car => {
    const track = $('.carousel-track', car), slides = Array.from(track.children);
    const dotsEl = $('.dots', car), prev = $('[data-dir="-1"]', car), next = $('[data-dir="1"]', car);
    dotsEl.innerHTML = slides.map((_, i) => `<button type="button" class="dot" data-i="${i}" aria-label="Go to slide ${i + 1} of ${slides.length}"></button>`).join('');
    const dots = $$('.dot', dotsEl);
    const step = () => slides[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 20);
    const behavior = reduceMotion ? 'auto' : 'smooth';
    function update() {
      const i = Math.min(slides.length - 1, Math.round(track.scrollLeft / step()));
      dots.forEach((d, k) => d.classList.toggle('active', k === i));
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
    }
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior }));
    dots.forEach(d => d.addEventListener('click', () => track.scrollTo({ left: step() * Number(d.dataset.i), behavior })));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step(), behavior }); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step(), behavior }); }
    });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- Count-up 0 -> 150 ---------- */
  (function countUp() {
    const el = $('#count-num');
    if (!el) return;
    const target = Number(el.dataset.target) || 150;
    if (reduceMotion || !('IntersectionObserver' in window)) { el.textContent = target; return; }
    el.textContent = '0';
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1800;
      (function tick(t) {
        const p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: 0.4 });
    io.observe(el);
  })();

  /* ---------- Lightbox ---------- */
  (function lightbox() {
    const lb = $('#lightbox'), img = $('#lb-img'), cap = $('#lb-cap');
    const items = $$('.m-item');
    let cur = 0, opener = null;
    function show(i) {
      cur = (i + items.length) % items.length;
      const src = $('img', items[cur]);
      img.src = src.getAttribute('src'); img.alt = src.alt;
      img.width = src.width || 1600; img.height = src.height || 1600;
      cap.textContent = items[cur].dataset.cap || '';
    }
    function open(i, from) { opener = from; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lb-close').focus(); }
    function close() { lb.hidden = true; document.body.style.overflow = ''; if (opener) opener.focus(); }
    items.forEach((b, i) => b.addEventListener('click', () => open(i, b)));
    $('#lb-close').addEventListener('click', close);
    $('#lb-prev').addEventListener('click', () => show(cur - 1));
    $('#lb-next').addEventListener('click', () => show(cur + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'Tab') {
        const f = $$('button', lb), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  })();

  /* ---------- Configurator ---------- */
  const IMG = 'assets/img/';
  const cfg = { layout: '1x1', frame: 'black', view: 'auto', cover: 'airqbe', doors: false, tunnels: false, led: false, walls: false, box: false };
  const layouts = {
    '1x1': { cols: 1, units: 1, w: 300, d: 300, dims: '300 × 300 × 285 cm', area: '9 m²', setup: '1 person, about 10 min (single unit)' },
    '1x2': { cols: 2, units: 2, w: 600, d: 300, dims: '600 × 300 × 285 cm', area: '18 m²', setup: '1 person, about 10 min per unit' },
    '1x3': { cols: 3, units: 3, w: 900, d: 300, dims: '900 × 300 × 285 cm', area: '27 m²', setup: '1 person, about 10 min per unit' },
    '2x2': { cols: 2, units: 4, w: 600, d: 600, dims: '600 × 600 × 285 cm', area: '36 m²', setup: '1 person, about 10 min per unit' }
  };
  const covers = {
    none: { label: 'Bare base', alt: 'bare base unit' },
    airqbe: { label: 'White AirQ’be cover', img: 'cover-airqbe-blue.jpg', alt: 'white AirQ\'be cover', w: 1600, h: 1600 },
    cocacola: { label: 'Red Coca-Cola cover', img: 'cover-cocacola.jpg', alt: 'red Coca-Cola branded cover', w: 886, h: 886 },
    cs: { label: 'Black Creative Structures cover', img: 'cover-cs-black.jpg', alt: 'black Creative Structures branded cover', w: 635, h: 747 },
    gradient: { label: 'Gradient cover', img: 'cover-airqbe-gradient.jpg', alt: 'white to blue gradient cover', w: 1600, h: 1600 }
  };
  const hotspots = {
    roof: { img: 'usp-roof.jpg', title: '150 kg roof load', desc: 'The roof carries up to 150 kg: lights, signage, speakers or even a scooter on top.' },
    ceiling: { img: 'usp-print-inside.jpg', title: 'Print inside, too', desc: 'The cover is adhesive print polyester, fully brandable. Even the ceiling inside can carry your print.' },
    arch: { img: 'features-overview.jpg', title: 'Opening height 232 cm', desc: 'Outside dimensions are 300 x 300 x 285 cm (W x D x H). The opening height is 232 cm, so visitors walk straight in.' },
    velcro: { img: 'usp-velcro.jpg', title: 'Velcro connection', desc: 'Units connect side by side. Connected layouts grow in width and depth only: 600 × 300, 900 × 300 or 600 × 600 cm, height stays 285 cm.' },
    feet: { img: 'usp-feet.jpg', title: 'Reinforced feet', desc: 'Reinforced feet and lashing blocks are part of the solid details, together with 5 air valves and the velcro connection.' }
  };
  const stage = $('#photo-stage');

  function photoFor() {
    const connectedImg = cfg.frame === 'grey' ? { s: 'visual-airqbe-connect2-scaled.jpg', w: 2560, h: 1123 } : { s: 'connected-black.jpg', w: 2000, h: 877 };
    if (cfg.view === 'roof') return { s: 'roof-loaded-scooter.jpg', w: 1264, h: 1600, alt: 'A scooter standing on the roof of an AirQ\'be, showing the 150 kg roof load' };
    if (cfg.view === 'connected') return { ...connectedImg, alt: 'Several AirQ\'be units connected in an exhibition hall' };
    if (cfg.view === 'blueprint') return { s: 'drawing-1.png', w: 657, h: 715, alt: 'Technical line drawing of the AirQ\'be with dimensions' };
    if (cfg.layout !== '1x1') return { ...connectedImg, alt: `Connected AirQ'be units, illustrating the ${cfg.layout.replace('x', ' × ')} layout` };
    if (cfg.cover === 'none') return { s: cfg.frame === 'grey' ? 'base-grey.jpg' : 'base-black.jpg', w: 1600, h: 1600, alt: `AirQ'be bare base unit in ${cfg.frame === 'grey' ? 'light grey' : 'carbon black'}` };
    const c = covers[cfg.cover];
    return { s: c.img, w: c.w, h: c.h, alt: `AirQ'be single unit with ${c.alt}` };
  }

  function extrasList() {
    const x = [];
    if (cfg.doors) x.push('Zip-in doors');
    if (cfg.tunnels) x.push('Connection tunnels');
    if (cfg.led) x.push('LED lights');
    if (cfg.walls) x.push('Side walls');
    if (cfg.box) x.push('Transport box');
    return x;
  }

  function renderCfg() {
    const l = layouts[cfg.layout];
    stage.classList.toggle('is-blueprint', cfg.view === 'blueprint');
    const vc = $('#cfg-vc'); if (vc) vc.hidden = cfg.view === 'blueprint';
    const single = cfg.view === 'auto' && cfg.layout === '1x1';
    stage.classList.toggle('no-hs', !single);
    $('#stage-note').textContent = single ? 'Official image. Tap a + pin to inspect a detail.' : 'Official image, illustrative. Hotspots are available on the single-unit view.';
    const grid = $('#cube-grid');
    grid.style.gridTemplateColumns = `repeat(${l.cols}, 30px)`;
    grid.innerHTML = Array.from({ length: l.units }, (_, i) => `<div class="mini-cell ${cfg.frame === 'grey' ? 'grey' : ''}">Q${i + 1}</div>`).join('');
    const p = photoFor(), ph = $('#cfg-photo');
    stage.classList.toggle('is-wide', p.w / p.h > 1.5);
    ph.src = IMG + p.s; ph.alt = p.alt; ph.width = p.w; ph.height = p.h;
    $('#dim-width-badge').textContent = `WIDTH · ${l.w} cm`;
    $('#dim-depth-badge').textContent = `DEPTH · ${l.d} cm`;
    $('#dim-height-badge').textContent = 'H · 285 cm (opening 232 cm)';
    $('#cfg-dims').textContent = l.dims;
    $('#cfg-area').textContent = l.area;
    $('#cfg-setup').textContent = l.setup;
    const ex = extrasList();
    $('#cfg-spec-readonly').value = `${l.units}× AirQ’be · ${cfg.layout.replace('x', '×')} · ${l.dims} · Base: ${cfg.frame === 'black' ? 'Carbon Black' : 'Light Grey'} · Cover: ${covers[cfg.cover].label}${ex.length ? ' · Extras: ' + ex.join(', ') : ''}`;
  }

  function setPressed(selector, test) {
    $$(selector).forEach(b => { const on = test(b); b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
  }
  function setView(v) { cfg.view = v; setPressed('[data-view]', b => b.dataset.view === v); }
  function setLayout(v) { cfg.layout = v; setPressed('[data-layout]', b => b.dataset.layout === v); }

  function applyConfigurator(layout, view) {
    if (layout) setLayout(layout);
    setView(view || 'auto');
    renderCfg();
    $('#configurator').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  $$('[data-layout]').forEach(b => b.addEventListener('click', () => { setLayout(b.dataset.layout); setView('auto'); renderCfg(); }));
  $$('[data-frame]').forEach(b => b.addEventListener('click', () => { cfg.frame = b.dataset.frame; setPressed('[data-frame]', x => x === b); setView('auto'); renderCfg(); }));
  $$('[data-cover]').forEach(b => b.addEventListener('click', () => { cfg.cover = b.dataset.cover; setPressed('[data-cover]', x => x === b); setView('auto'); renderCfg(); }));
  $$('[data-view]').forEach(b => b.addEventListener('click', () => { setView(b.dataset.view); renderCfg(); }));
  $$('[data-hs]').forEach(pin => pin.addEventListener('click', () => {
    $$('[data-hs]').forEach(p => p.classList.remove('active'));
    pin.classList.add('active');
    const h = hotspots[pin.dataset.hs];
    if (!h) return;
    const hi = $('#hs-img'); hi.src = IMG + h.img; hi.alt = h.title;
    $('#hs-title').textContent = h.title; $('#hs-desc').textContent = h.desc;
  }));
  [['doors', 'opt-doors'], ['tunnels', 'opt-tunnels'], ['led', 'opt-led'], ['walls', 'opt-walls'], ['box', 'opt-box']].forEach(([k, id]) => {
    $('#' + id).addEventListener('change', e => { cfg[k] = e.target.checked; renderCfg(); });
  });
  $('#cfg-quote-form').addEventListener('submit', e => {
    e.preventDefault();
    $('#cfg-form-status').textContent = DEMO_NOTICE;
  });
  $('#quote-form').addEventListener('submit', e => {
    e.preventDefault();
    $('#q-status').textContent = DEMO_NOTICE;
  });
  $$('a[href="#quote-form"]').forEach(a => a.addEventListener('click', () => setTimeout(() => $('#q-name').focus({ preventScroll: true }), 400)));
  renderCfg();

  /* ---------- Rule-based chatbot (no generative AI) ---------- */
  (function chat() {
    const fab = $('#chat-fab'), greet = $('#chat-greeting'), box = $('#advisor-box'), log = $('#advisor-log');
    const chipsEl = $('.advisor-chips'), form = $('#advisor-form'), input = $('#advisor-input');
    const welcome = 'Hello! I’m the AirQ’be Specialist (EN / ES). Ask me about dimensions, the 150 kg roof load, covers, events and roles, connecting units or how to request a quote. Pricing is on request.';
    const chips = [
      { q: 'What are the dimensions?', label: 'Dimensions' },
      { q: '150 kg roof load', label: '150 kg roof' },
      { q: 'How long does setup take?', label: '10-min setup' },
      { q: 'What can I brand?', label: 'Covers & branding' },
      { q: 'Which events is it for?', label: 'Events & roles' },
      { q: 'How much does it cost?', label: 'Pricing' }
    ];

    function openChat() { box.classList.add('open'); fab.setAttribute('aria-expanded', 'true'); if (greet) greet.style.display = 'none'; setTimeout(() => input.focus(), 60); }
    function closeChat() { box.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); if (greet && window.innerWidth > 700) greet.style.display = ''; fab.focus(); }
    function setChips() { chipsEl.innerHTML = chips.map(c => `<button type="button" data-q="${c.q}">${c.label}</button>`).join(''); }
    function reset() { log.innerHTML = ''; addBot(welcome); setChips(); }
    function addBot(text) { const d = document.createElement('div'); d.className = 'msg-bot'; d.textContent = text; log.appendChild(d); return d; }

    const go = (label, fn) => ({ label, fn });
    function buildResponse(raw) {
      const q = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const es = /(hola|buenas|precio|cuanto|cuesta|medida|techo|peso|monta|donde|sirve|feria|coche|lluvia|viento|presupuesto|comprar|alquilar|conectar|unir|lona|funda|color|como funciona|que es|eventos)/.test(q);
      const parts = [], actions = [];
      if (/^(hi|hello|hey|hola|buenas|buenos dias)[!.,\s]*$/.test(q.trim())) {
        return { text: es ? '¡Hola! Soy el especialista de AirQ’be. Pregúntame por medidas, la carga de 150 kg en el techo, fundas o eventos.' : 'Hi! I’m the AirQ’be Specialist. Ask about dimensions, the 150 kg roof load, covers or events.', actions: [go(es ? 'Abrir configurador' : 'Open configurator', () => applyConfigurator('1x1', 'auto'))] };
      }
      if (/(2x2|2 x 2|4 cube|4 unit|4 modulo|36\s*m)/.test(q)) { parts.push(es ? 'Un montaje 2×2 (4 módulos) mide 600 × 600 cm; la altura sigue siendo 285 cm.' : 'A 2×2 layout (4 units) measures 600 × 600 cm. Height stays 285 cm.'); actions.push(go(es ? 'Ver 2×2' : 'Preview 2×2', () => applyConfigurator('2x2', 'auto'))); }
      else if (/(1x3|1 x 3|3 cube|3 unit|3 modulo|tres|27\s*m)/.test(q)) { parts.push(es ? 'Una fila 1×3 (3 módulos) mide 900 × 300 cm; la altura sigue siendo 285 cm.' : 'A 1×3 row (3 units) measures 900 × 300 cm. Height stays 285 cm.'); actions.push(go(es ? 'Ver 1×3' : 'Preview 1×3', () => applyConfigurator('1x3', 'auto'))); }
      else if (/(1x2|1 x 2|2 cube|2 unit|2 modulo|dos|18\s*m)/.test(q)) { parts.push(es ? 'Un montaje 1×2 (2 módulos) mide 600 × 300 cm; la altura sigue siendo 285 cm.' : 'A 1×2 layout (2 units) measures 600 × 300 cm. Height stays 285 cm.'); actions.push(go(es ? 'Ver 1×2' : 'Preview 1×2', () => applyConfigurator('1x2', 'auto'))); }
      if (/(price|prices|pricing|cost|euro|\u20ac|how much|buy|rent|precio|cuesta|cuanto|presupuesto|comprar|alquilar)/.test(q)) {
        parts.push(es ? 'El precio es bajo petición: usa el formulario de presupuesto y Creative Structures te responderá.' : 'Pricing is on request. Use the quote form and Creative Structures will get back to you.');
        actions.push(go(es ? 'Pedir presupuesto' : 'Request a quote', () => { location.hash = '#quote'; }));
      }
      if (/(roof|150|weight|load|scooter|techo|peso|carga|aguanta)/.test(q)) { parts.push(es ? 'El techo soporta hasta 150 kg (iluminación, rótulos, altavoces o incluso un scooter).' : 'The roof carries up to 150 kg: lights, signage, speakers or even a scooter.'); actions.push(go(es ? 'Ver foto del techo' : 'See the roof photo', () => applyConfigurator(null, 'roof'))); }
      if (/(setup|set up|install|time|minute|how long|blower|trunk|boot|car|box|monta|tiempo|coche|maletero)/.test(q) && !/(price|cost)/.test(q)) { parts.push(es ? 'Lo monta 1 persona en unos 10 minutos y cabe en el maletero de cualquier coche.' : 'One person sets it up in about 10 minutes, and it fits neatly in any car trunk.'); }
      if (/(size|dim|300|285|232|height|opening|altura|medida|plano|drawing|technical)/.test(q)) { parts.push(es ? 'Dimensiones exteriores: 300 x 300 x 285 cm (ancho x fondo x alto). Altura de apertura: 232 cm.' : 'Outside dimensions are 300 x 300 x 285 cm (W x D x H). Opening height is 232 cm.'); actions.push(go(es ? 'Ver plano técnico' : 'View the technical drawing', () => applyConfigurator(null, 'blueprint'))); }
      if (/(brand|print|logo|cover|funda|lona|ceiling|custom|personaliz|color|colour|grey|black|base)/.test(q)) { parts.push(es ? 'La funda es de poliéster impreso adhesivo, totalmente personalizable. La base es drop stitch (8 cm) con acabado de fibra de carbono en gris claro; en el configurador también puedes ver la base en negro carbono. Incluso el techo interior puede llevar tu impresión.' : 'The cover is adhesive print polyester, fully brandable. The base unit is drop stitch (8 cm) with a carbon fibre finish in light grey; the configurator also shows a Carbon Black base. Even the ceiling inside can carry your print.'); actions.push(go(es ? 'Probar fundas' : 'Try covers', () => { location.hash = '#covers'; })); }
      if (/(wind|rain|water|uv|weather|temp|fire|flame|beaufort|viento|lluvia|fuego|temperatura|outdoor)/.test(q)) { parts.push(es ? 'Es resistente a rayos UV, impermeable, ignífugo y resistente al viento (máx. fuerza 6 Beaufort). Temperatura de uso: −20 °C a +70 °C.' : 'It is UV resistant, waterproof, flame retardant and wind resistant (max. wind force 6, Beaufort scale). Operating temperature: −20 °C to +70 °C.'); }
      if (/(valve|lashing|velcro|feet|solid|detail|valvula|pies)/.test(q)) { parts.push(es ? 'Detalles sólidos: 5 válvulas de aire, bloques de amarre, conexión de velcro y pies reforzados.' : 'Solid details: 5 air valves, lashing blocks, velcro connection and reinforced feet.'); }
      if (/(extra|accessor|door|tunnel|\bled\b|light|side ?wall|window|puerta|tunel|luz|accesorio)/.test(q)) { parts.push(es ? 'Extras habituales: puertas con cremallera, túneles de conexión, luces LED y paredes laterales (con o sin ventanas).' : 'Popular extras: zip-in doors, connection tunnels, LED lights and side walls (with or without windows).'); }
      if (/(connect|unit|link|join|row|multiple|conectar|unir|varios)/.test(q) && !parts.length) { parts.push(es ? 'Puedes conectar varias unidades: 600 × 300, 900 × 300 o 600 × 600 cm. La altura se mantiene en 285 cm.' : 'You can connect several units: 600 × 300, 900 × 300 or 600 × 600 cm. Height stays 285 cm.'); actions.push(go(es ? 'Ver fila conectada' : 'See connected layouts', () => applyConfigurator('1x2', 'connected'))); }
      if (/(event|role|marathon|sport|exhibit|expo|trade|festival|activation|winter|ski|golf|first aid|vip|shop|merch|donde|use|used|feria|eventos|recommend)/.test(q) && !parts.length) {
        parts.push(es ? 'Los escenarios del sitio : maratón y deporte, ferias, festivales, activaciones, deportes de invierno y golf. Y roles como puesto de primeros auxilios, sala VIP o tienda de merchandising.' : 'The site pictures it at marathon & sports, exhibitions, festivals, activations, winter sports and golf events and in roles such as first aid post, VIP lounge or merch store.');
        actions.push(go(es ? 'Ver eventos' : 'See events', () => { location.hash = '#events'; }));
      }
      if (/(contact|phone|email|mail|address|breda|brochure|folder|pdf|contacto|telefono|direccion)/.test(q)) { parts.push('Creative Structures Holding B.V., Minervum 7049, 4817 ZL Breda, The Netherlands · +31 (0)76 2100401 · info@creativeairqbe.nl. Brochure: airqbe.com/wp-content/uploads/2021/12/CP004-4-Folder-AirQbe-A5-EN.pdf'); }
      if (/(quote|offer|request|order|presupuesto)/.test(q) && !parts.length) { parts.push(es ? 'Puedes pedir un presupuesto con el formulario. Es una demo: el formulario no envía nada; contacta con Creative Structures en +31 (0)76 2100401 o info@creativeairqbe.nl.' : 'You can request a quote with the form. This is a demo: the form does not send anything, so contact Creative Structures at +31 (0)76 2100401 or info@creativeairqbe.nl.'); actions.push(go(es ? 'Ir al formulario' : 'Go to the form', () => { location.hash = '#quote'; })); }
      if (!parts.length) { parts.push(es ? 'AirQ’be es el stand de eventos hinchable de Creative Structures: 3 x 3 m, 150 kg en el techo, montaje por 1 persona en unos 10 minutos. Pregúntame por medidas, fundas o eventos. No tengo ese dato; para algo más específico, escribe a info@creativeairqbe.nl.' : 'AirQ’be is Creative Structures’ customizable inflatable event stand: 3 x 3 m, 150 kg roof load, set up by 1 person in about 10 minutes. Ask about dimensions, covers or events. If I don’t have the answer, write to info@creativeairqbe.nl.'); }
      return { text: parts.join(' '), actions };
    }

    function replyWith(userText, override) {
      const u = document.createElement('div'); u.className = 'msg-user'; u.textContent = userText; log.appendChild(u);
      const t = addBot('Typing…'); t.classList.add('msg-typing');
      log.scrollTop = log.scrollHeight;
      const res = override || buildResponse(userText);
      setTimeout(() => {
        t.classList.remove('msg-typing'); t.textContent = res.text;
        if (res.actions && res.actions.length) {
          const w = document.createElement('div'); w.className = 'msg-actions';
          res.actions.forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.className = 'msg-action-btn'; b.textContent = a.label; b.addEventListener('click', a.fn); w.appendChild(b); });
          t.appendChild(w);
        }
        log.scrollTop = log.scrollHeight;
      }, 200);
    }

    fab.addEventListener('click', () => box.classList.contains('open') ? closeChat() : openChat());
    greet.addEventListener('click', openChat);
    $('#advisor-close').addEventListener('click', closeChat);
    $('#advisor-reset').addEventListener('click', reset);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('open') && $('#lightbox').hidden) closeChat(); });
    $('#cfg-ask-bot').addEventListener('click', () => {
      openChat();
      const spec = $('#cfg-spec-readonly').value;
      replyWith('Review my configuration', { text: `Your setup: ${spec}. Outside dimensions ${layouts[cfg.layout].dims}, ${layouts[cfg.layout].setup}, roof load 150 kg per unit. Pricing is on request via the quote form.`, actions: [go('See the roof photo', () => applyConfigurator(null, 'roof'))] });
    });
    chipsEl.addEventListener('click', e => {
      const b = e.target.closest('button[data-q]'); if (!b) return;
      replyWith(b.textContent, buildResponse(b.dataset.q));
    });
    form.addEventListener('submit', e => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; replyWith(v); });
    reset();
  })();
})();
