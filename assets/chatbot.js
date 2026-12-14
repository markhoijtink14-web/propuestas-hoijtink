/*
 * Asistente de demostración - Hoijtink Digital
 * Motor de chatbot 100 % local: no envía datos a ningún servidor ni a terceros.
 * Cada web le pasa su propia configuración en window.BOT_CONFIG.
 */
(function () {
  const C = window.BOT_CONFIG;
  if (!C) return;

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ€ ]/g, ' ');
  const $ = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  const css = `
  .hd-bot-launch{position:fixed;right:22px;bottom:22px;z-index:9998;display:flex;align-items:center;gap:10px;border:0;cursor:pointer;
    background:${C.accent};color:${C.accentText || '#fff'};font:600 15px/1 ${C.font || 'system-ui'};padding:14px 18px 14px 14px;border-radius:999px;
    box-shadow:0 12px 30px -8px rgba(0,0,0,.35);transition:transform .2s}
  .hd-bot-launch:hover{transform:translateY(-2px)}
  .hd-bot-launch .dot{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center}
  .hd-bot-launch .tag{font-size:10px;letter-spacing:.08em;background:rgba(0,0,0,.18);padding:3px 6px;border-radius:5px;margin-left:2px}
  .hd-bot{position:fixed;right:22px;bottom:22px;z-index:9999;width:min(390px,calc(100vw - 24px));height:min(620px,calc(100vh - 40px));
    display:none;flex-direction:column;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 30px 70px -15px rgba(0,0,0,.45);
    font:400 14.5px/1.45 ${C.font || 'system-ui'};color:#1d2228}
  .hd-bot.open{display:flex;animation:hdIn .25s ease}
  @keyframes hdIn{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}
  .hd-head{background:${C.headBg || C.accent};color:${C.headText || C.accentText || '#fff'};padding:16px 16px 12px}
  .hd-head-row{display:flex;align-items:center;gap:12px}
  .hd-ava{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.18);display:grid;place-items:center;font-weight:700;font-size:16px}
  .hd-title{font-weight:700;font-size:15.5px}
  .hd-sub{font-size:12px;opacity:.85;display:flex;align-items:center;gap:6px}
  .hd-sub i{width:7px;height:7px;border-radius:50%;background:#5ee08f;display:inline-block}
  .hd-x{margin-left:auto;background:rgba(255,255,255,.16);border:0;color:inherit;width:32px;height:32px;border-radius:10px;cursor:pointer;font-size:18px}
  .hd-demo{margin-top:10px;font-size:11.5px;line-height:1.35;background:rgba(0,0,0,.2);padding:7px 9px;border-radius:9px}
  .hd-body{flex:1;overflow-y:auto;padding:16px 14px;background:${C.bodyBg || '#f5f6f8'};display:flex;flex-direction:column;gap:9px}
  .hd-msg{max-width:86%;padding:10px 13px;border-radius:15px;white-space:pre-line;word-wrap:break-word}
  .hd-msg.bot{background:#fff;border:1px solid #e6e8ec;border-bottom-left-radius:5px;align-self:flex-start}
  .hd-msg.me{background:${C.accent};color:${C.accentText || '#fff'};border-bottom-right-radius:5px;align-self:flex-end}
  .hd-msg b{font-weight:700}
  .hd-msg ul{margin:4px 0 0;padding-left:18px;white-space:normal}
  .hd-quick{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:100%}
  .hd-quick button{border:1.5px solid ${C.accent};background:#fff;color:${C.quickText || C.accent};border-radius:999px;padding:7px 11px;font:600 12.5px/1 ${C.font || 'system-ui'};cursor:pointer}
  .hd-quick button:hover{background:${C.accent};color:${C.accentText || '#fff'}}
  .hd-card{align-self:stretch;background:#fff;border:1px dashed ${C.accent};border-radius:14px;padding:12px 13px;font-size:13px}
  .hd-card h5{margin:0 0 6px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:${C.quickText || C.accent}}
  .hd-card table{width:100%;border-collapse:collapse}
  .hd-card td{padding:3px 0;vertical-align:top}.hd-card td:first-child{color:#6b7280;width:42%}
  .hd-card .note{margin-top:8px;font-size:11.5px;color:#6b7280}
  .hd-typing{align-self:flex-start;background:#fff;border:1px solid #e6e8ec;border-radius:15px;padding:12px 14px;display:flex;gap:4px}
  .hd-typing span{width:6px;height:6px;border-radius:50%;background:#9aa1ab;animation:hdB 1s infinite}
  .hd-typing span:nth-child(2){animation-delay:.15s}.hd-typing span:nth-child(3){animation-delay:.3s}
  @keyframes hdB{0%,80%,100%{opacity:.3;transform:none}40%{opacity:1;transform:translateY(-3px)}}
  .hd-foot{display:flex;gap:8px;padding:10px;border-top:1px solid #eceef1;background:#fff}
  .hd-foot input{flex:1;border:1.5px solid #e1e4e8;border-radius:12px;padding:11px 12px;font:inherit;outline:none}
  .hd-foot input:focus{border-color:${C.accent}}
  .hd-foot button{border:0;background:${C.accent};color:${C.accentText || '#fff'};border-radius:12px;padding:0 15px;font:700 14px ${C.font || 'system-ui'};cursor:pointer}
  .hd-legal{font-size:10.5px;color:#8a919b;text-align:center;padding:0 10px 8px;background:#fff}
  @media (max-width:520px){.hd-bot{right:6px;bottom:6px;width:calc(100vw - 12px);height:calc(100vh - 12px);border-radius:16px}.hd-bot-launch .lbl{display:none}}
  `;
  document.head.appendChild($('style', null, css));

  const chatIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/></svg>';
  const launch = $('button', 'hd-bot-launch', `<span class="dot">${chatIcon}</span><span class="lbl">${C.launchLabel || 'Pregúntanos'}</span><span class="tag">DEMO</span>`);
  launch.setAttribute('aria-label', 'Abrir asistente de demostración');
  const box = $('div', 'hd-bot');
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', C.botName);
  box.innerHTML = `
    <div class="hd-head"><div class="hd-head-row"><div class="hd-ava">${C.avatar || 'IA'}</div>
      <div><div class="hd-title">${C.botName}</div><div class="hd-sub"><i></i> ${C.subtitle || 'Responde al instante, 24 h'}</div></div>
      <button class="hd-x" aria-label="Cerrar">×</button></div>
      <div class="hd-demo">${C.demoNote || `⚠️ <b>Demostración</b> preparada por Hoijtink Digital. No es un canal oficial de ${C.brand}: lo que escribas no se envía a nadie y se borra al cerrar la página.`}</div></div>
    <div class="hd-body"></div>
    <form class="hd-foot"><input placeholder="Escribe tu pregunta…" aria-label="Mensaje" autocomplete="off"><button>Enviar</button></form>
    <div class="hd-legal">Prototipo conceptual · respuestas basadas en información pública de ${C.brand}</div>`;
  document.body.append(launch, box);

  const body = box.querySelector('.hd-body');
  const input = box.querySelector('input');
  let flow = null, data = {}, started = false;

  const scroll = () => { body.scrollTop = body.scrollHeight; };
  const addMsg = (html, who) => { const m = $('div', 'hd-msg ' + who, html); body.appendChild(m); scroll(); return m; };
  const clearQuick = () => body.querySelectorAll('.hd-quick').forEach((q) => q.remove());
  const addQuick = (list) => {
    if (!list || !list.length) return;
    const q = $('div', 'hd-quick');
    list.forEach((l) => { const b = $('button', null, l); b.type = 'button'; b.onclick = () => send(l); q.appendChild(b); });
    body.appendChild(q); scroll();
  };
  const botSay = (msgs, quick) => new Promise((res) => {
    msgs = [].concat(msgs);
    let i = 0;
    const next = () => {
      if (i >= msgs.length) { addQuick(quick); return res(); }
      const t = $('div', 'hd-typing', '<span></span><span></span><span></span>');
      body.appendChild(t); scroll();
      const m = msgs[i++];
      setTimeout(() => { t.remove(); if (typeof m === 'object' && m.card) addCard(m.card); else addMsg(m, 'bot'); next(); }, Math.min(1100, 380 + String(m).length * 6));
    };
    next();
  });
  const addCard = (card) => {
    const el = $('div', 'hd-card');
    el.innerHTML = `<h5>${card.title}</h5><table>${card.rows.map(([k, v]) => `<tr><td>${k}</td><td><b>${v || '—'}</b></td></tr>`).join('')}</table>${card.note ? `<div class="note">${card.note}</div>` : ''}`;
    body.appendChild(el); scroll();
  };

  function match(text) {
    const t = ' ' + norm(text) + ' ';
    if (C.quickMap && C.quickMap[text]) return C.intents.find((i) => i.id === C.quickMap[text]);
    let best = null, score = 0;
    for (const it of C.intents) {
      let s = 0;
      for (const k of it.k) if (t.includes(norm(k))) s += norm(k).length;
      if (s > score) { score = s; best = it; }
    }
    return best;
  }

  function startFlow(id) {
    flow = { id, def: C.flows[id], step: 0 }; data = {};
    const d = flow.def;
    botSay([].concat(d.intro || [], d.steps[0].q), d.steps[0].options);
  }

  function flowAnswer(text) {
    const d = flow.def, st = d.steps[flow.step];
    if (st.validate) { const err = st.validate(text); if (err) return botSay(err, st.options); }
    data[st.field] = text;
    flow.step++;
    if (flow.step < d.steps.length) {
      const nx = d.steps[flow.step];
      const q = typeof nx.q === 'function' ? nx.q(data) : nx.q;
      return botSay(q, nx.options);
    }
    const out = d.done(data);
    flow = null;
    botSay(out.msgs.concat([{ card: out.card }]).concat(out.after || []), out.quick || C.quick);
  }

  function send(text) {
    text = String(text).trim();
    if (!text) return;
    clearQuick();
    addMsg(text.replace(/</g, '&lt;'), 'me');
    input.value = '';
    if (flow) {
      if (/^(cancelar|salir|menu|menú)$/i.test(text)) { flow = null; return botSay('De acuerdo, lo dejamos aquí. ¿En qué más te ayudo?', C.quick); }
      return flowAnswer(text);
    }
    const it = match(text);
    if (!it) return botSay(C.fallback, C.fallbackQuick || C.quick);
    if (it.flow) { if (it.a) return botSay(it.a).then(() => startFlow(it.flow)); return startFlow(it.flow); }
    botSay(typeof it.a === 'function' ? it.a(text) : it.a, it.quick || C.quick);
  }

  const open = () => {
    box.classList.add('open'); launch.style.display = 'none';
    if (!started) { started = true; botSay(C.greeting, C.quick); }
    setTimeout(() => input.focus(), 250);
  };
  launch.onclick = open;
  document.querySelectorAll('[data-open-bot]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); open(); const f = b.getAttribute('data-open-bot'); if (f) setTimeout(() => send(f), 600); }));
  box.querySelector('.hd-x').onclick = () => { box.classList.remove('open'); launch.style.display = ''; };
  box.querySelector('form').onsubmit = (e) => { e.preventDefault(); send(input.value); };
  window.HDBot = { open, send };
})();
