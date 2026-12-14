(function(){
"use strict";
const C=window.HD_CONFIG||{};const $=(s,r=document)=>r.querySelector(s);const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const telH=C.telefono?C.telefono.replace(/[^\d+]/g,""):"";

/* Datos desde config.js (los vacíos no se muestran) */
if(C.logo)$$("[data-cfg-logo]").forEach(i=>i.src=C.logo);
$$("[data-cfg-tel]").forEach(a=>{if(!telH){a.remove();return}a.href="tel:"+telH;if(!/Llamar/.test(a.textContent))a.textContent=C.telefono});
const w=[];
if(telH)w.push(["📞","Llámanos",C.telefono,"tel:"+telH]);
if(C.whatsapp)w.push(["💬","WhatsApp","Escríbenos cuando quieras","https://wa.me/"+C.whatsapp.replace(/\D/g,"")]);
if(C.email)w.push(["✉️","Correo",C.email,"mailto:"+C.email]);
if(C.ciudad)w.push(["📍","Dónde estamos",C.ciudad,null]);
$("#ways").innerHTML=w.map(([i,b,s,h])=>(h?'<a class="way" href="'+esc(h)+'"'+(h.startsWith("http")?' target="_blank" rel="noopener"':"")+">":'<div class="way">')+'<i aria-hidden="true">'+i+"</i><div><b>"+esc(b)+"</b><span>"+esc(s)+"</span></div>"+(h?"</a>":"</div>")).join("");
$("#yr").textContent=new Date().getFullYear();
const lg=[C.razonSocial,C.nif&&("NIF "+C.nif),C.direccion].filter(Boolean);if(lg.length)$("#legal").insertAdjacentHTML("beforeend"," "+lg.map(esc).join(" · "));

/* Cabecera y menú móvil */
const hd=$("header.top");addEventListener("scroll",()=>hd.classList.toggle("sc",scrollY>8),{passive:true});
const bg=$(".burger"),mn=$("#menu");const close=()=>{mn.classList.remove("open");bg.setAttribute("aria-expanded","false");bg.setAttribute("aria-label","Abrir menú")};
bg.addEventListener("click",()=>{const o=mn.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Cerrar menú":"Abrir menú")});
mn.addEventListener("click",e=>{if(e.target.tagName==="A")close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mn.classList.contains("open")){close();bg.focus()}});

/* Aparición suave */
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});$$(".rv").forEach(el=>io.observe(el))}else $$(".rv").forEach(el=>el.classList.add("in"));

/* Botones que marcan la necesidad en el formulario */
$$("[data-need]").forEach(a=>a.addEventListener("click",()=>{const r=$('input[name=necesidad][value="'+a.dataset.need+'"]');if(r)r.checked=true;setTimeout(()=>$("#f-nombre").focus({preventScroll:true}),500)}));

/* Envío real por Web3Forms, con resultado verdadero */
window.HD_SEND=async function(subject,fields){
 if(!C.web3formsKey)return {ok:false,msg:"Formulario pendiente de integración: todavía no envía."};
 try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.assign({access_key:C.web3formsKey,subject:subject,from_name:"Web Hoijtink Digital",pagina:location.href},fields))});const j=await r.json();return {ok:!!j.success,msg:j.message||""}}
 catch(_){return {ok:false,msg:"sin conexión con el servicio de envío"}}};
const lf=$("#leadForm"),msg=$("#fMsg");
lf.addEventListener("submit",async e=>{e.preventDefault();msg.className="msg";
 const fail=(t,el)=>{msg.className="msg err";msg.textContent=t;el&&el.focus()};
 if(!lf.nombre.value.trim())return fail("Escribe tu nombre.",lf.nombre);
 const c=lf.contacto.value.trim();if(!(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c)||c.replace(/\D/g,"").length>=9))return fail("Escribe un teléfono de 9 cifras o un correo válido.",lf.contacto);
 const n=lf.querySelector("input[name=necesidad]:checked");if(!n)return fail("Elige qué necesitas.",lf.querySelector("input[name=necesidad]"));
 if(!$("#f-ok").checked)return fail("Debes aceptar la política de privacidad.",$("#f-ok"));
 if(lf.botcheck.checked)return;
 const b=lf.querySelector("button[type=submit]");b.disabled=true;msg.className="msg wait";msg.textContent="Enviando…";
 const f={nombre:lf.nombre.value.trim(),contacto:c,necesidad:n.value,mensaje:lf.mensaje.value.trim()};if(c.includes("@"))f.replyto=c;
 const r=await HD_SEND("[Web Hoijtink Digital] "+f.necesidad+" · "+f.nombre,f);
 if(r.ok){msg.className="msg ok";msg.textContent="✅ Recibido. Te contestamos lo antes posible.";lf.reset()}else{msg.className="msg err";msg.textContent="❌ No se ha podido enviar"+(r.msg?" ("+r.msg+")":"")+"."+(telH?" Llámanos al "+C.telefono+".":"")}
 b.disabled=false});
})();
