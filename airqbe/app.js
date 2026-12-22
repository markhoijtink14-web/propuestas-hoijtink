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

// Conversational rule-based AirQ'be Product Advisor (0 EUR, client-side, Creative Structures style)
const chatFab = document.getElementById('chat-fab');
const chatGreeting = document.getElementById('chat-greeting');
const advBox = document.getElementById('advisor-box');
const advClose = document.getElementById('advisor-close');
const advLog = document.getElementById('advisor-log');
const advForm = document.getElementById('advisor-form');
const advInput = document.getElementById('advisor-input');

const replies = {
  uses: "AirQ'be is built for 5 core sectors: Hospitality & Brand Activations (pop-up bars, beach clubs), Automotive & Motorsport paddocks, Entertainment & Festivals, Sport & Outdoor events (regattas, golf, cycling), and B1-certified Corporate Trade Shows.",
  roof: "Its high-pressure drop-stitch roof supports up to 150 kg — strong enough for lighting rigs, speakers, branded signage, or even a full scooter display on top.",
  setup: "1 person sets up a 3×3 m AirQ'be in ~10 minutes using the included OV-10 electric blower (or just a few minutes with multiple blowers). Deflated, it packs cleanly into any standard car trunk.",
  price: "Published AirQ'be store prices: The AirQ'be base unit (incl. 1× OV-10 blower) is €3,950 · Extra OV-10 blower €175 · Wheeled Transport Box €900. Custom printed satin polyester covers, sidewalls, Spirafix anchors and water ballast cylinders are quoted to your setup.",
  branding: "You can customize every exterior wall AND the interior ceiling with full-colour adhesive satin polyester covers — and swap covers between campaigns while reusing the same Carbon Black or Light Grey frame.",
  quote: "Tell me your event type (e.g. trade show, motorsport, beach pop-up, festival) and desired footprint (9 m², 18 m², 27 m² or 36 m²), and I'll recommend the exact AirQ'be configuration and budget."
};

function smartAnswer(raw) {
  const q = raw.toLowerCase();
  if (/(price|cost|euro|€|much|store|buy|precio|cuesta|cuanto)/.test(q)) return replies.price;
  if (/(roof|150|weight|load|scooter|peso|techo|aguanta)/.test(q)) return replies.roof;
  if (/(setup|install|time|minute|blower|ov-10|trunk|car|monta|tiempo|coche|maletero)/.test(q)) return replies.setup;
  if (/(brand|print|logo|cover|color|colour|black|grey|gray|ceiling|personaliz|diseño|lona)/.test(q)) return replies.branding;
  if (/(size|dim|meter|metre|300|height|230|280|m2|medida|altura|grande)/.test(q)) {
    return "Each AirQ'be measures 300 × 300 × 280 cm externally (9 m² footprint) with a 230 cm clear opening height. You can connect multiple units via Velcro to create 18 m² (1×2), 27 m² (1×3) or 36 m² (2×2) pavilions.";
  }
  if (/(connect|link|velcro|module|multiple|combine|conectar|unir|varios)/.test(q)) {
    return "Yes — AirQ'be units connect seamlessly side-by-side via heavy-duty Velcro strips. Try the Design Your Own configurator above to preview 1×1, 1×2, 1×3 or 2×2 layouts with instant budget estimates.";
  }
  if (/(b1|fire|wind|rain|water|weather|temp|outdoor|indoor|certif|fuego|lluvia|viento)/.test(q)) {
    return "AirQ'be uses high-pressure drop stitch with a B1 flame-retardant coating (approved for indoor trade shows), and is UV resistant, waterproof, wind resistant and rated from -20°C to +70°C.";
  }
  if (/(motor|auto|car|paddock|festival|vip|bar|beach|sport|golf|expo|trade|fair|feria|donde|use|industr)/.test(q)) {
    return replies.uses + " For most roadshows or expos we recommend 1×2 (18 m², €7,900 base) or 1×3 (27 m², €11,850 base) with custom satin polyester covers.";
  }
  if (/(contact|phone|email|breda|netherlands|ship|worldwide|quote|presupuesto|contacto|llamar)/.test(q)) {
    return "AirQ'be is engineered and shipped worldwide by Creative Structures Holding B.V. in Breda, The Netherlands. Call +31 (0)76 2100 401, email info@creativeairqbe.nl, or use the quick quote form in the footer.";
  }
  return "AirQ'be is Creative Structures' 3×3 m inflatable drop-stitch cube (150 kg roof load, B1 certified, 10-min solo setup, €3,950 base incl. OV-10 blower). Ask me about pricing, dimensions, industries, branding, or multi-unit setups!";
}

function appendMsg(cls, text) {
  const d = document.createElement('div');
  d.className = cls;
  d.textContent = text;
  advLog.appendChild(d);
  advLog.scrollTop = advLog.scrollHeight;
  return d;
}

function sendBotReply(userText, botText) {
  appendMsg('msg-user', userText);
  const t = appendMsg('msg-bot msg-typing', "AirQ’be Advisor is typing...");
  setTimeout(() => {
    t.className = 'msg-bot';
    t.textContent = botText;
    advLog.scrollTop = advLog.scrollHeight;
  }, 260);
}

function toggleChat() {
  advBox.classList.toggle('open');
  if (chatGreeting) chatGreeting.style.display = advBox.classList.contains('open') ? 'none' : '';
  if (advBox.classList.contains('open') && advInput) advInput.focus();
}
if (chatFab) chatFab.addEventListener('click', toggleChat);
if (chatGreeting) chatGreeting.addEventListener('click', toggleChat);
if (advClose) advClose.addEventListener('click', toggleChat);

document.querySelectorAll('[data-q]').forEach(btn => btn.addEventListener('click', () => {
  sendBotReply(btn.textContent, replies[btn.dataset.q]);
}));

if (advForm && advInput) {
  advForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = advInput.value.trim();
    if (!val) return;
    advInput.value = '';
    sendBotReply(val, smartAnswer(val));
  });
}

const openChatCta = document.getElementById('open-chat-cta');
if (openChatCta) openChatCta.addEventListener('click', () => {
  if (!advBox.classList.contains('open')) toggleChat();
});
const cfgAskBot = document.getElementById('cfg-ask-bot');
if (cfgAskBot) cfgAskBot.addEventListener('click', () => {
  if (!advBox.classList.contains('open')) toggleChat();
  const spec = document.getElementById('cfg-spec-readonly').value;
  sendBotReply("Can you review my selected setup?", `Great choice! You configured: ${spec}. Setup takes ${layouts[cfg.layout].setup}, it is B1 flame-retardant certified for indoor & outdoor use (-20°C to +70°C), and every roof section holds up to 150 kg. Want details on custom covers or anchoring?`);
});
