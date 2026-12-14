
import sys,re
MARK="<!-- HD-ENVIO -->"
KEY="07d1ff96-ac24-4e6e-9777-0bbd591dc2e3"
for d in sys.argv[1:]:
  p=f"/workspace/propuestas-hoijtink/{d}/index.html"; t=open(p,encoding="utf-8").read()
  t=re.sub(r"<!-- HD-ENVIO -->.*?<!-- /HD-ENVIO -->\n?","",t,flags=re.S)
  emp=re.search(r"Propuesta de rediseño · (.*?) \(demo\)</title>",t).group(1)
  E=emp.replace("'","\\'")
  snip=MARK+"""<script>
(function(){const EP='https://api.web3forms.com/submit';const KEY='"""+KEY+"""';const EMP='"""+E+"""';const C=window.BOT_CONFIG;if(!C||!C.flows)return;
C.demoNote='⚠️ <b>Demostración</b> preparada por Hoijtink Digital. No es un canal oficial de '+EMP+'. Si completas una solicitud, tus datos se envían a Hoijtink Digital solo para mostrar cómo funcionaría; no llegan a '+EMP+'.';
const SENDING='⏳ Enviando la solicitud de demostración a Hoijtink Digital…';
function setNote(txt,tries){const ns=[...document.querySelectorAll('.hd-card .note')].filter(n=>n.textContent===SENDING);if(ns.length){ns[ns.length-1].textContent=txt;return}if((tries||0)<40)setTimeout(()=>setNote(txt,(tries||0)+1),250)}
for(const k in C.flows){const o=C.flows[k].done;C.flows[k].done=function(d){const r=o(d);const c=r.card||{};
const body={access_key:KEY,subject:'[Demo '+EMP+'] '+(c.title||k),from_name:'Demo Hoijtink Digital · '+EMP,empresa_demo:EMP,tipo_solicitud:k,pagina:location.href};(c.rows||[]).forEach(function(x){body[x[0]]=x[1]});
fetch(EP,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body)}).then(function(res){return res.json()}).then(function(j){
 setNote(j&&j.success?'✅ Solicitud de demostración enviada a Hoijtink Digital (no a '+EMP+'). En la web real llegaría directamente a la empresa.':'❌ No se ha podido enviar la solicitud de demostración'+(j&&j.message?' ('+j.message+')':'')+'.')}).catch(function(){setNote('❌ No se ha podido enviar la solicitud de demostración (sin conexión con el servicio de envío).')});
if(r.card)r.card.note=SENDING;return r}}})();
</script><!-- /HD-ENVIO -->
"""
  tag='<script src="../assets/chatbot.js"></script>'
  t=t.replace(tag,snip+tag,1); open(p,"w",encoding="utf-8").write(t); print("ok",d)