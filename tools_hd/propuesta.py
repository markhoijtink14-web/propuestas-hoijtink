
import json,sys,html,os
E=html.escape
d=json.load(open(sys.argv[1],encoding="utf-8"))
li=lambda xs:"".join(f"<li>{x}</li>" for x in xs)
c=d.get("accent","#1f8ef1")
page=f"""<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>Qué mejora esta propuesta · {E(d['empresa'])} (Hoijtink Digital)</title><link rel="stylesheet" href="../assets/fonts/fonts.css">
<style>*{{box-sizing:border-box}}body{{margin:0;font:400 16px/1.6 Manrope,system-ui,sans-serif;color:#14202e;background:#f5f7fa}}
.concept{{background:#ffb020;font-size:12.5px;text-align:center;padding:7px;font-weight:700}}.wrap{{max-width:1040px;margin:auto;padding:0 22px}}
header{{background:#0b1d33;color:#fff;padding:46px 0 40px}}header small{{letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:#9fb3c8;font-size:12px}}
h1{{font:700 clamp(30px,4.4vw,48px)/1.08 'Space Grotesk',sans-serif;margin:10px 0 12px;letter-spacing:-.02em}}header p{{color:#c3d0de;max-width:680px;margin:0}}
.btn{{display:inline-block;margin-top:22px;background:{c};color:#fff;padding:13px 20px;border-radius:12px;font-weight:700;text-decoration:none}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:34px 0}}.card{{background:#fff;border-radius:18px;padding:26px;border:1px solid #e1e7ee}}
.card h2{{font:700 21px 'Space Grotesk';margin:0 0 12px}}.bad h2{{color:#c0392b}}.good h2{{color:#1e8a4c}}
.card li{{margin:7px 0}}.bad li::marker{{content:'✗  ';color:#c0392b}}.good li::marker{{content:'✓  ';color:#1e8a4c}}
table{{width:100%;border-collapse:collapse}}td,th{{padding:10px;border-bottom:1px solid #e1e7ee;text-align:left;vertical-align:top}}th{{font-size:13px;color:#5b6b80;text-transform:uppercase;letter-spacing:.08em}}
.price{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}}.p{{background:#fff;border:1px solid #e1e7ee;border-radius:18px;padding:22px}}.p.rec{{border:2px solid {c}}}.p b{{font:700 32px 'Space Grotesk'}}.p small{{color:#5b6b80}}
.note{{background:#fff8e6;border:1px solid #ffd98a;border-radius:14px;padding:18px;font-size:14.5px;margin:26px 0}}
footer{{color:#5b6b80;font-size:13px;padding:30px 0 60px}}
@media(max-width:760px){{.grid,.price{{grid-template-columns:1fr}}table,tbody,tr,td{{display:block;width:100%}}tr:first-child{{display:none}}tr{{border-bottom:1px solid #e1e7ee;padding:10px 0}}td{{border:0;padding:3px 0}}td:nth-child(3){{color:#5b6b80;font-size:14px}}}}
.cta2{{background:#0b1d33;color:#fff;border-radius:18px;padding:26px;margin:30px 0 0}}.cta2 h2{{font:700 22px 'Space Grotesk';margin:0 0 6px}}.cta2 a{{color:#fff}}</style></head><body>
<div class="concept">⚠️ Propuesta conceptual de Hoijtink Digital — no es la web oficial de {E(d['empresa'])}.</div>
<header><div class="wrap"><small>Propuesta de Hoijtink Digital · {E(d['fecha'])}</small><h1>Qué mejora esta propuesta para {E(d['empresa'])}</h1><p>{d['resumen']}</p><a class="btn" href="index.html">Ver la demo →</a></div></header>
<div class="wrap">
<div class="grid"><div class="card bad"><h2>Situación de la web actual</h2><ul>{li(d['actual'])}</ul><small style="color:#5b6b80">{d['fuente_actual']}</small></div>
<div class="card good"><h2>Qué resuelve esta demo</h2><ul>{li(d['mejora'])}</ul></div></div>
<div class="card"><h2>Funciones incluidas en la demo</h2><table><tr><th>Función</th><th>Qué aporta al negocio</th><th>Estado en la demo</th></tr>{''.join(f'<tr><td><b>{a}</b></td><td>{b}</td><td>{s}</td></tr>' for a,b,s in d['funciones'])}</table></div>
<div class="note"><b>Pendiente de confirmar con la empresa antes de publicar:</b><ul>{li(d['pendiente'])}</ul></div>
<h2 style="font:700 26px 'Space Grotesk'">Inversión orientativa</h2>
<div class="price">{''.join(f'<div class="p{" rec" if i==1 else ""}"><small>{n}</small><br><b>{p}</b><p>{t}</p></div>' for i,(n,p,t) in enumerate(d['precios']))}</div>
<p style="margin:16px 0 4px"><b>Precios + IVA · 1er mes gratis en todas las cuotas mensuales.</b></p><p style="margin:0;color:#5b6b80">Solo web: mantenimiento opcional 29 €/mes (alcance cerrado, 1–2 rondas de cambios). Web + Chatbot IA y Full Equip: 49 €/mes (con tope de mensajes).</p>
<div class="cta2"><h2>¿Hablamos?</h2><p style="margin:0 0 14px;color:#c3d0de">Responda a nuestro correo o escriba a <a href="mailto:hoijtinkjr@gmail.com">hoijtinkjr@gmail.com</a> y le explicamos la propuesta sin compromiso.</p><a class="btn" style="margin-top:0" href="index.html">Ver la demo →</a></div>
<footer>Datos tomados de fuentes públicas indicadas; las cifras de la auditoría dependen de la máquina que mide. Página de demostración sin indexar en buscadores (noindex).</footer></div></body></html>"""
open(os.path.join(os.path.dirname(sys.argv[1]),"propuesta.html"),"w",encoding="utf-8").write(page); print("ok")
