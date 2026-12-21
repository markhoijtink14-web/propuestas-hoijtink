# Genera index.html. Uso: python3 web-corporativa/_build.py
import html,os
E=html.escape;D=os.path.dirname(os.path.abspath(__file__))
TEL="+34 644 76 52 17";TELH="+34644765217"
I={"web":'<path d="M3 5h18v14H3z"/><path d="M3 9h18"/>',"chat":'<path d="M21 12a8 8 0 0 1-11.6 7L4 20l1.2-4.4A8 8 0 1 1 21 12z"/>',
"auto":'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 3 3v6.5M15.5 18H9a3 3 0 0 1-3-3V8.5"/>',
"ai":'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2"/><circle cx="12" cy="12" r="3.5"/>'}
ic=lambda k:f'<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{I[k]}</svg></span>'
SV=[("web","Una web que trae llamadas","Una web clara, rápida y pensada para el móvil, que explica lo que haces y pone fácil pedirte presupuesto.",
 ["Diseño propio para tu negocio, sin plantillas","Calculadora o presupuestador si tu sector lo pide","Aparecer en Google en tu zona","Cada solicitud te llega al momento"],"Desde 350 € + IVA","Web"),
("chat","Un asistente que atiende por ti","Responde lo de siempre (horarios, precios orientativos, zonas) y, cuando alguien necesita algo, te deja su ficha lista para llamar.",
 ["Atiende a cualquier hora, también en fines de semana","Distingue una urgencia de un presupuesto","Te avisa por correo o WhatsApp","Lo puedes probar en esta misma web"],"Incluido desde Web + Chatbot IA","Asistente"),
("auto","Menos papeleo repetido","Los avisos, presupuestos y recordatorios que hoy haces a mano salen solos, sin que tengas que aprender ningún programa.",
 ["Avisos automáticos cuando entra una solicitud","Respuestas de confirmación al cliente","Recordatorios de citas y revisiones","Datos ordenados en una hoja o en tu agenda"],"Presupuesto según tu caso","Automatización"),
("ai","IA, solo donde te ahorre tiempo","Un asistente con IA que conoce tus servicios y responde preguntas abiertas, con límites claros. Si en tu caso no compensa, te lo decimos.",
 ["Aprende de la información de tu negocio","No inventa precios ni promete lo que no haces","Pasa la conversación a una persona cuando hace falta","Te explicamos el coste de uso antes de empezar"],"Incluido en Web + Chatbot IA y Full Equip","IA")]
PJ=[("climatizaciones-malaga-2000","Climatizaciones Málaga 2000","Climatización","Asesor que recomienda el equipo según la vivienda y asistente que registra averías."),
("yanez-electricidad-granada","Yáñez Electricidad","Electricidad","Calculadora de cargador para coche eléctrico y flujo de urgencias con consejos de seguridad."),
("fontaneria-arcega-zaragoza","Fontanería Arcega","Fontanería","Aviso de avería en un minuto, con prioridad si sale agua, y calculadora de cuotas."),
("refrisur-sevilla","Refrisur","Climatización","Calculadora con los precios cerrados que la empresa ya publica en su web."),
("aluminios-fatima-cordoba","Aluminios Fátima","Carpintería de aluminio","Configurador de ventanas con medidas, serie y acabado para pedir presupuesto."),
("afp-reformas-zaragoza","Reformas AFP","Reformas","Presupuestador de reforma y asistente que resuelve las dudas de obra.")]
MORE=[("clinica-dental-test-lugo","una clínica dental"),("gestoria-esparza-logrono","una gestoría"),("toldos-frutos","un taller de lonas")]
SE=[("❄️","Climatización","Averías en verano y presupuestos de equipos.","../climatizaciones-malaga-2000/"),("⚡","Electricidad","Urgencias, boletines y cargadores.","../yanez-electricidad-granada/"),
("🔧","Fontanería","Fugas que no pueden esperar.","../fontaneria-arcega-zaragoza/"),("🏗️","Reformas","Presupuestos con medidas y fotos.","../afp-reformas-zaragoza/"),
("🍽️","Restaurantes","Reservas sin coger el teléfono en plena comida.",None),("🦷","Clínicas","Citas y dudas sin saturar la recepción.","../clinica-dental-test-lugo/"),
("🏠","Inmobiliarias","Visitas con compradores que encajan.",None),("🛍️","Comercios","Horarios, stock y pedidos, respondidos.","../toldos-frutos/"),("💼","Servicios profesionales","Primeras consultas ordenadas.","../gestoria-esparza-logrono/")]
PL=[("Solo web","","350 €","Alcance cerrado, 1–2 rondas de cambios.",["Web clara y rápida pensada para móvil","Calculadora o presupuestador","Formulario conectado a tu correo","Mantenimiento opcional: 29 €/mes (1er mes gratis)"],False),
("Web + Chatbot IA","","550 €","49 €/mes (1er mes gratis, con tope de mensajes).",["Todo lo del plan Solo web","Chatbot con IA entrenado con tu negocio","Avisos de solicitudes al instante","1er mes de mantenimiento e IA gratis"],True),
("Full Equip","","690 €","49 €/mes (1er mes gratis, con tope de mensajes).",["Web + Chatbot IA","Google Business Profile optimizado y sistema de reseñas","Botón y leads directos a WhatsApp","SEO local básico"],False)]
FAQ=[("¿Pago algo por la demo?","No te comprometes a nada. Te enseñamos cómo quedaría tu web y, si te convence, hablamos de precio y plazos."),
("¿Cuánto cuesta?","Solo web desde 350 € + IVA (mantenimiento opcional 29 €/mes), Web + Chatbot IA por 550 € + IVA (49 €/mes) y Full Equip por 690 € + IVA (49 €/mes). Todos con el 1er mes gratis y precio cerrado antes de empezar."),
("¿Cuánto se tarda?","Depende de lo que necesites. Te damos el plazo por escrito antes de empezar."),
("¿Tengo que saber de tecnología?","No. Nosotros lo montamos y te lo dejamos funcionando. Si quieres cambiar algo, nos escribes."),
("¿Y después de publicar?","En Solo web el mantenimiento es opcional (29 €/mes + IVA, 1er mes gratis). En Web + Chatbot IA y Full Equip la cuota mensual es de 49 €/mes + IVA (1er mes gratis, con tope de mensajes) e incluye hosting, mantenimiento y soporte del asistente."),
("¿La IA puede decir cosas que no debe?","La configuramos con la información de tu negocio y con límites: no da precios cerrados ni promete lo que no haces, y pasa a una persona cuando hace falta.")]
NEEDS=["Web nueva","Mejorar mi web","Asistente o chatbot","Automatizar tareas","No lo sé todavía"]

svc="".join(f'''<article class="s rv">{ic(k)}<h3>{E(t)}</h3><p>{E(d)}</p><ul>{"".join(f"<li>{E(x)}</li>" for x in fs)}</ul>
<div class="foot"><span class="from">{E(pr)}</span><a class="btn btn-g btn-s" href="#contacto" data-need="{E(nd)}">Pedir información</a></div></article>''' for k,t,d,fs,pr,nd in SV)
pj="".join(f'''<article class="p rv"><div class="th"><img src="img/{d}.webp" alt="Portada de la demo de {E(n)}" width="720" height="450" loading="lazy" decoding="async"><span class="tag">Proyecto conceptual</span></div>
<div class="bd"><span class="sec">{E(s)}</span><h3>{E(n)}</h3><p>{E(t)}</p><a class="btn btn-g btn-s" href="../{d}/" target="_blank" rel="noopener">Probar la demo <span aria-hidden="true">↗</span><span class="hp"> (se abre en otra pestaña)</span></a></div></article>''' for d,n,s,t in PJ)
more=", ".join(f'<a class="lk" href="../{d}/" target="_blank" rel="noopener">{E(t)}</a>' for d,t in MORE)
se="".join(f'<div class="sc rv"><h3><span aria-hidden="true">{e}</span>{E(n)}</h3><p>{E(p)}</p>'+(f'<a href="{u}" target="_blank" rel="noopener">Ver un ejemplo →</a>' if u else '<a href="#contacto" data-need="No lo sé todavía">Cuéntanos tu caso →</a>')+'</div>' for e,n,p,u in SE)
pl="".join(f'''<div class="pl rv{" rec" if r else ""}"><h3>{E(n)}</h3><div class="amt">{f"<s>{o}</s>" if o else ""}{p}</div><small>+ IVA · {E(t)}</small><ul>{"".join(f"<li>{E(x)}</li>" for x in fs)}</ul>
<a class="btn {"btn-p" if r else "btn-g"}" href="#contacto" data-need="{"Web nueva"}">Pide tu demo</a></div>''' for n,o,p,t,fs,r in PL)
faq="".join(f"<details><summary>{E(q)}</summary><p>{E(a)}</p></details>" for q,a in FAQ)
needs="".join(f'<label><input type="radio" name="necesidad" value="{E(n)}"{" required" if i==0 else ""}><span>{E(n)}</span></label>' for i,n in enumerate(NEEDS))
U="https://markhoijtink14-web.github.io/propuestas-hoijtink/web-corporativa/"
page=f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hoijtink Digital · Webs y asistentes para autónomos y pymes</title>
<meta name="description" content="Webs, asistentes y automatizaciones para autónomos y pymes. Te enseñamos tu web funcionando antes de que decidas. Desde 350 € + IVA.">
<link rel="canonical" href="{U}"><meta name="robots" content="index, follow"><meta name="theme-color" content="#0E3B3D">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="Hoijtink Digital">
<meta property="og:title" content="Hoijtink Digital · Tu web, trabajando para tu negocio"><meta property="og:description" content="Webs, asistentes y automatizaciones para autónomos y pymes. Pide tu demo sin compromiso.">
<meta property="og:url" content="{U}"><meta property="og:image" content="{U}img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.png" type="image/png"><link rel="stylesheet" href="../assets/fonts/fonts.css"><link rel="stylesheet" href="styles.css">
<script>document.documentElement.classList.add("js")</script><script src="config.js"></script></head><body>
<a class="skip" href="#main">Saltar al contenido</a>
<header class="top"><div class="wrap nav"><a class="brand" href="#main" aria-label="Hoijtink Digital, inicio"><img src="assets/logo.png" alt="" width="38" height="38" data-cfg-logo>Hoijtink Digital</a>
<button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
<nav class="menu" id="menu" aria-label="Principal"><a href="#servicios">Servicios</a><a href="#ejemplos">Ejemplos</a><a href="#sectores">Sectores</a><a href="#precios">Precios</a><a href="#contacto">Contacto</a></nav>
<a class="tel" href="tel:{TELH}" data-cfg-tel>{TEL}</a><a class="btn btn-p btn-s" href="#contacto">Pide tu demo</a></div></header>
<main id="main">
<section class="hero"><div class="wrap hgrid"><div>
<span class="eyebrow">Webs, asistentes y automatización para pymes</span>
<h1>Tu web, trabajando para tu negocio. <em>También cuando tú no puedes coger el teléfono.</em></h1>
<p class="lead">Hacemos webs, asistentes y automatizaciones para autónomos y pymes. Antes de que decidas nada, te enseñamos tu web funcionando.</p>
<div class="cta"><a class="btn btn-p" href="#contacto">Pide tu demo sin compromiso</a><a class="btn btn-g" href="#ejemplos">Ver ejemplos</a></div>
<div class="trust"><span>Desde 350 € + IVA</span><span>Demo antes de decidir</span><span>Trato directo, sin intermediarios</span></div></div>
<div class="shot"><div class="frame"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><img src="img/climatizaciones-malaga-2000.webp" alt="Demo de web para una empresa de climatización con asesor de equipos" width="720" height="450" fetchpriority="high"></div>
<div class="badge"><b>Ejemplo de demo</b>Así le enseñamos su web a una empresa de climatización de Málaga.</div></div></div></section>

<section class="sand" id="nosotros"><div class="wrap">
<div class="sh rv"><span class="lab">Quiénes somos</span><h2>Un estudio pequeño que trabaja contigo, sin intermediarios.</h2>
<p>Ayudamos a negocios como el tuyo a atender mejor y a conseguir más clientes con su web. Hablamos claro, te enseñamos el trabajo antes de que pagues y solo usamos IA cuando te ahorra tiempo de verdad.</p></div>
<div class="ben"><div class="b rv"><span class="n">01</span><h3>Ahorra tiempo</h3><p>Lo repetitivo (preguntas, avisos, recordatorios) se resuelve solo.</p></div>
<div class="b rv"><span class="n">02</span><h3>Atiende mejor</h3><p>Tus clientes reciben respuesta al momento, a cualquier hora.</p></div>
<div class="b rv"><span class="n">03</span><h3>Más clientes</h3><p>Una web que se entiende y pone fácil pedirte presupuesto.</p></div></div></div></section>

<section id="servicios"><div class="wrap">
<div class="sh rv"><span class="lab">Servicios</span><h2>Lo que hacemos por tu negocio.</h2><p>Puedes empezar por una sola cosa y añadir el resto cuando lo necesites.</p></div>
<div class="svc">{svc}</div></div></section>

<section class="sand" id="ejemplos"><div class="wrap">
<div class="sh rv"><span class="lab">Ejemplos y demos</span><h2>Así quedaría la web de un negocio como el tuyo.</h2><p>Son propuestas que hemos preparado para empresas reales con su información pública. Ábrelas y prueba la calculadora y el asistente.</p></div>
<div class="pj">{pj}</div>
<p class="more">También hay demos para {more}. «Proyecto conceptual» significa que es una propuesta nuestra, no la web oficial de la empresa.</p>
<div class="cta" style="margin-top:22px"><a class="btn btn-p" href="#contacto">Quiero una demo de mi negocio</a></div></div></section>

<section class="dark" id="sectores"><div class="wrap">
<div class="sh rv"><span class="lab">Sectores</span><h2>Conocemos cómo trabaja tu sector.</h2><p>Cada negocio tiene sus urgencias y sus preguntas de siempre. La web y el asistente se adaptan a ellas.</p></div>
<div class="sect">{se}</div></div></section>

<section id="proceso"><div class="wrap">
<div class="sh rv"><span class="lab">Cómo trabajamos</span><h2>Cuatro pasos y sabes siempre en qué punto estamos.</h2></div>
<div class="steps"><div class="st rv"><h3>Hablamos</h3><p>Nos cuentas cómo trabajas y qué te gustaría mejorar. Unos minutos, por teléfono o por escrito.</p></div>
<div class="st rv"><h3>Te enseñamos tu demo</h3><p>Preparamos una demo con tus servicios y tus datos para que la pruebes.</p></div>
<div class="st rv"><h3>Ajustamos y publicamos</h3><p>Cambiamos lo que quieras, lo probamos en móvil y ordenador y lo publicamos.</p></div>
<div class="st rv"><h3>Te acompañamos</h3><p>Te enseñamos a usarlo y, si quieres, nos ocupamos del mantenimiento.</p></div></div></div></section>

<section class="sand" id="precios"><div class="wrap">
<div class="sh rv"><span class="lab">Precios</span><h2>Precios claros, sin sorpresas.</h2><p>Tarifa única para pymes y negocios locales (+ IVA). Primer mes de cuota mensual gratis.</p></div>
<div class="price">{pl}</div>
<p class="pnote">Todos los precios son + IVA. Solo web incluye alcance cerrado (1–2 rondas de cambios) y mantenimiento opcional de 29 €/mes (1er mes gratis). Web + Chatbot IA y Full Equip incluyen 49 €/mes (1er mes gratis, con tope de mensajes).</p></div></section>

<section id="faq"><div class="wrap"><div class="sh rv"><span class="lab">Preguntas frecuentes</span><h2>Lo que nos suelen preguntar.</h2></div><div class="faq rv">{faq}</div></div></section>

<section class="dark" id="contacto"><div class="wrap ct">
<div class="ctside rv"><span class="lab">Contacto</span><h2>Pide tu demo sin compromiso.</h2><p>Cuéntanos en dos líneas a qué te dedicas. Te respondemos por la vía que prefieras.</p>
<div class="ways" id="ways"></div></div>
<form class="f rv" id="leadForm" novalidate>
<div class="fld"><label for="f-nombre">Tu nombre *</label><input id="f-nombre" name="nombre" autocomplete="name" required></div>
<div class="fld"><label for="f-contacto">Teléfono o correo *</label><input id="f-contacto" name="contacto" autocomplete="tel" required placeholder="Como prefieras que te contactemos"></div>
<fieldset class="fld"><legend>¿Qué necesitas? *</legend><div class="pills">{needs}</div></fieldset>
<div class="fld"><label for="f-msg">Cuéntanos un poco más <small>(opcional)</small></label><textarea id="f-msg" name="mensaje" placeholder="Por ejemplo: tengo una empresa de reformas y quiero que me lleguen presupuestos con fotos."></textarea></div>
<input class="hp" type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true">
<label class="chk"><input type="checkbox" id="f-ok" required><span>Acepto la <a class="lk" href="privacidad.html">política de privacidad</a>. *</span></label>
<div class="msg" id="fMsg" role="status" aria-live="polite"></div>
<button class="btn btn-p" type="submit">Pedir mi demo</button></form></div></section>
</main>
<footer><div class="wrap"><div class="fg"><a class="brand" href="#main"><img src="assets/logo.png" alt="" width="34" height="34" data-cfg-logo>Hoijtink Digital</a>
<nav aria-label="Pie"><a href="#servicios">Servicios</a><a href="#ejemplos">Ejemplos</a><a href="#precios">Precios</a><a href="#contacto">Contacto</a><a href="privacidad.html">Privacidad y aviso legal</a></nav></div>
<div class="legal" id="legal">© <span id="yr"></span> Hoijtink Digital.</div></div></footer>
<div class="mbar" aria-label="Acciones rápidas"><a class="btn btn-g" href="tel:{TELH}" data-cfg-tel>Llamar</a><a class="btn btn-p" href="#contacto">Pide tu demo</a></div>
<script src="app.js" defer></script><script src="bot.js" defer></script><script src="../assets/chatbot.js" defer></script>
</body></html>'''
open(os.path.join(D,"index.html"),"w",encoding="utf-8").write(page);print("ok")
