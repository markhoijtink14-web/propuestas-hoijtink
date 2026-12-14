
import sys,re
MARK="<!-- HD-ENVIO -->"
EMAIL="hoijtinkjr@gmail.com"
for d in sys.argv[1:]:
  p=f"/workspace/propuestas-hoijtink/{d}/index.html"; t=open(p,encoding="utf-8").read()
  t=re.sub(r"\n?<!-- HD-ENVIO -->.*?<!-- /HD-ENVIO -->\n?","",t,flags=re.S)
  emp=re.search(r"Propuesta de rediseño · (.*?) \(demo\)</title>",t).group(1)
  snip=MARK+"""<script>
(function(){const EP='https://formsubmit.co/ajax/"""+EMAIL+"""';const EMP='"""+emp.replace("'","\\'")+"""';const C=window.BOT_CONFIG;if(!C||!C.flows)return;
C.demoNote='⚠️ <b>Demostración</b> preparada por Hoijtink Digital. No es un canal oficial de '+EMP+'. Si completas una solicitud, tus datos se envían a Hoijtink Digital solo para mostrar cómo funcionaría; no llegan a '+EMP+'.';
for(const k in C.flows){const o=C.flows[k].done;C.flows[k].done=function(d){const r=o(d);const c=r.card||{};const body={_subject:'[Demo '+EMP+'] '+(c.title||k),_template:'table',_captcha:'false',empresa_demo:EMP,tipo_solicitud:k,pagina:location.href};(c.rows||[]).forEach(function(x){body[x[0]]=x[1]});
fetch(EP,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body)}).then(function(res){return res.json()}).then(function(j){console.log('HD envío',j)}).catch(function(e){console.warn('HD envío falló',e)});
if(r.card)r.card.note='Solicitud de demostración enviada a Hoijtink Digital (no a '+EMP+'). En la web real llegaría directamente a la empresa.';return r}}})();
</script><!-- /HD-ENVIO -->
"""
  tag='<script src="../assets/chatbot.js"></script>'
  assert tag in t,p
  t=t.replace(tag,snip+tag,1); open(p,"w",encoding="utf-8").write(t); print("ok",d,emp)