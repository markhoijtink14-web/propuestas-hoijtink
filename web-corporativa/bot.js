/* Asistente de la web: reutiliza el motor de las demos (../assets/chatbot.js). Las solicitudes se envían de verdad con Web3Forms. */
(function(){
const C=window.HD_CONFIG||{};const tel=C.telefono||"";
const val=t=>(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t)||t.replace(/\D/g,"").length>=9)?null:"Necesito un teléfono de 9 cifras o un correo.";
const SENDING="⏳ Enviando tu solicitud…";
function setNote(txt,n){const ns=[...document.querySelectorAll(".hd-card .note")].filter(x=>x.textContent===SENDING);if(ns.length){ns[ns.length-1].textContent=txt;return}if((n||0)<40)setTimeout(()=>setNote(txt,(n||0)+1),250)}
function send(title,rows){const f={};rows.forEach(r=>f[r[0]]=r[1]);(window.HD_SEND?window.HD_SEND("[Asistente web] "+title,f):Promise.resolve({ok:false})).then(r=>setNote(r.ok?"✅ Solicitud enviada. Te contestamos lo antes posible.":"❌ No se ha podido enviar"+(r.msg?" ("+r.msg+")":"")+"."+(tel?" Llámanos al "+tel+".":"")))}
window.BOT_CONFIG={brand:"Hoijtink Digital",botName:"Asistente de Hoijtink Digital",avatar:"Mh",subtitle:"Te respondo al momento",accent:"#0E3B3D",accentText:"#fff",headBg:"#0E3B3D",headText:"#fff",quickText:"#0E3B3D",font:"Manrope,system-ui,sans-serif",launchLabel:"¿Hablamos?",
demoNote:"Este asistente es un ejemplo de lo que podemos montar en tu web. Si dejas tus datos, nos llegan por correo para contestarte.",
greeting:["¡Hola! 👋 Soy el asistente de Hoijtink Digital.","Puedo prepararte una demo, contarte precios o enseñarte ejemplos. ¿Qué te interesa?"],
quick:["Quiero una demo","Precios","Ver ejemplos","Hablar con una persona"],
quickMap:{"Quiero una demo":"demo","Precios":"precios","Ver ejemplos":"ejemplos","Hablar con una persona":"persona"},
intents:[{id:"demo",k:["demo","presupuesto","web","quiero","empezar","contratar"],flow:"demo"},
{id:"precios",k:["precio","cuesta","coste","cuanto","tarifa","iva"],a:["Tenemos 3 planes (+ IVA): Solo web por 350 € (mantenimiento opcional 29 €/mes), Web + Chatbot IA por 550 € (49 €/mes) y Full Equip por 690 € (49 €/mes).","Todos incluyen el 1er mes gratis. Full Equip añade Google Business Profile, sistema de reseñas, WhatsApp y SEO local básico."],quick:["Quiero una demo","Ver ejemplos"]},
{id:"ejemplos",k:["ejemplo","demos","proyecto","ver"],a:'Tienes demos de climatización, electricidad, fontanería, aluminio y reformas en la sección <a href="#ejemplos">Ejemplos</a>. Puedes abrirlas y probarlas.',quick:["Quiero una demo"]},
{id:"persona",k:["persona","llamar","telefono","hablar","humano"],a:tel?"Llámanos al "+tel+" o déjame tus datos y te llamamos.":"Déjame tus datos y te contactamos.",quick:["Quiero una demo"]},
{id:"ia",k:["ia","inteligencia","chatgpt","chatbot","asistente"],a:"Montamos asistentes como este en tu web. Si quieres IA generativa, te explicamos antes el coste de uso.",quick:["Quiero una demo","Precios"]},
{id:"gracias",k:["gracias","vale","perfecto"],a:"¡A ti! 😊"}],
flows:{demo:{intro:"Genial, son 4 preguntas.",steps:[{field:"neg",q:"¿A qué se dedica tu negocio?",options:["Climatización","Electricidad","Fontanería","Reformas","Otro"]},{field:"nec",q:"¿Qué te gustaría tener?",options:["Web nueva","Mejorar mi web","Asistente o chatbot","No lo sé"]},{field:"nombre",q:"¿Cómo te llamas?"},{field:"contacto",q:"¿Un teléfono o correo para enviarte la demo?",validate:val}],
done:d=>{const rows=[["Nombre",d.nombre],["Contacto",d.contacto],["Negocio",d.neg],["Necesita",d.nec]];setTimeout(()=>send("Demo para "+d.neg,rows),50);return{msgs:["¡Gracias, "+d.nombre.split(" ")[0]+"! Te escribimos para preparar tu demo."],card:{title:"Solicitud de demo",rows:rows,note:SENDING}}}}},
fallback:["No te he entendido del todo.","Puedo prepararte una demo, contarte precios o enseñarte ejemplos."],fallbackQuick:["Quiero una demo","Precios"]};
})();
