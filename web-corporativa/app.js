(function(){
"use strict";
const C=window.HD_CONFIG||{};const $=(s,r=document)=>r.querySelector(s);const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Configuración: logo y datos de contacto (los vacíos no se muestran) */
if(C.logo)$$("[data-cfg-logo]").forEach(i=>i.src=C.logo);
const li=[];
if(C.email)li.push('✉️ <a href="mailto:'+esc(C.email)+'">'+esc(C.email)+'</a>');
if(C.telefono)li.push('📞 <a href="tel:'+esc(C.telefono.replace(/\s/g,""))+'">'+esc(C.telefono)+'</a>');
if(C.whatsapp)li.push('💬 <a href="https://wa.me/'+esc(C.whatsapp)+'" target="_blank" rel="noopener">WhatsApp</a>');
if(C.ciudad)li.push('📍 '+esc(C.ciudad));
if(C.linkedin)li.push('in <a href="'+esc(C.linkedin)+'" target="_blank" rel="noopener">LinkedIn</a>');
$("#ctList").innerHTML=li.map(x=>"<li>"+x+"</li>").join("");
$("#yr").textContent=new Date().getFullYear();
const lg=[C.razonSocial,C.nif&&("NIF "+C.nif),C.direccion].filter(Boolean);
if(lg.length)$("#legal").insertAdjacentHTML("beforeend"," "+lg.map(esc).join(" · "));

/* Cabecera y menú móvil */
const hd=$("header.top");addEventListener("scroll",()=>hd.classList.toggle("sc",scrollY>8),{passive:true});
const bg=$(".burger"),mn=$("#menu");
bg.addEventListener("click",()=>{const o=mn.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Cerrar menú":"Abrir menú")});
mn.addEventListener("click",e=>{if(e.target.tagName==="A"){mn.classList.remove("open");bg.setAttribute("aria-expanded","false")}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mn.classList.contains("open")){mn.classList.remove("open");bg.setAttribute("aria-expanded","false");bg.focus()}});

/* Aparición al hacer scroll */
if("IntersectionObserver" in window&&!RM){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});$$(".rv").forEach(el=>io.observe(el))}else $$(".rv").forEach(el=>el.classList.add("in"));

/* Conversación animada de la portada */
const hc=$("#heroChat");const script=[["b","Hola 👋 ¿En qué podemos ayudarte?"],["u","Mi aire acondicionado no enfría"],["b","Vaya. ¿Es split, conductos o frío industrial?"],["u","Split, en el salón"],["b","Anotado. ¿Nombre y teléfono para que te llame un técnico?"],["card","<b>Aviso de avería</b>Split · No enfría · Llamar hoy"]];
let hi=0;function heroStep(){if(hi>=script.length){setTimeout(()=>{hc.innerHTML="";hi=0;heroStep()},4200);return}const[t,x]=script[hi++];const d=document.createElement("div");d.className="bub "+(t==="card"?"card":t);d.innerHTML=x;hc.appendChild(d);setTimeout(heroStep,RM?0:1300)}
if(RM)script.forEach(([t,x])=>{const d=document.createElement("div");d.className="bub "+(t==="card"?"card":t);d.innerHTML=x;hc.appendChild(d)});else heroStep();

/* Filtros de proyectos */
$$(".filters button").forEach(b=>b.addEventListener("click",()=>{$$(".filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));const f=b.dataset.f;$$(".p").forEach(p=>p.hidden=!(f==="all"||p.dataset.cat===f))}));

/* Botones que preseleccionan el servicio en el formulario */
$$("[data-service]").forEach(a=>a.addEventListener("click",()=>{const s=$("#f-svc");const v=a.dataset.service;if([...s.options].some(o=>o.value===v||o.text===v))s.value=v;setTimeout(()=>$("#f-nombre").focus({preventScroll:true}),600)}));

/* Simulador de asistentes (reglas locales, no envía nada) */
const body=$("#simBody"),form=$("#simForm"),inp=$("#simIn");let flow=null,step=0,data={},waitInput=null;
const say=(t,who="b")=>{const d=document.createElement("div");d.className="bub "+who;d.innerHTML=t;body.appendChild(d);body.scrollTop=body.scrollHeight};
const opts=(arr,cb)=>{const w=document.createElement("div");w.className="opts";arr.forEach(o=>{const b=document.createElement("button");b.type="button";b.textContent=o;b.onclick=()=>{w.remove();say(esc(o),"u");cb(o)};w.appendChild(b)});body.appendChild(w);body.scrollTop=body.scrollHeight};
const ask=(q,cb,val)=>{say(q);waitInput={cb,val};inp.focus({preventScroll:true})};
const card=(t,rows,note)=>say("<b>"+t+"</b>"+rows.map(r=>esc(r[0])+": <strong>"+esc(r[1])+"</strong>").join("<br>")+(note?'<br><small style="color:#5b6578">'+note+"</small>":""),"card");
const FAQ=[[/precio|cuesta|coste|cuanto|cuánto|tarifa/i,"Las webs empiezan en 550 € con IVA incluido (precio fundador). Te damos un precio cerrado tras ver tu caso."],[/tarda|plazo|cuando|cuándo|tiempo/i,"Depende del alcance. Antes de empezar te damos un plazo por escrito."],[/mantenim/i,"El mantenimiento es opcional: 29 €/mes con IVA (hosting, renovación del dominio y cambios pequeños)."],[/ia|inteligencia|chatgpt|gpt/i,"Podemos añadir IA generativa entrenada con la información de tu empresa. Te explicamos el coste de uso antes."],[/demo|ejemplo|ver/i,"Puedes ver demos funcionales en la sección Proyectos."],[/hola|buenas/i,"¡Hola! Pregúntame por precios, plazos, mantenimiento o IA."]];
const D={
faq:{t:"Chatbot de preguntas",run(){say("Hola, soy el asistente de Hoijtink Digital. Pregúntame lo que quieras o elige una opción.");const loop=()=>opts(["¿Cuánto cuesta una web?","¿Hacéis mantenimiento?","¿Usáis IA?"],q=>{answer(q);loop()});loop();waitInput={cb:q=>{answer(q)},free:true}}},
lead:{t:"Cualificación de clientes",run(){say("Te hago 3 preguntas para preparar tu propuesta.");opts(["Necesito web nueva","Mejorar mi web","Chatbot o IA"],a=>{data.svc=a;say("¿Cuándo quieres empezar?");opts(["Este mes","En 1–3 meses","Solo estoy mirando"],b=>{data.when=b;say("¿Tienes un presupuesto aproximado?");opts(["Menos de 600 €","600–1.500 €","Más de 1.500 €","No lo sé"],c=>{data.bud=c;let s=0;s+=b==="Este mes"?2:b==="En 1–3 meses"?1:0;s+=c==="Más de 1.500 €"?2:c==="600–1.500 €"?1:0;const p=s>=3?"Alta · llamar hoy":s>=2?"Media · llamar esta semana":"Baja · enviar información";card("Ficha del contacto",[["Necesidad",data.svc],["Inicio",data.when],["Presupuesto",data.bud],["Prioridad",p]],"Así llegaría la solicitud a tu equipo, ya clasificada.");say("¡Gracias! En un proyecto real, esta ficha llega al momento a tu correo o CRM.")})})})}},
book:{t:"Reservas",run(){say("¡Hola! Te ayudo a reservar. ¿Qué servicio quieres?");opts(["Revisión","Primera consulta","Presupuesto en casa"],a=>{data.s=a;say("¿Qué día te viene mejor?");const days=["Lunes","Martes","Miércoles","Jueves","Viernes"];opts(days,d=>{data.d=d;say("Huecos libres el "+d.toLowerCase()+":");opts(["9:30","11:00","16:30","18:00"],h=>{data.h=h;ask("¿A nombre de quién?",n=>{data.n=n;card("Reserva confirmada",[["Servicio",data.s],["Día",data.d+" · "+data.h],["Nombre",data.n]],"Ejemplo: en producción se conecta a tu agenda real y envía recordatorio.")})})})})}},
triage:{t:"Atención inicial",run(){say("Cuéntame qué ocurre y te digo cómo te atendemos.");opts(["Algo no funciona","Quiero un presupuesto","Tengo una duda"],a=>{if(a==="Algo no funciona"){say("¿Puede causar daños o es un riesgo para la seguridad?");opts(["Sí, es urgente","No, puede esperar"],u=>{const urg=u.startsWith("Sí");ask("Déjame un teléfono y te llamamos"+(urg?" en cuanto sea posible.":" para programar la visita."),t=>{card(urg?"🔴 Urgencia":"Aviso normal",[["Tipo","Avería"],["Prioridad",urg?"Urgente":"Programable"],["Teléfono",t]],urg?"Se avisaría al técnico de guardia por WhatsApp.":"Entraría en la agenda de visitas.")},v=>v.replace(/\D/g,"").length<9?"Necesito al menos 9 dígitos.":null)})}else if(a==="Quiero un presupuesto"){say("Perfecto. Te paso a la sección de presupuesto con un comercial.");card("Derivación",[["Destino","Ventas"],["Canal","Formulario de presupuesto"]],"Se asigna a la persona correcta sin pasar por recepción.")}else{ask("Escribe tu duda:",q=>{answer(q)})}})}}};
function answer(q){const m=FAQ.find(f=>f[0].test(q));say(m?m[1]:"Buena pregunta. Esa la responde mejor una persona: déjanos tu consulta en el formulario de contacto.")}
function start(k){flow=D[k];body.innerHTML="";data={};waitInput=null;$("#simTitle").textContent=flow.t;flow.run()}
form.addEventListener("submit",e=>{e.preventDefault();const v=inp.value.trim();if(!v)return;inp.value="";say(esc(v),"u");if(waitInput){const w=waitInput;const err=w.val&&w.val(v);if(err){say(err);return}if(!w.free)waitInput=null;w.cb(v)}else answer(v)});
$$(".tabs button").forEach(b=>b.addEventListener("click",()=>{$$(".tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));start(b.dataset.demo)}));
$("#simReset").addEventListener("click",()=>start($(".tabs [aria-selected=true]").dataset.demo));
start("faq");

/* Formulario de presupuesto: envío real con Web3Forms */
const lf=$("#leadForm"),msg=$("#fMsg");
lf.addEventListener("submit",async e=>{e.preventDefault();msg.className="msg";
 const bad=$$("[required]",lf).find(el=>el.type==="checkbox"?!el.checked:!el.value.trim()||(el.type==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value)));
 if(bad){msg.className="msg err";msg.textContent=bad.type==="checkbox"?"Debes aceptar la política de privacidad.":"Revisa el campo «"+(lf.querySelector('label[for="'+bad.id+'"]')||{}).textContent.replace(" *","")+"».";bad.focus();return}
 if(!C.web3formsKey){msg.className="msg err";msg.textContent="Formulario pendiente de integración: todavía no envía. Escríbenos por correo.";return}
 if(lf.botcheck.checked)return;
 const fd=Object.fromEntries(new FormData(lf));delete fd.botcheck;
 const payload=Object.assign({access_key:C.web3formsKey,subject:"[Web Hoijtink Digital] "+fd.servicio+" · "+fd.nombre,from_name:"Web Hoijtink Digital",replyto:fd.email,pagina:location.href},fd);
 const btn=lf.querySelector("button[type=submit]");btn.disabled=true;msg.className="msg wait";msg.textContent="Enviando…";
 try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(payload)});const j=await r.json();
  if(j.success){msg.className="msg ok";msg.textContent="✅ Solicitud enviada. Te responderemos lo antes posible.";lf.reset()}else{msg.className="msg err";msg.textContent="❌ No se ha podido enviar"+(j.message?" ("+j.message+")":"")+". Inténtalo de nuevo o escríbenos por correo."}}
 catch(_){msg.className="msg err";msg.textContent="❌ No se ha podido enviar (sin conexión con el servicio). Inténtalo de nuevo o escríbenos por correo."}
 btn.disabled=false});
})();
