const industries = {
  hospitality: {
    title: "Hospitality & Brand Activations",
    desc: "Turn beaches, city plazas, hotel terraces or festivals into a branded pop-up lounge or bar in 10 minutes—zero truss, zero tools, 100% custom satin polyester branding outside and on the interior ceiling.",
    bullets: [
      "Fits in any car trunk for multi-city sampling and experiential tours",
      "Swap adhesive satin polyester covers between campaigns while reusing the same frame",
      "Up to 150 kg roof load for elevated signage, lighting or hero product displays"
    ],
    chips: ["1× to 3× connected cubes", "Custom outside & ceiling print", "1 person · ~10 min"]
  },
  automotive: {
    title: "Automotive & Motorsport",
    desc: "Built from high-pressure drop stitch rated from -20°C to +70°C, AirQ’be excels in circuit paddocks, EV test-drive hubs and dealership roadshows—even supporting a full scooter on its roof.",
    bullets: [
      "150 kg roof load capacity for rigging lighting, screens or hero displays",
      "Reinforced protective feet designed for asphalt, tarmac and pit lanes",
      "Optional sidewalls and water ballast cylinders where staking isn’t allowed"
    ],
    chips: ["Carbon Black base", "Water ballast or Spirafix anchors", "-20°C to +70°C"]
  },
  entertainment: {
    title: "Entertainment & Festivals",
    desc: "Deploy eye-catching VIP entrances, merch hubs, DJ shelters and sponsor booths fast. Waterproof, UV resistant and wind resistant for multi-day outdoor festivals.",
    bullets: [
      "Inflate in ~10 min with 1× OV-10 blower, or just a few minutes with multiple blowers",
      "Integrated stainless D-ring mounting hooks for lights and speakers",
      "Print sponsor logos inside the ceiling so crowds see your brand looking up"
    ],
    chips: ["4 rapid air valves", "Stainless mounting hooks", "Waterproof & UV resistant"]
  },
  sport: {
    title: "Sport & Outdoor Events",
    desc: "Trusted across sailing regattas, golf tournaments, cycling races and endurance events—rapid deployment with small manpower and low logistics.",
    bullets: [
      "Connect multiple 3×3 m modules via Velcro for athlete registration or recovery zones",
      "Optional sidewalls for instant wind and weather protection",
      "Packs down into a wheeled Transport Box (€900) for easy tour logistics"
    ],
    chips: ["Velcro connectable", "Wheeled Transport Box", "All-weather durability"]
  },
  corporate: {
    title: "Corporate Events & Trade Shows",
    desc: "Replace disposable exhibition stands with a reusable, B1 flame-retardant modular booth. Link 2, 3 or 4 units into a sleek 18–36 m² indoor pavilion.",
    bullets: [
      "B1 flame-retardant coated drop stitch ready for indoor exhibition halls",
      "Clean architectural silhouette in Carbon Black or Light Grey",
      "Transparent store pricing (€3,950 base unit incl. OV-10 blower)"
    ],
    chips: ["B1 flame retardant", "1×3 expo row (27 m²)", "Reusable across seasons"]
  }
};

// Industry mosaic click handler
const tiles = document.querySelectorAll('.ind-tile');
const dTitle = document.getElementById('ind-detail-title');
const dDesc = document.getElementById('ind-detail-desc');
const dList = document.getElementById('ind-detail-list');
const dChips = document.getElementById('ind-detail-chips');

function selectIndustry(key) {
  const data = industries[key];
  if (!data) return;
  tiles.forEach(t => t.classList.toggle('active', t.dataset.industry === key));
  dTitle.textContent = data.title;
  dDesc.textContent = data.desc;
  dList.innerHTML = data.bullets.map(b => `<li>${b}</li>`).join('');
  dChips.innerHTML = data.chips.map(c => `<span class="ind-chip">${c}</span>`).join('');
}
tiles.forEach(t => t.addEventListener('click', () => selectIndustry(t.dataset.industry)));
selectIndustry('hospitality');

// Interactive Design Your Own Photo Visualizer + Live Dimensions + Hotspots + Inline Quote Form
const cfg = { layout: '1x1', frame: 'black', view: 'auto', cover: true, box: false, blower: false, walls: false };
const layouts = {
  '1x1': { cols: 1, units: 1, w: 300, d: 300, dims: '300 × 300 × 280 cm', area: '9 m²', setup: '~10 min (1 person)' },
  '1x2': { cols: 2, units: 2, w: 600, d: 300, dims: '600 × 300 × 280 cm', area: '18 m²', setup: '~15–20 min' },
  '1x3': { cols: 3, units: 3, w: 900, d: 300, dims: '900 × 300 × 280 cm', area: '27 m²', setup: '~25 min (faster w/ extra blowers)' },
  '2x2': { cols: 2, units: 4, w: 600, d: 600, dims: '600 × 600 × 280 cm', area: '36 m²', setup: '~30 min (faster w/ extra blowers)' }
};

const hotspotsData = {
  roof: {
    title: "150 kg High-Pressure Drop-Stitch Roof",
    desc: "Rigid B1 flame-retardant coated drop-stitch ceiling supports up to 150 kg on top — ideal for lighting rigs, speakers, signage or even a scooter display."
  },
  ceiling: {
    title: "Full-Color Interior Ceiling & Exterior Branding",
    desc: "Adhesive satin polyester covers let you print your campaign graphics on every outer wall AND inside the ceiling, swapping covers between events."
  },
  arch: {
    title: "230 cm Clear Walk-In Opening (280 cm Exterior Height)",
    desc: "Wide architectural entry on all four sides (300 × 300 × 280 cm outer footprint) with 230 cm walk-in clearance for high-traffic events."
  },
  velcro: {
    title: "Heavy-Duty Velcro Module Connection",
    desc: "Link 2, 3 or 4 AirQ’be cubes seamlessly side-by-side into 18 m², 27 m² or 36 m² branded pavilions in minutes."
  },
  feet: {
    title: "Reinforced Protective Feet & All-Surface Anchoring",
    desc: "Built for asphalt, tarmac, grass or beach. Pair with Spirafix ground anchors on soft ground or Water Ballast Cylinders on plazas and paddocks."
  }
};

function resolvePhoto() {
  const box = document.getElementById('interactive-photo-box');
  box.classList.toggle('is-blueprint', cfg.view === 'blueprint');
  if (cfg.view === 'roof') return 'assets/img/AirQBe_loaded-1619x2048.png';
  if (cfg.view === 'connected') return 'assets/img/visual-airqbe-connect2-scaled.jpg';
  if (cfg.view === 'blueprint') return 'assets/img/Airqbe-drawing1.png';
  // Auto view matches selected layout & base frame
  if (cfg.layout !== '1x1') return 'assets/img/visual-airqbe-connect2-scaled.jpg';
  if (cfg.frame === 'grey' && !cfg.cover) return 'assets/img/AirQBe_grey-1.jpg';
  if (cfg.frame === 'grey') return 'assets/img/AirQBe_grey-1.jpg';
  return 'assets/img/Cover-Full.png';
}

function renderCfg() {
  const l = layouts[cfg.layout];
  const grid = document.getElementById('cube-grid');
  grid.style.gridTemplateColumns = `repeat(${l.cols}, 34px)`;
  grid.innerHTML = Array.from({ length: l.units }, (_, i) => `
    <div class="cube-unit ${cfg.frame === 'black' ? 'frame-black' : 'frame-grey'} ${cfg.cover ? 'branded' : ''}">
      <span>Q${i + 1}</span>
    </div>
  `).join('');

  const photo = document.getElementById('cfg-photo');
  if (photo) photo.src = resolvePhoto();

  document.getElementById('dim-width-badge').textContent = `WIDTH · ${l.w} cm`;
  document.getElementById('dim-depth-badge').textContent = `DEPTH · ${l.d} cm`;
  document.getElementById('cfg-dims').textContent = l.dims;
  document.getElementById('cfg-area').textContent = l.area;
  document.getElementById('cfg-setup').textContent = l.setup;

  let total = l.units * 3950 + (cfg.box ? l.units * 900 : 0) + (cfg.blower ? 175 : 0);
  const quoteExtra = cfg.cover || cfg.walls;
  const totalStr = '€' + total.toLocaleString('en-US') + (quoteExtra ? ' + custom' : '');
  document.getElementById('cfg-total').textContent = totalStr;

  const specLine = `${l.units}× AirQ’be (${cfg.layout} · ${l.dims} · ${l.area}) · ${cfg.frame === 'black' ? 'Carbon Black' : 'Light Grey'}${cfg.cover ? ' · Custom Cover' : ''}${cfg.box ? ' · Transport Box' : ''}${cfg.blower ? ' · Extra OV-10' : ''}${cfg.walls ? ' · Sidewalls/Ballast' : ''} · Est. ${totalStr}`;
  const specRo = document.getElementById('cfg-spec-readonly');
  if (specRo) specRo.value = specLine;
  const summary = document.getElementById('footer-config-msg');
  if (summary) summary.value = specLine;
}

document.querySelectorAll('[data-layout]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-layout]').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); cfg.layout = b.dataset.layout; cfg.view = 'auto';
  document.querySelectorAll('[data-view]').forEach(v => v.classList.toggle('active', v.dataset.view === 'auto'));
  renderCfg();
}));
document.querySelectorAll('[data-frame]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-frame]').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); cfg.frame = b.dataset.frame; cfg.view = 'auto';
  document.querySelectorAll('[data-view]').forEach(v => v.classList.toggle('active', v.dataset.view === 'auto'));
  renderCfg();
}));
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-view]').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); cfg.view = b.dataset.view; renderCfg();
}));
document.querySelectorAll('[data-hs]').forEach(pin => pin.addEventListener('click', () => {
  document.querySelectorAll('[data-hs]').forEach(p => p.classList.remove('active'));
  pin.classList.add('active');
  const hs = hotspotsData[pin.dataset.hs];
  if (hs) {
    document.getElementById('hs-title').textContent = hs.title;
    document.getElementById('hs-desc').textContent = hs.desc;
  }
}));
['cover', 'box', 'blower', 'walls'].forEach(k => {
  const el = document.getElementById('opt-' + k);
  if (el) el.addEventListener('change', () => { cfg[k] = el.checked; renderCfg(); });
});

const cfgForm = document.getElementById('cfg-quote-form');
const cfgStatus = document.getElementById('cfg-form-status');
if (cfgForm) {
  cfgForm.addEventListener('submit', e => {
    e.preventDefault();
    const nm = document.getElementById('cfg-name').value.trim();
    const sec = document.getElementById('cfg-sector').value;
    const spec = document.getElementById('cfg-spec-readonly').value;
    cfgStatus.textContent = `✓ Thank you, ${nm}! Your ${sec} brief (${spec}) is ready for Creative Structures Breda (+31 (0)76 2100 401 · info@creativeairqbe.nl).`;
  });
}
renderCfg();

// Mobile menu
const mBtn = document.getElementById('mobile-toggle');
const nav = document.getElementById('nav-links');
if (mBtn && nav) {
  mBtn.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// Local-only footer quote form
const fForm = document.getElementById('footer-quote-form');
const fStatus = document.getElementById('footer-form-status');
if (fForm) {
  fForm.addEventListener('submit', e => {
    e.preventDefault();
    fStatus.textContent = 'Request prepared for Creative Structures Breda (+31 (0)76 2100 401 · info@creativeairqbe.nl).';
  });
}

// Conversational AirQ'be Product Specialist v3 (EN + ES, multi-topic, live configurator actions, 0 EUR)
(function initAirQbeChatbot() {
  const chatFab = document.getElementById('chat-fab');
  const chatGreeting = document.getElementById('chat-greeting');
  const advBox = document.getElementById('advisor-box');
  const advClose = document.getElementById('advisor-close');
  const advReset = document.getElementById('advisor-reset');
  const advLog = document.getElementById('advisor-log');
  const advChips = document.querySelector('.advisor-chips');
  const advForm = document.getElementById('advisor-form');
  const advInput = document.getElementById('advisor-input');
  if (!advBox || !advLog) return;

  const welcomeMsg = "Hello! I’m the AirQ’be Product Specialist (EN / ES). Ask me anything about dimensions, 150 kg roof load, pricing, custom branding, industries, or connecting multiple cubes.";

  function openChat() {
    advBox.classList.add('open');
    if (chatGreeting) chatGreeting.style.display = 'none';
    if (advInput) setTimeout(() => advInput.focus(), 60);
  }
  function closeChat() {
    advBox.classList.remove('open');
    if (chatGreeting && window.innerWidth > 700) chatGreeting.style.display = '';
  }
  function toggleChat() {
    advBox.classList.contains('open') ? closeChat() : openChat();
  }

  function applyConfigurator(layout, view) {
    const sec = document.getElementById('design-your-own');
    if (layout) {
      const btn = document.querySelector(`[data-layout="${layout}"]`);
      if (btn) btn.click();
    }
    if (view) {
      const vbtn = document.querySelector(`[data-view="${view}"]`);
      if (vbtn) vbtn.click();
    }
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setChips(items) {
    if (!advChips) return;
    advChips.innerHTML = items.map(it => `<button type="button" data-q="${it.q}">${it.label}</button>`).join('');
  }

  const defaultChips = [
    { q: 'uses', label: 'Where is it used?' },
    { q: 'roof', label: '150 kg roof load' },
    { q: 'setup', label: '10-min setup' },
    { q: 'price', label: 'Prices & store' },
    { q: 'branding', label: 'Custom branding' },
    { q: 'quote', label: 'Recommend a setup' }
  ];

  function buildResponse(raw) {
    const q = raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const es = /(hola|buenas|precio|cuanto|cuesta|medida|techo|peso|monta|donde|sirve|feria|coche|lluvia|viento|presupuesto|comprar|alquilar|conectar|unir|lona|color|gracias|como funciona|que es)/.test(q);
    const parts = [];
    const actions = [];
    let nextChips = defaultChips;

    // 1. Greeting
    if (/^(hi|hello|hey|good morning|good afternoon|hola|buenas|buenos dias|ey)[!.,\s]*$/.test(q.trim())) {
      return {
        text: es
          ? "¡Hola! Soy el especialista de AirQ’be. Dime qué tipo de evento estás planeando (feria, motorsport, pop-up, festival, deporte) o pregúntame por medidas, precios o carga de 150 kg en techo."
          : "Hi there! I’m the AirQ’be Product Specialist. Tell me what kind of event you’re planning (trade show, motorsport, beach pop-up, festival, sports) or ask about dimensions, pricing, or the 150 kg roof load.",
        actions: [{ label: es ? "Abrir configurador interactivo" : "Open interactive configurator", fn: () => applyConfigurator('1x1', 'auto') }],
        chips: defaultChips
      };
    }

    // 2. Unit count / layout calculation (2, 3, 4 cubes or 18/27/36 m2)
    if (/(2x2|4 cube|4 unit|4 modulo|36\s*m)/.test(q)) {
      parts.push(es
        ? "Un montaje 2×2 (4 módulos AirQ’be conectados por Velcro) crea un pabellón de 600 × 600 × 280 cm (36 m²). Precio base de tienda: 15.800 € (4 × 3.950 €, incluye 4 sopladores OV-10, IVA no incl.) + lonas personalizadas bajo presupuesto."
        : "A 2×2 setup (4 Velcro-connected AirQ’be units) creates a 600 × 600 × 280 cm (36 m²) pavilion. Published base total: €15,800 (4 × €3,950 incl. 4× OV-10 blowers, excl. VAT) + custom printed covers quoted to spec.");
      actions.push({ label: es ? "Ver 2×2 (36 m²) en la foto" : "Preview 2×2 (36 m²) in Configurator", fn: () => applyConfigurator('2x2', 'auto') });
    } else if (/(1x3|3 cube|3 unit|3 modulo|tres|27\s*m)/.test(q)) {
      parts.push(es
        ? "Un montaje 1×3 (3 módulos AirQ’be en línea) ofrece 900 × 300 × 280 cm (27 m²), ideal para ferias B1 y paddocks. Precio base: 11.850 € (3 × 3.950 €, incluye 3 sopladores OV-10, IVA no incl.) + lonas impresas a medida."
        : "A 1×3 row (3 connected AirQ’be units) gives you 900 × 300 × 280 cm (27 m²) — ideal for trade shows and paddocks. Published base total: €11,850 (3 × €3,950 incl. 3× OV-10 blowers, excl. VAT) + custom covers.");
      actions.push({ label: es ? "Ver 1×3 (27 m²) en la foto" : "Preview 1×3 (27 m²) in Configurator", fn: () => applyConfigurator('1x3', 'auto') });
    } else if (/(1x2|2 cube|2 unit|2 modulo|dos|18\s*m)/.test(q)) {
      parts.push(es
        ? "Un montaje 1×2 (2 módulos unidos por Velcro) mide 600 × 300 × 280 cm (18 m²) y se monta en ~15–20 min. Precio base: 7.900 € (2 × 3.950 €, incluye 2 OV-10, IVA no incl.)."
        : "A 1×2 setup (2 Velcro-connected units) measures 600 × 300 × 280 cm (18 m²) and inflates in ~15–20 min. Published base total: €7,900 (2 × €3,950 incl. 2× OV-10 blowers, excl. VAT).");
      actions.push({ label: es ? "Ver 1×2 (18 m²) en la foto" : "Preview 1×2 (18 m²) in Configurator", fn: () => applyConfigurator('1x2', 'auto') });
    }

    // 3. Pricing / Store
    if (/(price|cost|euro|€|much|store|buy|rent|hire|budget|precio|cuesta|cuanto|comprar|alquil|presupuesto)/.test(q) && parts.length === 0) {
      parts.push(es
        ? "Precios oficiales publicados en tienda (sin IVA): AirQ’be 3×3 m (incluye 1× soplador OV-10) 3.950 € · Caja de transporte con ruedas 900 € · Soplador extra OV-10 175 €. Lonas personalizadas, paredes laterales, anclajes Spirafix y lastres de agua van bajo presupuesto."
        : "Published AirQ’be store prices (excl. VAT): The AirQ’be 3×3 m unit (incl. 1× OV-10 blower) €3,950 · Wheeled Transport Box €900 · Extra OV-10 blower €175. Custom satin polyester covers, sidewalls, Spirafix anchors & water ballast cylinders are quoted to spec.");
      actions.push({ label: es ? "Calcular en el configurador" : "Calculate in Configurator", fn: () => applyConfigurator(null, 'auto') });
      nextChips = [
        { q: 'branding', label: 'Custom covers' },
        { q: 'setup', label: '10-min setup' },
        { q: 'quote', label: 'Recommend a setup' }
      ];
    }

    // 4. Roof load 150 kg
    if (/(roof|150|weight|load|scooter|light|speaker|rig|techo|peso|carga|aguanta)/.test(q)) {
      parts.push(es
        ? "El techo rígido en drop-stitch de alta presión soporta hasta 150 kg encima — suficiente para iluminación, altavoces, cartelería elevada o incluso una moto/scooter de exposición."
        : "The rigid high-pressure drop-stitch roof supports up to 150 kg on top — strong enough for lighting rigs, speakers, signage, or even a full scooter display.");
      actions.push({ label: es ? "Ver foto real con 150 kg" : "See 150 kg Roof Photo", fn: () => applyConfigurator('1x1', 'roof') });
    }

    // 5. Setup / Transport / Blower
    if (/(setup|install|time|minute|blower|ov-10|trunk|car|box|wheel|transport|pack|monta|tiempo|coche|maletero|caja|rueda)/.test(q)) {
      parts.push(es
        ? "Lo monta 1 sola persona en ~10 minutos con el soplador eléctrico OV-10 incluido (o en pocos minutos usando varios sopladores). Desinflado cabe en el maletero de cualquier coche o en la Transport Box con ruedas (900 €)."
        : "1 person sets up a 3×3 m AirQ’be in ~10 minutes with the included OV-10 electric blower (or just a few minutes with multiple blowers). Deflated, it fits in any car trunk or in the wheeled Transport Box (€900).");
    }

    // 6. Dimensions
    if (/(size|dim|meter|metre|300|height|width|230|280|m2|medida|altura|ancho|grande|plano)/.test(q)) {
      parts.push(es
        ? "Medidas exteriores por módulo: 300 × 300 × 280 cm (9 m²) con altura libre de paso de 230 cm. Se unen por Velcro en 1×2 (18 m²), 1×3 (27 m²) o 2×2 (36 m²)."
        : "Each AirQ’be measures 300 × 300 × 280 cm externally (9 m²) with a 230 cm clear walk-in opening. Connect units via Velcro for 18 m² (1×2), 27 m² (1×3) or 36 m² (2×2).");
      actions.push({ label: es ? "Ver plano técnico" : "View Technical Drawing", fn: () => applyConfigurator(null, 'blueprint') });
    }

    // 7. Branding & Colors
    if (/(brand|print|logo|cover|color|colour|black|grey|gray|ceiling|custom|personaliz|diseno|lona|techo interior)/.test(q)) {
      parts.push(es
        ? "Base disponible en Carbon Black o Light Grey. Las fundas adhesivas de poliéster satinado permiten imprimir a todo color todas las paredes exteriores Y el techo interior, e intercambiarlas entre campañas reutilizando la misma estructura."
        : "Choose a Carbon Black or Light Grey base frame. Adhesive satin polyester covers allow full-colour printing on every exterior wall AND the interior ceiling — swappable between campaigns on the same reusable frame.");
    }

    // 8. Weather / B1 / Certifications
    if (/(b1|fire|flame|wind|rain|water|uv|weather|temp|outdoor|indoor|certif|snow|fuego|lluvia|viento|exterior|interior)/.test(q)) {
      parts.push(es
        ? "Fabricado en drop-stitch con recubrimiento ignífugo B1 (apto para ferias interiores), resistente a UV, impermeable, resistente al viento y operativo de -20°C a +70°C."
        : "Built from high-pressure drop stitch with a B1 flame-retardant coating (approved for indoor trade shows), UV resistant, waterproof, wind resistant, and rated from -20°C to +70°C.");
    }

    // 9. Connect / Modules
    if (/(connect|link|velcro|module|multiple|combine|conectar|unir|varios)/.test(q) && parts.length === 0) {
      parts.push(es
        ? "Sí: varios AirQ’be se conectan lateralmente con Velcro industrial para formar pabellones de 18 m², 27 m² o 36 m²."
        : "Yes — multiple AirQ’be cubes connect seamlessly side-by-side via heavy-duty Velcro into 18 m², 27 m² or 36 m² pavilions.");
      actions.push({ label: es ? "Ver módulos conectados" : "See Connected Modules", fn: () => applyConfigurator('1x3', 'connected') });
    }

    // 10. Accessories
    if (/(sidewall|wall|anchor|spirafix|ballast|accessor|extra|pared|anclaje|lastre)/.test(q)) {
      parts.push(es
        ? "Accesorios oficiales: Transport Box con ruedas (900 €), soplador extra OV-10 (175 €), paredes laterales (Sidewalls), anclajes de suelo Spirafix y cilindros de lastre de agua para asfalto/plazas."
        : "Official accessories: Wheeled Transport Box (€900), Extra OV-10 Blower (€175), AirQ’be Sidewalls, Spirafix ground anchors (grass/sand), and Water Ballast Cylinders (tarmac/plazas).");
    }

    // 11. Industries / Where used / Recommendation
    if (/(motor|auto|paddock|festival|vip|bar|beach|hospitality|sport|golf|sail|expo|trade|fair|feria|donde|use|industr|recommend|recomiend|quote|event|evento)/.test(q) && parts.length === 0) {
      parts.push(es
        ? "AirQ’be se usa en 5 grandes sectores: Hospitality & Activaciones (bares pop-up, playas), Automoción y Motorsport (paddocks), Festivales y VIP, Deporte (regatas, golf, ciclismo) y Ferias Corporativas B1. Para roadshows o ferias recomendamos 1×2 (18 m², 7.900 € base) o 1×3 (27 m², 11.850 € base)."
        : "AirQ’be is trusted across 5 core sectors: Hospitality & Brand Activations, Automotive & Motorsport paddocks, Festivals & VIP hubs, Sport events (regattas, golf, cycling), and B1-certified Trade Shows. For roadshows or expos, we recommend 1×2 (18 m², €7,900 base) or 1×3 (27 m², €11,850 base).");
      actions.push({ label: es ? "Probar 1×2 (18 m²)" : "Try 1×2 (18 m²)", fn: () => applyConfigurator('1x2', 'auto') });
      actions.push({ label: es ? "Probar 1×3 (27 m²)" : "Try 1×3 (27 m²)", fn: () => applyConfigurator('1x3', 'auto') });
    }

    // 12. Contact / HQ / Shipping
    if (/(contact|phone|email|breda|netherlands|holland|ship|deliver|worldwide|contacto|telefono|envio|donde estan)/.test(q)) {
      parts.push(es
        ? "AirQ’be es diseñado y enviado a todo el mundo por Creative Structures Holding B.V. desde Breda (Países Bajos). Tel: +31 (0)76 2100 401 · Email: info@creativeairqbe.nl."
        : "AirQ’be is engineered and shipped worldwide by Creative Structures Holding B.V. in Breda, The Netherlands. Phone: +31 (0)76 2100 401 · Email: info@creativeairqbe.nl.");
    }

    // 13. Fallback / What is AirQ'be
    if (parts.length === 0) {
      parts.push(es
        ? "AirQ’be es el cubo hinchable arquitectónico de 3×3 m de Creative Structures: drop-stitch ignífugo B1, aguanta 150 kg en el techo, se monta en 10 min por 1 persona, cabe en un maletero y cuesta 3.950 € base (incl. soplador OV-10). ¿Quieres ver precios, medidas o un montaje para tu evento?"
        : "AirQ’be is Creative Structures’ architectural 3×3 m inflatable cube: B1 drop-stitch frame, 150 kg roof load, 10-min solo setup, fits in a car trunk, €3,950 base (incl. OV-10 blower). Ask me about pricing, dimensions, custom covers, or multi-unit setups!");
      actions.push({ label: es ? "Ver configurador interactivo" : "Explore Photo Configurator", fn: () => applyConfigurator('1x1', 'auto') });
    }

    return { text: parts.join(" "), actions, chips: nextChips };
  }

  function appendUser(text) {
    const d = document.createElement('div');
    d.className = 'msg-user';
    d.textContent = text;
    advLog.appendChild(d);
    advLog.scrollTop = advLog.scrollHeight;
  }

  function replyWith(userText, overrideObj) {
    appendUser(userText);
    const t = document.createElement('div');
    t.className = 'msg-bot msg-typing';
    t.textContent = "AirQ’be Specialist is typing...";
    advLog.appendChild(t);
    advLog.scrollTop = advLog.scrollHeight;

    const res = overrideObj || buildResponse(userText);
    setTimeout(() => {
      t.className = 'msg-bot';
      t.textContent = res.text;
      if (res.actions && res.actions.length) {
        const wrap = document.createElement('div');
        wrap.className = 'msg-actions';
        res.actions.forEach(a => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'msg-action-btn';
          b.textContent = a.label;
          b.addEventListener('click', a.fn);
          wrap.appendChild(b);
        });
        t.appendChild(wrap);
      }
      if (res.chips) setChips(res.chips);
      advLog.scrollTop = advLog.scrollHeight;
    }, 220);
  }

  if (chatFab) chatFab.addEventListener('click', toggleChat);
  if (chatGreeting) chatGreeting.addEventListener('click', openChat);
  if (advClose) advClose.addEventListener('click', closeChat);
  if (advReset) advReset.addEventListener('click', () => {
    advLog.innerHTML = `<div class="msg-bot">${welcomeMsg}</div>`;
    setChips(defaultChips);
  });

  if (advChips) {
    advChips.addEventListener('click', e => {
      const btn = e.target.closest('button[data-q]');
      if (!btn) return;
      const map = {
        uses: "Where is AirQ’be used?",
        roof: "How much weight can the roof hold (150 kg)?",
        setup: "How fast is setup and transport?",
        price: "What are the published store prices?",
        branding: "How does custom branding work?",
        quote: "Recommend an AirQ’be setup for my event"
      };
      replyWith(btn.textContent, buildResponse(map[btn.dataset.q] || btn.textContent));
    });
  }

  if (advForm && advInput) {
    advForm.addEventListener('submit', e => {
      e.preventDefault();
      const val = advInput.value.trim();
      if (!val) return;
      advInput.value = '';
      replyWith(val);
    });
  }

  const openChatCta = document.getElementById('open-chat-cta');
  if (openChatCta) openChatCta.addEventListener('click', openChat);

  const cfgAskBot = document.getElementById('cfg-ask-bot');
  if (cfgAskBot) cfgAskBot.addEventListener('click', () => {
    openChat();
    const spec = document.getElementById('cfg-spec-readonly').value;
    replyWith("Can you review my selected setup?", {
      text: `Great choice! You configured: ${spec}. Setup takes ${layouts[cfg.layout].setup}, it is B1 flame-retardant certified for indoor & outdoor use (-20°C to +70°C), and every roof section holds up to 150 kg.`,
      actions: [{ label: "See 150 kg Roof Photo", fn: () => applyConfigurator(null, 'roof') }],
      chips: defaultChips
    });
  });

  setChips(defaultChips);
})();
