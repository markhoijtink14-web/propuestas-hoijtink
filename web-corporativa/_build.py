# Genera index.html a partir de los datos de abajo. Uso: python3 web-corporativa/_build.py
import html,os
E=html.escape
D=os.path.dirname(os.path.abspath(__file__))
I={ # iconos SVG (trazo)
"web":'<path d="M3 5h18v14H3z"/><path d="M3 9h18"/><circle cx="6" cy="7" r=".6"/>',
"redo":'<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>',
"chat":'<path d="M21 12a8 8 0 0 1-11.6 7L4 20l1.2-4.4A8 8 0 1 1 21 12z"/>',
"ai":'<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/>',
"auto":'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 3 3v6.5M15.5 18H9a3 3 0 0 1-3-3V8.5"/>',
"lead":'<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',
"plug":'<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
"cons":'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'}
ic=lambda k:f'<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{I[k]}</svg></span>'
SV=[("web","Desarrollo web","Webs corporativas y landings diseñadas a medida, rápidas y pensadas para el móvil.",
 "Una web que no explica bien lo que haces ni invita a contactar.","Más visitas que se convierten en llamadas y solicitudes.",["Diseño propio","Móvil primero","SEO técnico","Formularios conectados"]),
("redo","Rediseño y optimización","Renovamos tu web actual: diseño, textos, velocidad y estructura, sin perder lo que ya funciona.",
 "Web anticuada, lenta o con restos de plantilla que resta confianza.","Una imagen actual y una web que carga rápido y se entiende al momento.",["Auditoría inicial","Mejora de velocidad","Textos claros","Migración segura"]),
("chat","Chatbots inteligentes","Asistentes para tu web que responden dudas frecuentes y recogen solicitudes a cualquier hora.",
 "Consultas que llegan fuera de horario y se pierden.","Atención 24/7 y fichas de cliente listas para llamar.",["Preguntas frecuentes","Recogida de datos","Avisos por correo","Derivación a WhatsApp"]),
("ai","Asistentes de IA","Asistentes con IA generativa entrenados con la información de tu empresa, con límites claros.",
 "Preguntas abiertas que un menú fijo no sabe responder.","Respuestas útiles y coherentes con tus servicios y precios.",["Base de conocimiento propia","Respuestas controladas","Traspaso a una persona","Registro de conversaciones"]),
("auto","Automatización de procesos","Conectamos formularios, correo, hojas de cálculo y avisos para eliminar tareas repetitivas.",
 "Horas perdidas copiando datos y respondiendo lo mismo.","Menos trabajo manual y menos errores.",["Flujos automáticos","Avisos instantáneos","Informes periódicos","Plantillas de respuesta"]),
("lead","Captación de clientes","Calculadoras, presupuestadores y campañas que generan solicitudes cualificadas.",
 "Muchos contactos poco interesados y pocos que encajan.","Solicitudes con la información necesaria para presupuestar.",["Calculadoras de precio","Cualificación previa","Landings de campaña","Medición de conversiones"]),
("plug","Integraciones a medida","Unimos tu web con las herramientas que ya usas: agenda, CRM, correo o mensajería.",
 "Datos repartidos en programas que no se comunican.","Toda la información donde la necesitas, sin duplicar trabajo.",["Agenda y reservas","CRM","APIs","Correo y WhatsApp Business"]),
("cons","Consultoría e implantación de IA","Analizamos tu negocio y te decimos dónde la IA aporta de verdad, y dónde no.",
 "Mucho ruido sobre IA y ninguna idea clara de por dónde empezar.","Un plan concreto, priorizado y con costes claros.",["Diagnóstico","Hoja de ruta","Implantación guiada","Formación del equipo"])]
SE=[("❄️","Climatización","Avisos de avería y presupuestos de equipos que llegan por teléfono a cualquier hora.",["Asesor de equipos","Registro de averías","Calculadora de precio"],"../climatizaciones-malaga-2000/"),
("⚡","Electricidad","Urgencias mezcladas con presupuestos y poco tiempo para atender.",["Flujo de urgencias","Calculadora de cargador VE","Presupuestos guiados"],"../yanez-electricidad-granada/"),
("🔧","Fontanería","Fugas y averías que necesitan prioridad frente a obras programadas.",["Aviso de avería en un minuto","Calculadora de cuotas","Consejos de seguridad"],"../fontaneria-arcega-zaragoza/"),
("🏗️","Reformas","Muchas peticiones sin medidas ni presupuesto orientativo.",["Presupuestador por m²","Fases de obra","Solicitud con fotos"],"../afp-reformas-zaragoza/"),
("🍽️","Restaurantes","Reservas por teléfono en plena hora punta.",["Reservas online","Menú y alérgenos","Respuestas a preguntas frecuentes"],None),
("🦷","Clínicas","Recepción saturada con citas y dudas repetidas.",["Solicitud de cita","Preguntas sobre tratamientos","Recordatorios"],"../clinica-dental-test-lugo/"),
("🏠","Inmobiliarias","Contactos poco cualificados por cada inmueble.",["Cualificación de compradores","Agenda de visitas","Valoración orientativa"],None),
("🛍️","Comercios","Clientes que preguntan stock, horarios y envíos por todos los canales.",["Catálogo y pedidos","Asistente de preguntas","Avisos por WhatsApp"],"../toldos-frutos/"),
("💼","Servicios profesionales","Consultas iniciales que ocupan tiempo antes de saber si encajan.",["Formulario de primera consulta","Documentación necesaria","Agenda de reuniones"],"../gestoria-esparza-logrono/")]
PJ=[("climatizaciones-malaga-2000","Climatizaciones Málaga 2000","Climatización","Web con asesor de equipos y asistente que registra averías y presupuestos.",["Asesor de equipos","Asistente de averías","Envío real de solicitudes"],"clima"),
("refrisur-sevilla","Refrisur","Climatización","Calculadora de precio cerrado con las ofertas publicadas por la empresa.",["Calculadora de precio","Asistente de presupuesto","Envío real de solicitudes"],"clima"),
("yanez-electricidad-granada","Yáñez Electricidad","Electricidad","Calculadora de cargador de coche eléctrico y flujo de urgencias.",["Calculadora VE","Flujo de urgencias","Envío real de solicitudes"],"oficios"),
("fontaneria-arcega-zaragoza","Fontanería Arcega","Fontanería","Aviso de avería con prioridad y calculadora de cuota a 12 meses.",["Aviso de avería","Calculadora de cuota","Envío real de solicitudes"],"oficios"),
("aluminios-fatima-cordoba","Aluminios Fátima","Carpintería de aluminio","Configurador de ventanas con medidas, serie y acabado.",["Configurador","Asistente de presupuesto","Envío real de solicitudes"],"oficios"),
("afp-reformas-zaragoza","Reformas AFP","Reformas","Presupuestador de reforma y asistente para resolver dudas de obra.",["Presupuestador","Asistente guiado","Proceso de obra"],"oficios"),
("clinica-dental-test-lugo","Clínica Dental Test","Clínicas","Web de clínica con solicitud de cita y asistente de dudas.",["Solicitud de cita","Asistente de dudas","Tratamientos"],"servicios"),
("gestoria-esparza-logrono","Gestoría Esparza","Servicios profesionales","Servicios explicados con claridad y asistente para la primera consulta.",["Asistente de consultas","Servicios claros","Contacto directo"],"servicios"),
("toldos-frutos","Toldos Frutos","Comercio e industria","Calculadora de lonas a medida y asistente para pedidos y reparaciones.",["Calculadora de lona","Asistente de pedidos","Accesorios"],"servicios")]
ST=[("Analizar","Revisamos tu web, tus procesos y cómo llegan hoy tus clientes."),("Detectar oportunidades","Priorizamos lo que más impacto tiene en solicitudes y tiempo ahorrado."),
("Diseñar","Te enseñamos una demo funcional antes de que decidas."),("Desarrollar e integrar","Construimos la web, el asistente y las conexiones con tus herramientas."),
("Revisar y probar","Probamos en móvil, tablet y escritorio, y cada formulario de principio a fin."),("Entregar y mantener","Publicamos, te formamos y, si lo quieres, nos ocupamos del mantenimiento.")]
SVC_OPTS=[s[1] for s in SV]+["Otro / no lo sé"]

svc_html="".join(f'''<article class="s rv"><div class="top">{ic(k)}<h3>{E(t)}</h3></div><p class="of">{E(o)}</p>
<div class="pb"><div class="bad"><b>Problema</b>{E(p)}</div><div><b>Beneficio</b>{E(b)}</div></div>
<ul class="feat" aria-label="Funcionalidades">{"".join(f"<li>{E(x)}</li>" for x in fs)}</ul>
<a class="btn btn-p btn-s" href="#contacto" data-service="{E(t)}">Pedir presupuesto de {E(t.lower())}</a></article>''' for k,t,o,p,b,fs in SV)
sec_html="".join(f'''<article class="sc rv"><span class="em" aria-hidden="true">{e}</span><h3>{E(n)}</h3><p>{E(p)}</p><ul>{"".join(f"<li>{E(x)}</li>" for x in fs)}</ul>
{f'<a class="lk" href="{u}" target="_blank" rel="noopener">Ver un proyecto de {E(n.lower())} →</a>' if u else '<a class="lk" href="#contacto" data-service="Otro / no lo sé">Cuéntanos tu caso →</a>'}</article>''' for e,n,p,fs,u in SE)
pj_html="".join(f'''<article class="p rv" data-cat="{c}"><div class="th"><img src="img/{d}.webp" alt="Vista previa de la demo de {E(n)}" width="720" height="450" loading="lazy" decoding="async"><span class="tag">Proyecto conceptual</span></div>
<div class="bd"><span class="sct">{E(s)}</span><h3>{E(n)}</h3><p>{E(t)}</p><ul class="feat" aria-label="Funcionalidades">{"".join(f"<li>{E(x)}</li>" for x in fs)}</ul>
<a class="btn btn-g btn-s" href="../{d}/" target="_blank" rel="noopener">Ver la demo <span aria-hidden="true">↗</span><span class="sr" style="position:absolute;left:-9999px"> (se abre en otra pestaña)</span></a></div></article>''' for d,n,s,t,fs,c in PJ)
st_html="".join(f'<article class="st rv"><h3>{E(a)}</h3><p>{E(b)}</p></article>' for a,b in ST)
opts="".join(f'<option>{E(o)}</option>' for o in SVC_OPTS)

page=f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hoijtink Digital · Desarrollo web, IA y automatización para empresas</title>
<meta name="description" content="Webs a medida, chatbots, asistentes de IA y automatizaciones para pymes. Te enseñamos una demo funcional antes de que decidas. Solicita tu presupuesto.">
<link rel="canonical" href="https://markhoijtink14-web.github.io/propuestas-hoijtink/web-corporativa/">
<meta name="robots" content="index, follow"><meta name="theme-color" content="#0B1220">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="Hoijtink Digital">
<meta property="og:title" content="Hoijtink Digital · Webs, IA y automatización para empresas">
<meta property="og:description" content="Webs a medida, chatbots y automatizaciones que convierten visitas en clientes.">
<meta property="og:url" content="https://markhoijtink14-web.github.io/propuestas-hoijtink/web-corporativa/">
<meta property="og:image" content="https://markhoijtink14-web.github.io/propuestas-hoijtink/web-corporativa/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/logo.svg" type="image/svg+xml">
<link rel="preload" href="../assets/fonts/fonts.css" as="style"><link rel="stylesheet" href="../assets/fonts/fonts.css"><link rel="stylesheet" href="styles.css">
<script src="config.js"></script>
</head><body>
<a class="skip" href="#main">Saltar al contenido</a>
<header class="top" id="top"><div class="wrap nav">
<a class="brand" href="#main" aria-label="Hoijtink Digital, inicio"><img src="assets/logo.svg" alt="" width="38" height="38" data-cfg-logo><span>Hoijtink Digital</span></a>
<button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
<nav class="menu" id="menu" aria-label="Principal"><a href="#nosotros">Nosotros</a><a href="#servicios">Servicios</a><a href="#sectores">Sectores</a><a href="#proyectos">Proyectos</a><a href="#ia">IA</a><a href="#proceso">Cómo trabajamos</a><a href="#contacto">Contacto</a></nav>
<a class="btn btn-p btn-s" href="#contacto">Solicitar presupuesto</a></div></header>
<main id="main">
<section class="hero"><div class="wrap hgrid"><div>
<span class="kick"><i></i>Desarrollo web · IA · Automatización</span>
<h1>Webs y asistentes que <span class="grad">convierten visitas en clientes.</span></h1>
<p class="lead">Diseñamos webs a medida, chatbots y automatizaciones para empresas que quieren responder antes, captar más solicitudes y dedicar menos tiempo a tareas repetitivas.</p>
<div class="cta"><a class="btn btn-p" href="#contacto">Solicitar presupuesto <span aria-hidden="true">→</span></a><a class="btn btn-g" href="#proyectos">Ver proyectos</a></div>
<div class="chips"><span>Diseño propio, sin plantillas</span><span>Demo funcional antes de decidir</span><span>Precios con IVA incluido</span></div>
</div>
<div class="mockwrap" aria-hidden="true"><div class="mock"><div class="bar"><b></b><b></b><b></b><em>tu-empresa.es</em></div>
<div class="chat" id="heroChat"></div></div>
<div class="float-stat fs2"><i>⚡</i>Responde 24/7</div><div class="float-stat fs1"><i>✓</i>Solicitud lista para llamar</div></div>
</div></section>

<section id="nosotros"><div class="wrap about">
<div class="rv"><span class="lab">Sobre nosotros</span><h2 class="h2">Tecnología útil para empresas que quieren crecer.</h2></div>
<div class="rv"><p>Hoijtink Digital es un estudio de desarrollo web, inteligencia artificial y automatización. Ayudamos a empresas a usar la tecnología para atender mejor a sus clientes y trabajar con menos fricción.</p>
<p>Nuestra visión: que cualquier pyme pueda tener una web y unas herramientas a la altura de las grandes empresas, sin complicaciones y a un precio razonable.</p>
<div class="vals">
<div class="val"><span class="n">01</span><div><h3>Primero lo ves, luego decides</h3><p>Preparamos una demo funcional con tus datos antes de cualquier compromiso.</p></div></div>
<div class="val"><span class="n">02</span><div><h3>IA con sentido</h3><p>Usamos IA donde ahorra tiempo o capta clientes. Si no aporta, te lo decimos.</p></div></div>
<div class="val"><span class="n">03</span><div><h3>Claridad</h3><p>Precios cerrados con IVA incluido y mantenimiento opcional.</p></div></div>
</div></div></div></section>

<section id="servicios" style="padding-top:40px"><div class="wrap">
<div class="sh rv"><div><span class="lab">Servicios</span><h2>Todo lo que tu negocio necesita en digital.</h2></div><p>Ocho servicios que se combinan entre sí. Empezamos por lo que más impacto tenga en tu caso.</p></div>
<div class="svc">{svc_html}</div></div></section>

<section id="sectores" class="dark"><div class="wrap">
<div class="sh rv"><div><span class="lab">Soluciones por sector</span><h2>Pensado para cómo trabaja tu sector.</h2></div><p>Cada sector tiene sus urgencias, sus preguntas repetidas y su forma de presupuestar.</p></div>
<div class="sec">{sec_html}</div></div></section>

<section id="proyectos"><div class="wrap">
<div class="sh rv"><div><span class="lab">Proyectos</span><h2>Demos funcionales, no maquetas.</h2></div><p>Propuestas de rediseño preparadas para empresas reales a partir de su información pública. Puedes abrirlas y probarlas.</p></div>
<div class="filters" role="group" aria-label="Filtrar proyectos"><button aria-pressed="true" data-f="all">Todos</button><button aria-pressed="false" data-f="clima">Climatización</button><button aria-pressed="false" data-f="oficios">Oficios y reformas</button><button aria-pressed="false" data-f="servicios">Servicios y comercio</button></div>
<div class="pj">{pj_html}</div>
<p class="note">«Proyecto conceptual»: propuesta preparada por Hoijtink Digital, no encargada por la empresa ni publicada como su web oficial.</p></div></section>

<section id="ia" class="dark"><div class="wrap ia">
<div class="rv"><span class="lab">Inteligencia artificial</span><h2 class="h2">Pruébalo tú mismo.</h2>
<p class="mutd" style="font-size:18px">Cuatro ejemplos de lo que un asistente puede hacer en tu web. Elige uno y responde como si fueras un cliente.</p>
<div class="tabs" role="tablist" aria-label="Ejemplos de asistentes">
<button role="tab" aria-selected="true" aria-controls="sim" data-demo="faq"><b>Chatbot de preguntas</b><span>Responde dudas frecuentes al momento</span></button>
<button role="tab" aria-selected="false" aria-controls="sim" data-demo="lead"><b>Cualificación de clientes</b><span>Detecta qué solicitudes son prioritarias</span></button>
<button role="tab" aria-selected="false" aria-controls="sim" data-demo="book"><b>Reservas</b><span>Propone hueco y confirma la cita</span></button>
<button role="tab" aria-selected="false" aria-controls="sim" data-demo="triage"><b>Atención inicial</b><span>Clasifica la urgencia y deriva</span></button>
</div></div>
<div class="sim rv" id="sim" role="tabpanel" aria-live="polite"><div class="hd"><span class="av">HD</span><div><b id="simTitle">Asistente</b><small>Ejemplo interactivo</small></div><button type="button" id="simReset">Reiniciar</button></div>
<div class="body" id="simBody"></div>
<form id="simForm" autocomplete="off"><label for="simIn" class="hp">Escribe tu mensaje</label><input id="simIn" placeholder="Escribe aquí…"><button class="btn btn-p btn-s" type="submit">Enviar</button></form>
<p class="disc">Simulación local con reglas: no se envía nada. En un proyecto real puede conectarse a IA generativa.</p></div>
</div></section>

<section id="proceso"><div class="wrap">
<div class="sh rv"><div><span class="lab">Cómo trabajamos</span><h2>Seis pasos, sin sorpresas.</h2></div><p>Sabrás en todo momento qué estamos haciendo y por qué.</p></div>
<div class="steps">{st_html}</div></div></section>

<section id="contacto" style="padding-top:40px"><div class="wrap ct">
<div class="ctbox rv"><span class="lab" style="color:#fff;opacity:.85">Contacto</span><h2>Cuéntanos tu proyecto.</h2>
<p>Te respondemos con una propuesta y, si encaja, con una demo funcional para tu empresa.</p>
<ul id="ctList"></ul>
<div class="price"><b>Webs desde 550 €</b>, IVA incluido (precio fundador para los primeros clientes). Mantenimiento opcional: 29 €/mes.</div></div>
<form class="f rv" id="leadForm" novalidate>
<div class="fld"><label for="f-nombre">Nombre *</label><input id="f-nombre" name="nombre" autocomplete="name" required></div>
<div class="fld"><label for="f-email">Correo electrónico *</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
<div class="fld"><label for="f-tel">Teléfono <small>(opcional)</small></label><input id="f-tel" name="telefono" type="tel" autocomplete="tel"></div>
<div class="fld"><label for="f-emp">Empresa <small>(opcional)</small></label><input id="f-emp" name="empresa" autocomplete="organization"></div>
<div class="fld full"><label for="f-svc">Tipo de servicio *</label><select id="f-svc" name="servicio" required><option value="">Elige una opción</option>{opts}</select></div>
<div class="fld full"><label for="f-desc">Descripción del proyecto *</label><textarea id="f-desc" name="descripcion" required placeholder="Qué necesitas, para qué tipo de negocio y, si lo tienes, tu web actual."></textarea></div>
<input class="hp" type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true">
<label class="chk"><input type="checkbox" id="f-ok" required> <span>He leído la <a href="privacidad.html">política de privacidad</a> y acepto que usen mis datos para responder a esta solicitud. *</span></label>
<div class="msg" id="fMsg" role="status" aria-live="polite"></div>
<button class="btn btn-p" type="submit">Solicitar presupuesto</button>
</form></div></section>
</main>
<footer><div class="wrap"><div class="fgrid"><a class="brand" href="#main"><img src="assets/logo.svg" alt="" width="34" height="34" data-cfg-logo><span>Hoijtink Digital</span></a>
<nav aria-label="Pie"><a href="#servicios">Servicios</a><a href="#proyectos">Proyectos</a><a href="#contacto">Contacto</a><a href="privacidad.html">Privacidad y aviso legal</a></nav></div>
<div class="legal" id="legal">© <span id="yr"></span> Hoijtink Digital.</div></div></footer>
<script src="app.js" defer></script>
</body></html>'''
open(os.path.join(D,"index.html"),"w",encoding="utf-8").write(page);print("ok")
