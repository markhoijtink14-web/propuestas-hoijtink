const mBtn = document.getElementById('mobile-toggle');
const nav = document.getElementById('nav-links');
if (mBtn && nav) {
  mBtn.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

const products = [
  { id: 'es129', cat: 'famille', badge: 'ENFANT < 140 CM', name: 'Easy Ski 129', desc: 'Park, pistes et poudre pour enfants (< 140 cm). Facile et ludique dès les premiers virages.', shape: '200 / 160 / 184', radius: 'R 7 m', piste: 50, fr: 50, price: 240, img: 'assets/img/board-easy-169.jpg' },
  { id: 'es169', cat: 'famille', badge: 'POLYVALENT · < 175 CM', name: 'Easy Ski 169', desc: 'Park, piste et poudre pour skieurs < 175 cm. Existe aussi en 149 (360 €) et 159 cm (480 €).', shape: '238 / 200 / 222', radius: 'R 12 m', piste: 50, fr: 50, price: 480, img: 'assets/img/board-easy-169.jpg' },
  { id: 'es179', cat: 'famille', badge: 'POLYVALENT · < 185 CM', name: 'Easy Ski 179', desc: 'Le tout-terrain facile de toute la famille. Existe aussi en 187 et 197 cm (480 €).', shape: '242 / 205 / 226', radius: 'R 16 m', piste: 50, fr: 50, price: 480, img: 'assets/img/board-easy-179.jpg' },
  { id: 'ar178', cat: 'piste', badge: 'PISTE & VITESSE', name: 'Alpine Rocket 178', desc: 'L’arme parabolique pintail pour couper la piste, les bosses et rester polyvalent en forêt. Existe en 168 & 186 cm.', shape: '242 / 200 / 230', radius: 'R 14 m', piste: 70, fr: 30, price: 580, img: 'assets/img/board-ar-178.jpg' },
  { id: 'gt165', cat: 'piste', badge: 'SUPER CARVING', name: 'G-Turn 165', desc: 'Ultra taillé et symétrique, rocker avant + swallow tail pour les courbes couchées sur neige dure.', shape: '266 / 210 / 262', radius: 'R 10 m', piste: 90, fr: 10, price: 480, img: 'assets/img/board-ar-178.jpg' },
  { id: 'fs178', cat: 'freeride', badge: 'FREERIDE POLYVALENT', name: 'Flake Shot 178', desc: 'Pour les forêts et tous les jours de poudre, tout en gardant un carving précis sur piste.', shape: '252 / 210 / 240', radius: 'R 14 m', piste: 30, fr: 70, price: 580, img: 'assets/img/board-fs-178.jpg' },
  { id: 'fs188', cat: 'freeride', badge: 'FREERIDE VITESSE', name: 'Flake Shot 188', desc: 'Stabilité et portance maximale à grande vitesse en freeride et poudreuse.', shape: '252 / 210 / 240', radius: 'R 17 m', piste: 30, fr: 70, price: 580, img: 'assets/img/board-fs-188.jpg' },
  { id: 'bp184', cat: 'freeride', badge: 'POUDRE PROFONDE', name: 'Big Pow 184 / 194', desc: 'Shape fat backcountry pour les neiges très profondes (252/220/238 en 184 · 262/230/248 en 194).', shape: '252 / 220 / 238', radius: 'R 16 m', piste: 10, fr: 90, price: 580, img: 'assets/img/board-bp-184.jpg' },
  { id: 'ia178', cat: 'rando', badge: 'MONOSPLIT RANDO', name: 'Split Ice Axe Free 178', desc: 'Le monoski split pour la free rando et l’alpinisme. Compatible peaux taillées, couteaux et PROFX Touring.', shape: '250 / 210 / 236', radius: 'R 15 m', piste: 50, fr: 50, price: 680, img: 'assets/img/board-ia-178.jpg' }
];

const catalogGrid = document.getElementById('catalog-grid');
function renderCatalog(cat) {
  const list = cat === 'all' ? products : products.filter(p => p.cat === cat);
  catalogGrid.innerHTML = list.map(p => `
    <article class="prod-card">
      <div class="prod-img-wrap">
        <span class="prod-cat-badge">${p.badge}</span>
        <img src="${p.img}" alt="Monoski Snowgunz ${p.name}" />
      </div>
      <div class="prod-body">
        <h3>${p.name}</h3>
        <p class="prod-desc">${p.desc}</p>
        <div class="prod-specs"><span>${p.shape} mm</span><span>${p.radius}</span></div>
        <div>
          <div class="ratio-bar"><div class="ratio-piste" style="width:${p.piste}%"></div><div class="ratio-fr" style="width:${p.fr}%"></div></div>
          <div class="ratio-labels"><span>${p.cat === 'rando' ? '50% Rando' : p.piste + '% Piste'}</span><span>${p.cat === 'rando' ? '50% Free Rando' : p.fr + '% Freeride'}</span></div>
        </div>
        <div class="prod-foot">
          <span class="prod-price">${p.price} €</span>
          <button type="button" class="btn-add-sm" data-add-item="Monoski ${p.name}|${p.price}">Ajouter</button>
        </div>
      </div>
    </article>
  `).join('');
}
renderCatalog('all');

document.querySelectorAll('.f-tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.f-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCatalog(btn.dataset.cat);
}));
document.querySelectorAll('[data-jump-cat]').forEach(btn => btn.addEventListener('click', () => {
  const cat = btn.dataset.jumpCat;
  document.querySelectorAll('.f-tab').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  renderCatalog(cat);
  document.getElementById('gamme').scrollIntoView({ behavior: 'smooth' });
}));

/* CART */
const cart = [];
const drawer = document.getElementById('cart-drawer');
function renderCart() {
  document.getElementById('cart-count').textContent = cart.length;
  const el = document.getElementById('cart-items');
  if (!cart.length) {
    el.innerHTML = '<p class="cart-empty">Votre panier est vide. Ajoutez un monoski ou configurez un pack.</p>';
    document.getElementById('cart-total').textContent = '0 €';
    return;
  }
  el.innerHTML = cart.map((item, i) => `<div class="cart-item"><span>${item.name}</span><strong>${item.price} €</strong><button type="button" data-rm="${i}" aria-label="Retirer">✕</button></div>`).join('');
  const sum = cart.reduce((a, b) => a + b.price, 0);
  document.getElementById('cart-total').textContent = sum.toLocaleString('fr-FR') + ' €';
}
function addToCart(name, price) {
  cart.push({ name, price: Number(price) });
  renderCart();
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}
document.body.addEventListener('click', e => {
  const add = e.target.closest('[data-add-item]');
  if (add) { const [n, p] = add.dataset.addItem.split('|'); addToCart(n, p); }
  const rm = e.target.closest('[data-rm]');
  if (rm) { cart.splice(Number(rm.dataset.rm), 1); renderCart(); }
});
document.getElementById('cart-open-btn').addEventListener('click', () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); });
document.getElementById('cart-close-btn').addEventListener('click', () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); });
document.getElementById('add-custom-btn').addEventListener('click', () => addToCart('Option Graphisme Personnalisable (5–10 j)', 150));
document.getElementById('cart-checkout-btn').addEventListener('click', () => {
  document.getElementById('cart-status').textContent = cart.length
    ? '✓ Sélection prête (mode démo). Contactez service@snowgunz.com ou 06 81 21 35 98 pour finaliser.'
    : 'Ajoutez d’abord un produit à votre sélection.';
});

/* INTERACTIVE FINDER */
const finder = { height: 178, weight: 75, prog: 'piste', style: 'balanced' };
let activeRec = null;

function computeRecommendation() {
  const h = finder.height, p = finder.prog, s = finder.style;
  let rec;
  if (h < 140) rec = { name: 'Monoski Easy Ski 129', price: 240, shape: '200 / 160 / 184', radius: 'R 7 m', ratio: '50% Piste / 50% FR', desc: 'Parfait pour les enfants < 140 cm : facile, léger et évolutif.', img: 'assets/img/board-easy-169.jpg' };
  else if (h < 160 && p === 'famille') rec = { name: 'Monoski Easy Ski 149', price: 360, shape: '220 / 180 / 204', radius: 'R 9 m', ratio: '50% Piste / 50% FR', desc: 'Idéal ados et petits gabarits (< 160 cm) en piste, park et poudre.', img: 'assets/img/board-easy-169.jpg' };
  else if (p === 'famille') {
    const sz = s === 'agile' ? (h < 175 ? '159' : '169') : (s === 'fast' ? (h > 185 ? '197' : '187') : (h < 175 ? '169' : '179'));
    rec = { name: `Monoski Easy Ski ${sz}`, price: 480, shape: sz === '169' ? '238 / 200 / 222' : '242 / 205 / 226', radius: sz === '169' ? 'R 12 m' : 'R 16 m', ratio: '50% Piste / 50% FR', desc: 'Le monoski polyvalent et accessible pour progresser partout sans effort.', img: 'assets/img/board-easy-179.jpg' };
  } else if (p === 'carving') {
    rec = { name: 'Monoski G-Turn 165', price: 480, shape: '266 / 210 / 262', radius: 'R 10 m', ratio: '90% Piste / 10% FR', desc: 'Super carving ultra taillé, rocker avant et swallow tail pour les virages couchés.', img: 'assets/img/board-ar-178.jpg' };
  } else if (p === 'piste') {
    const sz = s === 'agile' || h < 170 ? '168' : (s === 'fast' && h >= 182 ? '186' : '178');
    rec = { name: `Monoski Alpine Rocket ${sz}`, price: 580, shape: sz === '168' ? '232 / 190 / 220' : '242 / 200 / 230', radius: sz === '168' ? 'R 11 m' : 'R 14 m', ratio: '70% Piste / 30% FR', desc: 'Puissant et précis sur neige dure et bosses, tout en restant agile hors-piste.', img: 'assets/img/board-ar-178.jpg' };
  } else if (p === 'freeride') {
    const sz = s === 'fast' || h >= 182 ? '188' : '178';
    rec = { name: `Monoski Flake Shot ${sz}`, price: 580, shape: '252 / 210 / 240', radius: sz === '188' ? 'R 17 m' : 'R 14 m', ratio: '30% Piste / 70% FR', desc: 'Référence freeride polyvalente : déjauge immédiatement en poudre et carve sur piste.', img: sz === '188' ? 'assets/img/board-fs-188.jpg' : 'assets/img/board-fs-178.jpg' };
  } else if (p === 'bigpow') {
    const sz = s === 'fast' || h >= 185 ? '194' : '184';
    rec = { name: `Monoski Big Pow ${sz}`, price: 580, shape: sz === '194' ? '262 / 230 / 248' : '252 / 220 / 238', radius: sz === '194' ? 'R 21 m' : 'R 16 m', ratio: '10% Piste / 90% FR', desc: 'Flottaison hors-norme pour les journées de poudreuse profonde et backcountry.', img: sz === '194' ? 'assets/img/board-bp-194.jpg' : 'assets/img/board-bp-184.jpg' };
  } else {
    rec = { name: 'Monoski Split Ice Axe Free 178', price: 680, shape: '250 / 210 / 236', radius: 'R 15 m', ratio: '50% Rando / 50% Free', desc: 'Monosplit conçu à Chamonix pour la randonnée, la pente raide et les expéditions.', img: 'assets/img/board-ia-178.jpg' };
  }
  activeRec = rec;
  const [bPrice, bName] = document.getElementById('f-binding').value.split('|');
  const customOn = document.getElementById('f-custom').checked;
  const total = rec.price + Number(bPrice) + (customOn ? 150 : 0);

  document.getElementById('rec-flex').textContent = `FLEX CALIBRÉ · ${finder.weight} KG`;
  document.getElementById('rec-img').src = rec.img;
  document.getElementById('rec-name').textContent = rec.name;
  document.getElementById('rec-desc').textContent = rec.desc;
  document.getElementById('rec-shape').textContent = rec.shape;
  document.getElementById('rec-radius').textContent = rec.radius;
  document.getElementById('rec-ratio').textContent = rec.ratio;
  document.getElementById('rec-total').textContent = total.toLocaleString('fr-FR') + ' €';
  document.getElementById('rec-breakdown').textContent = `Planche ${rec.price} €${Number(bPrice) ? ' + ' + bName + ' ' + bPrice + ' €' : ''}${customOn ? ' + Custom 150 €' : ''} · Garantie 5 ans · Made in EU`;
}

document.getElementById('f-height').addEventListener('input', e => { finder.height = Number(e.target.value); document.getElementById('f-height-val').textContent = finder.height + ' cm'; computeRecommendation(); });
document.getElementById('f-weight').addEventListener('input', e => { finder.weight = Number(e.target.value); document.getElementById('f-weight-val').textContent = finder.weight + ' kg'; computeRecommendation(); });
document.getElementById('f-prog').addEventListener('click', e => {
  const b = e.target.closest('.pill-btn'); if (!b) return;
  document.querySelectorAll('#f-prog .pill-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); finder.prog = b.dataset.val; computeRecommendation();
});
document.getElementById('f-style').addEventListener('click', e => {
  const b = e.target.closest('.pill-btn'); if (!b) return;
  document.querySelectorAll('#f-style .pill-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); finder.style = b.dataset.val; computeRecommendation();
});
document.getElementById('f-binding').addEventListener('change', computeRecommendation);
document.getElementById('f-custom').addEventListener('change', computeRecommendation);
document.getElementById('rec-add-btn').addEventListener('click', () => {
  const [bPrice, bName] = document.getElementById('f-binding').value.split('|');
  const customOn = document.getElementById('f-custom').checked;
  const total = activeRec.price + Number(bPrice) + (customOn ? 150 : 0);
  addToCart(`Pack ${activeRec.name} (Flex ${finder.weight} kg${Number(bPrice) ? ' + ' + bName.split('(')[0].trim() : ''}${customOn ? ' + Custom' : ''})`, total);
});
computeRecommendation();

/* CONTACT FORM */
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const nm = document.getElementById('cf-name').value.trim();
  const topic = document.getElementById('cf-topic').value;
  document.getElementById('cf-status').textContent = `✓ Merci ${nm} ! Votre demande (${topic}) est prête pour l’atelier Chamonix (service@snowgunz.com · 06 81 21 35 98).`;
});

/* CHATBOT FR / EN / ES */
(function initChat() {
  const fab = document.getElementById('chat-fab');
  const greet = document.getElementById('chat-greeting');
  const box = document.getElementById('advisor-box');
  const log = document.getElementById('advisor-log');
  const chipsEl = document.getElementById('advisor-chips');
  const input = document.getElementById('advisor-input');
  const chips = [
    { q: 'taille', label: 'Quelle taille choisir ?' },
    { q: 'profx', label: 'Fixations PROFX' },
    { q: 'custom', label: 'Custom Design (150 €)' },
    { q: 'prix', label: 'Tarifs de la gamme' },
    { q: 'chamonix', label: 'Magasin & Location' }
  ];
  const open = () => { box.classList.add('open'); if (greet) greet.style.display = 'none'; setTimeout(() => input.focus(), 60); };
  const close = () => { box.classList.remove('open'); if (greet && window.innerWidth > 720) greet.style.display = ''; };

  function answer(raw) {
    const q = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const es = /(hola|precio|talla|cuanto|donde|alquil|fijacion|envio)/.test(q);
    const en = /(hello|hi|price|size|binding|custom|rental|shipping)/.test(q) && !es;
    if (/(profx|fixation|binding|fijacion|marker|plum)/.test(q)) {
      return { text: es ? 'Las fijaciones Snowgunz PROFX (1,0 kg, placas y estribos) cuestan 150 € en pack (-50%) o 300 € sueltas. También hay Marker Squire 11 (120 €), Griffon 13 (150 €) y Plum / PROFX Touring para split.' : en ? 'Snowgunz PROFX monoski bindings (1.0 kg) are €150 in a pack (-50%) or €300 solo. Safety bindings Marker Squire 11 (€120), Griffon 13 (€150) & Plum Guide 12 (€300) are also available.' : 'Les fixations spéciales Snowgunz PROFX (1,0 kg) sont à 150 € en pack (-50%) ou 300 € seules. Nous proposons aussi Marker Squire 11 (120 €), Griffon 13 (150 €) et les kits Split PROFX Touring / Plum.', act: { label: 'Voir les fixations', fn: () => document.getElementById('fixations').scrollIntoView({ behavior: 'smooth' }) } };
    }
    if (/(custom|graphism|deco|perso|design|logo)/.test(q)) {
      return { text: es ? 'El Graphisme Personnalisable cuesta 150 € (tus fotos/logos o 100 diseños), impresión cuatricromía + barniz pro, listo en 5–10 días.' : 'Le Graphisme Personnalisable coûte 150 € sur tous les modèles : vos photos/logos ou 100 décos riders, impression quadri + vernissage pro, prêt en 5 à 10 jours.', act: { label: 'Ouvrir Custom Lab', fn: () => document.getElementById('custom').scrollIntoView({ behavior: 'smooth' }) } };
    }
    if (/(taille|size|talla|poids|kg|cm|1m|freeride|piste|carving|split|rando)/.test(q)) {
      return { text: es ? 'Regla Chamonix: Monoski < altura (+manejable), = altura (equilibrado), > altura (+velocidad/flotación). El flex se calibra a tu peso. ¡Prueba el configurador arriba!' : 'Règle Chamonix : Monoski < votre taille (+maniable), = votre taille (équilibré), > votre taille (+vitesse/flottaison). Le flex est adapté à votre poids !', act: { label: 'Lancer le Configurateur', fn: () => document.getElementById('finder').scrollIntoView({ behavior: 'smooth' }) } };
    }
    if (/(prix|tarif|price|precio|combien|euro)/.test(q)) {
      return { text: 'Tarifs direct usine (Garantie 5 ans · Made in EU) : Easy Ski enfant dès 240 € (129 cm) / 360 € (149 cm) · Adulte Easy Ski & G-Turn 480 € · Alpine Rocket, Flake Shot & Big Pow 580 € · Split Ice Axe 680 € · Custom +150 €.', act: { label: 'Voir le catalogue', fn: () => document.getElementById('gamme').scrollIntoView({ behavior: 'smooth' }) } };
    }
    if (/(chamonix|magasin|location|louer|shop|contact|livraison|rental)/.test(q)) {
      return { text: 'Magasin CHAMONIX SKI : 117 Route des Pècles, 74400 Chamonix · service@snowgunz.com · 06 81 21 35 98 · Livraison 48H France et réseau de 100+ magasins partenaires (Alpes, Pyrénées, Baqueira, Suisse, USA).', act: { label: 'Infos Chamonix', fn: () => document.getElementById('chamonix').scrollIntoView({ behavior: 'smooth' }) } };
    }
    return { text: 'Snowgunz conçoit des monoskis à Chamonix (Made in EU, garantie 5 ans) pour piste, freeride, carving et split rando. Dites-moi votre taille, poids et programme !', act: { label: 'Trouver ma taille', fn: () => document.getElementById('finder').scrollIntoView({ behavior: 'smooth' }) } };
  }

  function pushMsg(txt) {
    const u = document.createElement('div'); u.className = 'msg-user'; u.textContent = txt; log.appendChild(u);
    const res = answer(txt);
    const b = document.createElement('div'); b.className = 'msg-bot'; b.textContent = res.text;
    if (res.act) {
      const w = document.createElement('div'); w.className = 'msg-actions';
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'msg-action-btn'; btn.textContent = res.act.label;
      btn.addEventListener('click', () => { close(); res.act.fn(); }); w.appendChild(btn); b.appendChild(w);
    }
    log.appendChild(b); log.scrollTop = log.scrollHeight;
  }

  chipsEl.innerHTML = chips.map(c => `<button type="button" data-q="${c.q}">${c.label}</button>`).join('');
  chipsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pushMsg(b.textContent); });
  document.getElementById('advisor-form').addEventListener('submit', e => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; pushMsg(v); });
  fab.addEventListener('click', () => box.classList.contains('open') ? close() : open());
  greet.addEventListener('click', open);
  document.getElementById('nav-chat-btn').addEventListener('click', open);
  document.getElementById('advisor-close').addEventListener('click', close);
  document.getElementById('advisor-reset').addEventListener('click', () => { log.innerHTML = '<div class="msg-bot">Bonjour ! Je suis le conseiller Snowgunz Chamonix (FR / EN / ES). Demandez-moi quelle taille choisir, les fixations PROFX ou le Custom Design !</div>'; });
})();
