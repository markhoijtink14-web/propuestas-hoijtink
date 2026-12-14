# Brief de rediseño · Web oficial de Hoijtink Digital
Fecha: 14-12-2026 · Rama: rediseno · Copia previa: tag backup-v2 (sobre 9515bd3, que ya incluye el logotipo; 42221a2 es su antecesor)
Un solo agente con 6 roles. Herramientas reales: bash, web_search, web_fetch, Python/Pillow y Playwright (Chromium headless). Sin skills, MCP ni conectores.

## 1. Marketing
- **Posicionamiento:** «El estudio que te enseña tu web funcionando antes de que pagues nada». Lo que nos diferencia es verificable: las demos ya existen y están publicadas.
- **Público:** autónomos y pymes de oficios y servicios locales. Tienen poco tiempo, desconfían de las agencias y del «humo» de la IA, y deciden por el teléfono y por la confianza.
- **Mensajes que dan confianza:**
  - Precio visible con IVA.
  - Demo antes de decidir.
  - Mantenimiento opcional y sin permanencia. Sin permanencia: **No verificado**, confirmar con el usuario.
  - Una persona de contacto con teléfono real.
  - Ejemplos que se pueden probar.
- **Cómo conseguir solicitudes:**
  - Una sola acción principal: «Pide tu demo».
  - Alternativas visibles: llamar y formulario corto.
  - El asistente de la web recoge solicitudes las 24 horas.
- **No usar:** cifras de resultados, clientes ni reseñas. No tenemos ninguna verificada.

## 2. Market research (20 webs, consultadas el 14-12-2026)
Detección automática de patrones en la página principal (palabras clave y botones). Es una lectura de la web, no una medición de resultados. **No hay datos de conversión de ninguna:** «No verificado».

| # | Web | Enfoque | Patrones observados |
|---|---|---|---|
| 1 | https://pymewebapp.com/ | Webs para pymes | Botón de WhatsApp, «ver herramientas y demos», precios, preguntas frecuentes, proceso |
| 2 | https://mpconecta-web-creators.com/ | Web con IA para negocios locales | «Solicitar presupuesto», planes, portfolio, «ver cómo mejoraríamos tu web» |
| 3 | https://dnagence.com/ | Web y SEO para pymes | Titular de beneficio («webs que venden»), casos, preguntas frecuentes |
| 4 | https://lokally.pro/ | Marketing para pymes | «Pide tu propuesta», precios, casos, guías |
| 5 | https://citysem.es/diseno-web-para-pymes/ | Webs para pymes | Titular «más llamadas y presupuestos», WhatsApp, «quiero una web así» |
| 6 | https://www.nubime.com/diseno-web-en-tu-ciudad | Webs locales | «Quiero mi web», «habla con un asesor» |
| 7 | https://www.nanoredlabs.com/automatizacion-whatsapp-ia-pymes | Chatbot de WhatsApp | La acción principal es escribir por WhatsApp |
| 8 | https://www.ymatech.es/asistentes-ia-chatbots/ | Chatbots | Precio en el título, «pide una demo con tus datos» |
| 9 | https://www.altoestrato.com/precios/ | Chatbots y automatización | «Te lo dejamos funcionando», planes con precio, diagnóstico gratuito |
| 10 | https://www.automatizapyme.com/ | Automatización | Una sola acción: «agendar diagnóstico gratuito» |
| 11 | https://www.aimoova.com/ | IA para pymes | «IA donde de verdad suma», proceso, preguntas frecuentes |
| 12 | https://www.stepwise.es/ | Automatización | «Auditoría gratuita» |
| 13 | https://www.comercia.me/paginas-web/reformas/ | Webs para reformas | Prototipo gratis, trabajos |
| 14 | https://ptiastudio.es/ | Oficios | «Más llamadas para tu negocio», «quiero más llamadas», plaza piloto |
| 15 | https://akkinio.com/diseno-web-para-reformas-y-servicios-a-domicilio/ | Reformas | «Quiero ver mi web», «ver la demo», WhatsApp |
| 16 | https://lalanzaderadigital.com/diseno-web-granada/ | Webs locales | Calculadora de presupuesto, precios visibles |
| 17 | https://romerowebs.es/servicios/diseno-web/malaga | Webs para pymes | Rangos de precio publicados (estudio de precios) |
| 18 | https://novantin.com/precios/ | IA y webs | Tabla de precios por servicio (estudio de precios) |
| 19 | https://jcpaginasweb.com/servicios/diseno-web-sevilla | Webs | Planes cerrados sin IVA (estudio de precios) |
| 20 | https://skyaweb.com/zaragoza/desarrollo-web | Webs | Precio cerrado y mantenimiento mensual (estudio de precios) |

**Qué tienen en común:**
- Titular que habla de un resultado para el cliente, como «más llamadas» o «clientes, no un folleto».
- Precio visible: en 12 de las 20.
- WhatsApp como canal principal de contacto.
- Demo, prototipo o diagnóstico gratis como primer paso.
- Preguntas frecuentes y proceso en pocos pasos.
- Casos y portfolio.

**Qué adaptamos:**
- Titular orientado al resultado.
- Precio visible con IVA.
- Primer paso sin riesgo (demo).
- Preguntas frecuentes.
- Proceso en 4 pasos.
- Demos navegables en lugar de un portfolio.

**Qué no adaptamos:**
- Reseñas, logotipos de clientes y cifras de «casos de éxito»: no tenemos ninguno real.
- «Plazas limitadas» y urgencia artificial.
- Muchas acciones distintas en la portada.
- Botón de WhatsApp: no sabemos si el +34 644 76 52 17 tiene WhatsApp. El campo queda vacío en config.js y el botón aparece solo si se rellena.

## 3. Diseño UI/UX
- **Identidad a partir del logotipo:** «Mh.» en serif blanca, la «h» en verde menta y un punto naranja sobre verde petróleo.
- **Colores:**
  - Petróleo #0E3B3D (marca, fondos oscuros).
  - Tinta #10272A (texto).
  - Menta #7FDCCB (detalles).
  - Naranja #F2843A (acción principal).
  - Crema #FBF7F1 (fondo cálido).
  - Arena #F1EADF (bloques).
  - Por qué: cálido y elegante, aleja la imagen de «tecnológica fría» (que era el índigo anterior) y queda coherente con el logotipo.
- **Tipografía:** Fraunces (serif) en los titulares, por su parecido con el logotipo; Manrope en el texto, por su legibilidad. Las dos están alojadas en el repositorio y no hacen peticiones externas.
- **Navegación:** 5 enlaces (Servicios, Ejemplos, Sectores, Precios, Contacto) y el botón «Pide tu demo».
  - En móvil: menú desplegable y barra fija inferior con «Llamar» y «Pide tu demo».
- **Efectos:** solo una aparición suave al bajar y nada de brillos animados. Se desactivan si el sistema pide menos movimiento.
- **Corrección sobre la fase 1:** el asistente flotante tapa la barra fija en móvil. Decisión: en móvil, el lanzador del asistente se coloca encima de la barra.

## 4. Copywriting (antes → después)
| Antes | Después |
|---|---|
| «Webs y asistentes que convierten visitas en clientes.» | «Tu web, trabajando para tu negocio. También cuando tú no puedes coger el teléfono.» |
| «Diseñamos webs a medida, chatbots y automatizaciones para empresas que quieren responder antes…» | «Hacemos webs, asistentes y automatizaciones para autónomos y pymes. Antes de que decidas nada, te enseñamos tu web funcionando.» |
| «Tecnología útil para empresas que quieren crecer.» | «Somos un estudio pequeño y trabajamos contigo, sin intermediarios.» |
| «Chatbots inteligentes: asistentes para tu web que responden dudas frecuentes…» | «Un asistente que atiende por ti: responde lo de siempre y te deja la ficha del cliente lista para llamar.» |
| «Automatización de procesos: conectamos formularios, correo, hojas…» | «Menos papeleo repetido: los avisos, presupuestos y recordatorios salen solos.» |
| «Consultoría e implantación de IA» | «IA, solo donde te ahorre tiempo. Si no compensa, te lo decimos.» |
| «Demos funcionales, no maquetas.» | «Así quedaría la web de un negocio como el tuyo. Ábrela y pruébala.» |
| «Solicitar presupuesto» | «Pide tu demo sin compromiso» |

Coherencia: el tono es de tú y la jerga técnica (API, CRM, SEO técnico) desaparece de los titulares.

## 5. Conversión
- **Acción principal:** «Pide tu demo sin compromiso», repetida en la portada, al final de servicios, al final de ejemplos y en contacto.
- **Acción secundaria:** «Llámanos» con enlace tel: al +34 644 76 52 17.
- **Formulario:** de 7 campos a 4 obligatorios (nombre, teléfono o correo, qué necesitas con botones de selección y casilla de privacidad) más un mensaje opcional.
- **Demos:** 6 destacadas con vista previa, sector y «qué puedes probar», más un enlace a las otras 3.
- **Barreras que se quitan:**
  - Precio visible.
  - «Sin compromiso».
  - Respuesta por la vía que el cliente elija.
  - Asistente 24 h que envía la solicitud de verdad (Web3Forms) e indica si ha llegado o ha fallado.
- **Pendiente de confirmar:** que la demo sea gratuita. Así se hace en la práctica, pero en la web solo se dice «sin compromiso».


## 6. Desarrollo (implementado en la rama rediseno)
- Archivos: index.html (generado por _build.py), styles.css, app.js, bot.js, config.js, privacidad.html, img/ (WebP de unos 22 KB), assets/logo.png.
- Componentes recuperados de las demos:
  - El motor del asistente (../assets/chatbot.js), configurado para Hoijtink Digital. Su flujo «Quiero una demo» envía de verdad con Web3Forms e indica si ha llegado o ha fallado, igual que inject_envio.py.
  - Las capturas de las demos en el lugar del portfolio.
  - El patrón de precio tachado de las propuestas.
- Se quita respecto a la v1: el simulador de 4 asistentes (lo enseñan las demos y el asistente real), 8 servicios en lugar de 4 y los efectos de brillo.
- La web no depende de nada externo: las fuentes son locales y no hay analítica ni cookies.

## 7. Revisión final: mejoras pendientes
1. WhatsApp: confirmar si el +34 644 76 52 17 lo tiene; con rellenar config.whatsapp aparece el botón.
2. Razón social y dirección para el aviso legal (LSSI).
3. Confirmar los textos «sin compromiso» y «sin permanencia» del mantenimiento.
4. Los iconos emoji de contacto y sectores dependen del sistema. En Chromium headless se ven como cuadros; en móviles y ordenadores reales se ven bien (No verificado en dispositivos reales).
5. Prueba real de entrega del formulario y del asistente en el buzón: en las pruebas, el envío estaba interceptado.
6. En móvil, el botón del asistente roza la lista de ventajas de la portada al cargar; queda pendiente ajustarlo según preferencia.
7. Cuando haya clientes reales: casos y reseñas verificables.
