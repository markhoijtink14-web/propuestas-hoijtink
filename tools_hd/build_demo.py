
import json,sys,os,html
E=html.escape
cfg=json.load(open(sys.argv[1],encoding="utf-8")); d=os.path.dirname(sys.argv[1]); t=cfg["theme"]
dark=t.get("hero")=="dark"
css=f"""
:root{{--ink:{t['ink']};--ink2:{t['ink2']};--bg:{t['bg']};--soft:{t['soft']};--acc:{t['acc']};--acc-d:{t['accd']};--hi:{t['hi']};--mut:{t['mut']};--line:{t['line']};--r:{t['radius']}}}
*{{box-sizing:border-box}}html{{scroll-behavior:smooth}}body{{margin:0;font:400 16px/1.6 {t['body']},system-ui,sans-serif;color:var(--ink);background:var(--bg)}}a{{color:inherit;text-decoration:none}}
.concept{{background:var(--hi);color:#111;font-size:12.5px;text-align:center;padding:7px 12px;font-weight:700}}.concept a{{text-decoration:underline}}
.wrap{{max-width:1200px;margin:0 auto;padding:0 24px}}
header{{background:{'var(--ink)' if dark else '#fff'};color:{'#fff' if dark else 'var(--ink)'};position:sticky;top:0;z-index:40;border-bottom:1px solid {'transparent' if dark else 'var(--line)'}}}
header .wrap{{display:flex;align-items:center;height:74px;gap:28px}}
.logo{{display:flex;align-items:center;gap:11px;font:700 19px/1.05 {t['head']};letter-spacing:-.01em}}
.logo i{{width:42px;height:42px;border-radius:calc(var(--r)/1.6);background:var(--acc);display:grid;place-items:center;color:#fff;font-style:normal;font-size:18px;font-weight:800}}
.logo small{{display:block;font:600 11px {t['body']};letter-spacing:.14em;opacity:.7;text-transform:uppercase;margin-top:3px}}
nav{{margin-left:auto;display:flex;gap:26px;font-weight:600;font-size:15px;opacity:.85}}nav a:hover{{color:var(--acc)}}
.btn{{display:inline-flex;align-items:center;justify-content:center;gap:9px;border:0;padding:15px 22px;border-radius:calc(var(--r)/1.6);font:700 15px {t['body']};cursor:pointer;transition:.2s}}
.btn-a{{background:var(--acc);color:#fff}}.btn-a:hover{{background:var(--acc-d)}}.btn-g{{background:transparent;color:inherit;box-shadow:inset 0 0 0 1.5px currentColor}}.btn-h{{background:var(--hi);color:#111}}
.hero{{background:{'var(--ink)' if dark else 'var(--soft)'};color:{'#fff' if dark else 'var(--ink)'};padding:72px 0 64px}}
.hgrid{{display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:center}}
.kick{{display:inline-flex;gap:8px;align-items:center;border:1px solid {'rgba(255,255,255,.25)' if dark else 'var(--line)'};background:{'transparent' if dark else '#fff'};padding:7px 12px;border-radius:999px;font-size:13px;font-weight:700;color:var(--acc)}}
.hero h1{{font:{t['h1w']} clamp(38px,5.4vw,70px)/1.03 {t['head']};letter-spacing:-.03em;margin:18px 0}}.hero h1 span{{color:var(--acc)}}
.hero p.lead{{font-size:19px;opacity:.8;max-width:560px;margin:0 0 28px}}.cta{{display:flex;gap:12px;flex-wrap:wrap}}
.facts{{display:grid;grid-template-columns:1fr 1fr;gap:14px}}.fact{{background:{'var(--ink2)' if dark else '#fff'};border:1px solid {'rgba(255,255,255,.1)' if dark else 'var(--line)'};border-radius:var(--r);padding:22px}}
.fact b{{font:{t['h1w']} 38px/1 {t['head']};color:var(--acc);display:block}}.fact span{{font-size:14px;opacity:.75}}
.fact.big{{grid-column:span 2;background:var(--acc);color:#fff;border:0}}.fact.big b{{color:#fff}}
.ticker{{background:var(--ink);color:#fff;padding:16px 0;font:700 15px {t['body']};white-space:nowrap;overflow:hidden}}.ticker div{{display:inline-block;animation:tk 34s linear infinite}}@keyframes tk{{to{{transform:translateX(-50%)}}}}
section{{padding:90px 0}}.lab{{font:700 13px {t['body']};letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}}
h2{{font:{t['h1w']} clamp(30px,4vw,50px)/1.06 {t['head']};letter-spacing:-.025em;margin:10px 0 0}}
.sh{{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:40px;flex-wrap:wrap}}.sh p{{max-width:440px;margin:0;color:var(--mut)}}
.svc{{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}}.s{{border:1px solid var(--line);border-radius:var(--r);padding:28px;background:#fff;transition:.2s}}
.s:hover{{border-color:var(--acc);transform:translateY(-3px)}}.s .ic{{width:48px;height:48px;border-radius:calc(var(--r)/1.4);background:var(--soft);display:grid;place-items:center;font-size:24px}}
.s h3{{font:700 20px {t['head']};margin:16px 0 6px}}.s p{{margin:0;color:var(--mut);font-size:15.5px}}
.calc{{background:var(--ink);color:#fff}}.calc .wrap{{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start}}.calc .intro{{opacity:.8;font-size:18px;margin:18px 0}}
.cbox{{background:var(--ink2);border:1px solid rgba(255,255,255,.12);border-radius:var(--r);padding:30px}}
.cbox label{{font:700 12px {t['body']};letter-spacing:.14em;text-transform:uppercase;opacity:.65;display:block}}
.opts{{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 22px}}.opts button{{background:transparent;border:1.5px solid rgba(255,255,255,.22);color:#fff;padding:13px;border-radius:calc(var(--r)/1.6);font:600 15px {t['body']};cursor:pointer;text-align:left}}
.opts button.on{{border-color:var(--hi);color:var(--hi);background:rgba(255,255,255,.05)}}input[type=range]{{width:100%;accent-color:var(--hi);margin:10px 0 22px}}.val{{float:right;letter-spacing:0;text-transform:none;font-size:15px;opacity:1}}
.res{{border-top:1px solid rgba(255,255,255,.15);padding-top:20px}}.res .rec{{font:700 20px {t['head']};margin:6px 0}}.res b{{font:{t['h1w']} 40px/1 {t['head']};color:var(--hi);display:block;margin-top:8px}}.res small{{opacity:.65;font-size:13px;display:block;margin-top:10px}}
.why{{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}}.w{{background:var(--soft);border-radius:var(--r);padding:26px}}.w b{{font:{t['h1w']} 30px {t['head']};color:var(--acc)}}.w h3{{font:700 18px {t['head']};margin:8px 0 4px}}.w p{{margin:0;color:var(--mut);font-size:15px}}
.zones{{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}}.zones span{{background:#fff;border:1.5px solid var(--line);padding:9px 15px;border-radius:999px;font-weight:700;font-size:14px}}
.ct{{background:var(--acc);color:#fff}}.ct .wrap{{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center}}.ct .d{{font:600 17px/1.9 {t['body']}}}.ct .d small{{opacity:.85;font-size:13px}}
footer{{background:var(--ink);color:rgba(255,255,255,.6);font-size:13.5px;padding:32px 0 110px}}footer a{{color:#fff;text-decoration:underline}}
@media (max-width:960px){{nav{{display:none}}.hgrid,.calc .wrap,.ct .wrap{{grid-template-columns:1fr}}.svc,.why{{grid-template-columns:1fr 1fr}}}}
@media (max-width:600px){{.svc,.why{{grid-template-columns:1fr}}header .btn{{display:none}}section{{padding:62px 0}}.opts{{grid-template-columns:1fr}}.hero{{padding:48px 0}}}}
"""
c=cfg
facts="".join(f'<div class="fact{" big" if f.get("big") else ""}"><b>{f["n"]}</b><span>{f["t"]}</span></div>' for f in c["facts"])
svc="".join(f'<div class="s"><div class="ic">{s[0]}</div><h3>{s[1]}</h3><p>{s[2]}</p></div>' for s in c["services"])
why="".join(f'<div class="w"><b>{w[0]}</b><h3>{w[1]}</h3><p>{w[2]}</p></div>' for w in c["why"])
zones="".join(f"<span>{z}</span>" for z in c["zones"])
nav="".join(f'<a href="#{a}">{b}</a>' for a,b in c["nav"])
page=f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>Propuesta de rediseño · {E(c['empresa'])} (demo)</title><link rel="stylesheet" href="../assets/fonts/fonts.css"><style>{css}{c.get('extra_css','')}</style></head><body>
<div class="concept">🔎 Propuesta conceptual de rediseño preparada por Hoijtink Digital para {E(c['empresa'])}. No es la web oficial de la empresa. · <a href="propuesta.html">Ver qué mejora esta propuesta y su precio (desde 550 €, IVA incluido)</a></div>
<header><div class="wrap"><a class="logo" href="#"><i>{c['logo_mark']}</i><span>{c['logo_name']}<small>{c['logo_sub']}</small></span></a><nav>{nav}</nav><a class="btn btn-a" href="#" data-open-bot="{c['bot_cta']}">{c['header_cta']}</a></div></header>
<section class="hero"><div class="wrap hgrid"><div><span class="kick">{c['kick']}</span><h1>{c['h1']}</h1><p class="lead">{c['lead']}</p><div class="cta">{c['hero_cta']}</div></div><div class="facts">{facts}</div></div></section>
<div class="ticker"><div>{c['ticker']} {c['ticker']}&nbsp;</div></div>
<section id="servicios"><div class="wrap"><div class="sh"><div><span class="lab">Qué hacemos</span><h2>{c['svc_h2']}</h2></div><p>{c['svc_p']}</p></div><div class="svc">{svc}</div></div></section>
<section class="calc" id="calculadora"><div class="wrap"><div><span class="lab" style="color:var(--hi)">{c['calc_lab']}</span><h2>{c['calc_h2']}</h2><p class="intro">{c['calc_intro']}</p><p style="opacity:.6;font-size:14px">{c['calc_biz']}</p></div><div class="cbox">{c['calc_html']}</div></div></section>
<section id="porque"><div class="wrap"><div class="sh"><div><span class="lab">Por qué nosotros</span><h2>{c['why_h2']}</h2></div></div><div class="why">{why}</div><div style="margin-top:56px"><span class="lab">Dónde trabajamos</span><div class="zones">{zones}</div></div></div></section>
<section class="ct" id="contacto"><div class="wrap"><div><span class="lab" style="color:#fff;opacity:.8">Contacto</span><h2>{c['ct_h2']}</h2></div><div><div class="d">{c['ct_d']}</div><div class="cta" style="margin-top:20px">{c['ct_cta']}</div></div></div></section>
<footer><div class="wrap">Propuesta conceptual de rediseño preparada por Hoijtink Digital. Diseño y textos propios; {c['fuentes']}, a validar antes de publicar. {c.get('calc_note','Los precios de la calculadora son de ejemplo.')} No es la web oficial de la empresa. · <a href="propuesta.html">Qué mejora esta propuesta</a></div></footer>
<script>
const fmt=n=>(Math.round(n/10)*10).toLocaleString('es-ES');
function pick(box,cb){{box.onclick=e=>{{const b=e.target.closest('button');if(!b)return;box.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');cb(b);calc()}}}}
{c['calc_js']}
document.getElementById('toBot').onclick=e=>{{e.preventDefault();HDBot.open();setTimeout(()=>HDBot.send('{c['bot_cta']}'),700)}};
window.BOT_CONFIG={c['bot_js']};
</script><script src="../assets/chatbot.js"></script></body></html>"""
open(os.path.join(d,"index.html"),"w",encoding="utf-8").write(page);print("ok",d)
