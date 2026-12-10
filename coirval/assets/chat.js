(function(){
const D=window.CHAT;const N=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const box=document.createElement('div');box.id='cb';box.setAttribute('role','dialog');box.setAttribute('aria-label','Asistente');
box.innerHTML='<div class="h"><button aria-label="Cerrar">×</button><b>Asistente de '+D.name+'</b><small>Respuestas con información pública de la empresa · demo</small></div><div class="m"></div><form class="i"><input aria-label="Escribe tu pregunta" placeholder="Escribe tu pregunta…"><button>Enviar</button></form>';
const btn=document.createElement('button');btn.id='cb-btn';btn.textContent='💬 ¿Hablamos?';
document.body.append(box,btn);const m=box.querySelector('.m');
const add=(h,who)=>{const d=document.createElement('div');d.className='msg '+(who||'bot');d.innerHTML=h;m.append(d);m.scrollTop=m.scrollHeight;return d};
const qr=list=>{const d=document.createElement('div');d.className='qr';list.forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>ask(t);d.append(b)});m.append(d);m.scrollTop=m.scrollHeight};
const contact=()=>'📍 '+D.address+'<br>📞 '+D.phones.map(p=>'<a href="tel:'+p.replace(/[^\d+]/g,'').slice(0,13)+'">'+p+'</a>').join(' · ')+'<br>✉️ '+D.emails.map(e=>{const a=e.split(' ')[0];return '<a href="mailto:'+a+'">'+e+'</a>'}).join('<br>')+(D.hours?'<br>🕘 '+D.hours:'');
const form=()=>{const d=add('<b>Solicitud de presupuesto</b><form class="cbf"><input required placeholder="Nombre"><input placeholder="Empresa"><input required type="email" placeholder="Email"><input placeholder="Teléfono"><textarea rows="3" required placeholder="¿Qué necesitas?"></textarea><button>Enviar solicitud</button><small>Demo: este formulario no envía ni guarda datos.</small></form>');
 d.querySelector('form').onsubmit=e=>{e.preventDefault();d.innerHTML='✅ <b>Solicitud recibida (demostración).</b><br>En la web real, esta solicitud llegaría al equipo de '+D.name+'. En esta propuesta no se ha enviado ni guardado ningún dato.';qr(['Contacto','Productos'])}};
const G=[
 [['hola','buenas','buenos'],()=>'¡Hola! Soy el asistente de '+D.name+'. Puedo contarte qué hacemos, darte los datos de contacto o ayudarte a pedir presupuesto.'],
 [['presupuest','cotiza','precio','tarifa','oferta','pedir'],()=>{add('Con mucho gusto. Déjame tus datos y el equipo te responderá:');form();return null}],
 [['telefono','llamar','movil'],()=>'📞 '+D.phones.join(' · ')],
 [['email','correo','mail','escribir'],()=>'✉️ '+D.emails.join('<br>')],
 [['donde','direcc','ubicac','llegar','mapa'],()=>'📍 '+D.address],
 [['horario','hora','abierto','abris'],()=>D.hours?'🕘 '+D.hours:'No tengo el horario publicado. Llama al '+D.phones[0]+' para confirmarlo.'],
 [['contact','hablar','persona','comercial'],()=>contact()],
 [['envio','envia','entrega','francia','portugal','extranjero','internacional','export','plazo'],()=>'No tengo publicada información sobre zonas o plazos de envío de '+D.name+'. Pregunte directamente:<br>'+contact()],
 [['producto','servicio','ofrec','hacei','haceis','catalogo','que vend','gama'],()=>'Esto es lo principal:<br>• '+D.services.join('<br>• ')],
 [['empresa','quien','sobre','historia'],()=>D.about],
 [['gracias','perfecto','genial'],()=>'¡A ti! Si necesitas algo más, aquí estoy.'],
];
function answer(q){const n=N(q);
 for(const [k,a] of D.faq){if(k.some(w=>n.includes(N(w))))return a}
 for(const [k,f] of G){if(k.some(w=>n.includes(w)))return f()}
 return 'No tengo ese dato en la información pública de '+D.name+'. Te recomiendo consultarlo directamente:<br>'+contact();}
function ask(q){add(q.replace(/</g,'&lt;'),'me');const a=answer(q);if(a!==null){add(a);qr(['Productos','Pedir presupuesto','Contacto'])}}
box.querySelector('form.i').onsubmit=e=>{e.preventDefault();const i=e.target.querySelector('input');if(i.value.trim()){ask(i.value.trim());i.value=''}};
const open=()=>{box.classList.add('open');if(!m.childElementCount){add('Hola 👋 Soy el asistente virtual de <b>'+D.name+'</b>. ¿En qué te ayudo?');qr(D.quick.concat(['Pedir presupuesto','Contacto']))}};
btn.onclick=()=>box.classList.contains('open')?box.classList.remove('open'):open();
box.querySelector('.h button').onclick=()=>box.classList.remove('open');
document.querySelectorAll('[data-chat]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open();ask('Pedir presupuesto')}));
document.querySelectorAll('form.q').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.style.display='none';f.nextElementSibling.style.display='block'}));
if(location.hash==='#chat'){open();ask(D.faq[0][0][0]);}
const bg=document.querySelector('.burger');if(bg)bg.onclick=()=>document.querySelector('nav.menu').classList.toggle('show');
})();
