// Caja, pestañas Promos y Clientes. En Promos, cada cosa se arma con su vista previa y recién aparece en la página al tocar Publicar.
function CLICAJA({sb,esc,waNum,armar,note,guardarAj,verPromo,byId}){
 const $=i=>document.getElementById(i),T=[["dia","Promo del día","promo"],["primera","Primer pedido","regalo"],["tarjeta","Tarjeta de kilos","carta"],["repetir","Repetir pedido","repetir"],["vuelve","Para que vuelvan","chat"]];
 const QUE={primera:"Un descuento para quien compra por primera vez en la página. Lo usa con un toque, sin escribir códigos.",tarjeta:"Cada kilo entregado y cobrado llena un pote. Al completarla, el cliente elige su regalo en el pedido siguiente. Cuenta desde el día en que la publicás.",repetir:"Quien ya compró desde su celular ve su último pedido y lo repite con un toque.",vuelve:"Suma en el pedido una casilla para aceptar promos. A quienes la marcan les podés escribir desde Clientes, con este descuento."};
 let promoHoy=null,sec=null,dr=null,res=null,falta=false,vista="sin",dias=CLI.DIAS_SIN,abre=null,busca="";
 const listo=t=>{note(t);setTimeout(()=>note(""),3000)};
 async function traer(){const{data,error}=await sb.rpc("clientes_resumen");falta=!!error;if(!error)res=data;else if(!/clientes_resumen/.test(error.message||""))note("No se pudieron leer los clientes ("+error.message+").")}
 // ---- tablero de promos ----
 const corto=(k,c)=>({primera:()=>`${c.valor}% menos`,tarjeta:()=>`${c.premio} cada ${c.meta} kg`,repetir:()=>"Con un toque",vuelve:()=>`${c.valor}% por mensaje`})[k]();
 function tablero(){const va=k=>k=="dia"?!!promoHoy:CLI.on(k);
  $("prTab").innerHTML=`<h2 class="tith">Promos</h2><p class="note">Nada aparece en la página hasta que lo publicás.</p><div class="fichas">${T.map(([k,n,i])=>`<button type="button" class="ficha${va(k)?" va":""}" data-k="${k}"><span class="fi">${UI(i)}</span><b>${n}</b><small>${k=="dia"?promoHoy?esc(promoHoy.title):"Vence sola a las 00 h":corto(k,CLI.cfg(k))}</small><span class="est"><i></i>${va(k)?"En la página":"Sin publicar"}</span></button>`).join("")}</div>`;
  if(sec&&sec!="dia"&&!sucio())dr=CLI.cfg(sec),pinta()}
 $("prTab").onclick=e=>{const b=e.target.closest("[data-k]");if(b)ir(b.dataset.k)};
 $("v-promo").addEventListener("click",e=>{if(e.target.closest("[data-volver]"))ir(null)});
 function ir(k){sec=k;dr=k&&k!="dia"?CLI.cfg(k):null;$("prTab").hidden=!!k;$("prDia").hidden=k!="dia";$("prSec").hidden=!k||k=="dia";if(k=="dia")verPromo();else if(k){pinta();if(!res)traer().then(()=>sec==k&&pinta())}scrollTo(0,0)}
 const limpio=c=>{const{on,desde,...x}=c;return JSON.stringify(Object.fromEntries(Object.entries(x).sort()))};
 const sucio=()=>dr&&limpio(dr)!=limpio(CLI.cfg(sec));
 const num=(k,t,x="")=>`<div><label for="cf_${k}">${t}</label><input id="cf_${k}" data-c="${k}" type="number" inputmode="numeric" value="${dr[k]||""}" ${x}></div>`;
 const elige=(k,t,l)=>`<label>${t}</label><div class="seg cf">${l.map(v=>`<button type="button" class="opt${v==dr[k]?" on":""}" data-e="${k}" data-v="${v}">${k=="meta"?v+" kilos":v}</button>`).join("")}</div>`;
 const FORM={
  primera:()=>`<div class="dos">${num("valor","Descuento (%)")}${num("min","Pedido mínimo $",'placeholder="Sin mínimo"')}<div><label for="cf_hasta">Hasta el</label><input id="cf_hasta" data-c="hasta" type="date" min="${CLI.hoy()}" value="${dr.hasta}"></div>${num("tope","Máximo de usos")}</div>`,
  tarjeta:()=>elige("meta","Se completa con",[3,5,8,10])+elige("premio","Regalo",["1/4 kg","1/2 kg"]),
  repetir:()=>"",
  vuelve:()=>`<div class="dos">${num("valor","Descuento (%)")}${num("dias","Días para usarlo")}</div>`};
 // Cuánto cuesta, a precio de carta
 const CUENTA={
  primera:()=>{const b=Math.max(18000,dr.min||0);return`En un pedido de ${$m(b)}, el cliente paga ${$m(b-Math.round(b*dr.valor/100))}. No se suma a la promo del día y vale una vez por teléfono.`},
  tarjeta:()=>{const r=Object.values(byId).find(i=>i.n==dr.premio)?.p||0;return`Es como devolver hasta ${Math.round(r/(dr.meta*byId.kg1.p)*1000)/10}% de lo que compró, a precio de carta: ${$m(r)} cada ${$m(dr.meta*byId.kg1.p)}.`.replace(/(\d)\.(\d%)/,"$1,$2")},
  repetir:()=>"No hay nada que configurar. El pedido se guarda en el celular de cada cliente, así nadie ve el de otro.",
  vuelve:()=>"Entra solo con el link del mensaje, una vez, y únicamente en el teléfono al que le escribiste."};
 const VISTA={
  primera:()=>[["Al entrar",CLI.primera(dr)],["Después de tocar",CLI.primera(dr,{usado:true})]],
  tarjeta:()=>[["En camino",CLI.tarjeta(dr,{kg:Math.max(1,dr.meta-1.5),libres:0})],["Cuando la completa",CLI.tarjeta(dr,{kg:dr.meta,libres:1})]],
  repetir:()=>[["Al volver a entrar",CLI.repetir({dia:CLI.fecha(CLI.mas(-6)),total:byId.kg1.p+byId.cuo.p*2,l:[{id:"kg1",q:1,n:"1 kg",gustos:"Pistacchio, Frambuesa, Tramontana"},{id:"cuo",q:2,n:"Cuore",gustos:"Negro"}]},esc)]],
  vuelve:()=>[["En el pedido, debajo del teléfono",CLI.casilla("disabled")],["El mensaje que mandás",`<p class="globo">${esc(CLI.mensaje({nombre:"Paula",suele:"1/2 kg",gusto:"Sambayón"},dr)).replace(/\n/g,"<br>")}</p>`],["Al entrar por el link",CLI.vuelve(dr)]]};
 const malo=()=>{const v=dr.valor;if("valor"in dr&&!(v>=1&&v<=50))return"El descuento va de 1 a 50%.";
  if(sec=="primera"){if(!dr.hasta||dr.hasta<CLI.hoy())return"Elegí hasta qué día vale.";if(!(dr.tope>=1))return"Poné cuántas veces se puede usar en total."}
  if(sec=="vuelve"&&!(dr.dias>=1&&dr.dias<=60))return"Los días para usarlo van de 1 a 60.";return""};
 function pinta(){const k=sec,va=CLI.on(k),n=T.find(x=>x[0]==k)[1],c=CLI.cfg(k);
  $("prSec").innerHTML=`<button type="button" class="volv" data-volver>${UI("atras")}Promos</button><div class="sect"><h2 class="tith">${n}</h2><span class="est${va?" va":""}"><i></i>${va?"En la página":"Sin publicar"}</span></div><p class="note">${QUE[k]}</p>
  ${falta&&k!="repetir"?`<p class="status">Para publicar esto falta correr clientela.sql en Supabase.</p>`:""}
  <div class="arma"><div class="vp" id="vpB" inert></div><div>${FORM[k]()?`<div class="card" id="cfF">${FORM[k]()}</div>`:""}<p class="avi" id="cfN"></p>${va&&k=="primera"&&res?`<p class="note">Usado ${res.usos.primera} de ${c.tope} veces.</p>`:""}</div></div>
  <div class="pbar uno"><p id="cfM" role="alert" hidden></p><button type="button" class="big" id="cfP"></button>${va?`<button type="button" class="del" id="cfQ">Quitar de la página</button>`:""}</div>`;
  $("cfP").onclick=publicar;if(va)$("cfQ").onclick=()=>armar($("cfQ"),"¿Seguro? Tocá de nuevo para quitarlo",()=>guardar({...CARTA.cli[k],on:false},"Ya no aparece en la página ✓"));vivo()}
 function vivo(){const va=CLI.on(sec),m=malo();$("vpB").innerHTML=`<h3>Así lo ven los clientes</h3>`+VISTA[sec]().map(([t,h])=>`<small>${t}</small>${h}`).join("");
  $("cfN").textContent=m||CUENTA[sec]();$("cfP").textContent=va?"Guardar cambios":"Publicar en la página";$("cfP").disabled=!!m||falta&&sec!="repetir"||va&&!sucio()}
 $("prSec").oninput=e=>{const i=e.target.closest("[data-c]");if(!i)return;dr[i.dataset.c]=i.type=="date"?i.value:Math.round(+i.value)||0;vivo()};
 $("prSec").addEventListener("click",e=>{const b=e.target.closest("[data-e]");if(!b)return;dr[b.dataset.e]=+b.dataset.v||b.dataset.v;if(b.dataset.e=="premio")dr.premio=b.dataset.v;b.parentElement.querySelectorAll(".opt").forEach(x=>x.classList.toggle("on",x==b));vivo()});
 async function publicar(){const k=sec,ya=CARTA.cli[k],va=CLI.on(k);
  // El descuento cuenta sus usos desde cada publicación; la tarjeta, sus kilos desde la primera
  const desde=va||k=="tarjeta"&&ya?.desde?ya.desde:new Date().toISOString();$("cfP").disabled=true;await guardar({...dr,on:true,desde},va?"Cambios guardados ✓":"Publicado ✓ Ya lo ven los clientes.")}
 async function guardar(v,ok){const k=sec;if(await guardarAj([["cli|"+k,v]],ok)){dr=CLI.cfg(k);await traer();tablero();if(sec==k){pinta();scrollTo(0,0)}}else vivo()}
 // ---- clientes ----
 const hace=d=>Math.round((Date.parse(CLI.hoy())-Date.parse(d))/864e5),cli=t=>res.clientes.find(c=>c.tel==t);
 const nom=c=>c.nombre||"Sin nombre",dia=n=>n==0?"Hoy":n==1?"Ayer":`Hace ${n} días`;
 async function cambia(tel,v,ok){const{error}=await sb.from("clientes").upsert({tel,...v},{onConflict:"tel"});if(error){note("No se pudo guardar ("+error.message+"). Probá de nuevo.");return false}await traer();clientes();if(ok)listo(ok);return true}
 function clientes(){const v=$("v-clientes"),b=$("clB");if(!v.innerHTML||!$("clL"))v.innerHTML=`<h2 class="tith">Clientes</h2><nav class="seg dosv" id="clV"><button class="opt" data-vista="sin">Sin pedir</button><button class="opt" data-vista="todos">Todos</button></nav><div id="clH"></div><div id="clL"></div>`;
  $("clV").querySelectorAll(".opt").forEach(x=>x.classList.toggle("on",x.dataset.vista==vista));
  if(falta){$("clH").innerHTML="";$("clL").innerHTML=`<p class="status">Para ver los clientes falta correr clientela.sql en Supabase.</p>`;return}
  if(!res){$("clL").innerHTML=`<p class="note">Cargando…</p>`;return}
  vista=="sin"?sin():todos()}
 function sin(){const des=CLI.on("vuelve")?CLI.cfg("vuelve"):null,l=res.clientes.filter(c=>c.ultimo&&hace(c.ultimo)>dias).sort((a,b)=>b.pedidos-a.pedidos||(a.ultimo<b.ultimo?1:-1)),si=l.filter(c=>c.acepta),no=l.filter(c=>!c.acepta),van=res.clientes.filter(c=>c.escrito==CLI.hoy()).length;
  $("clH").innerHTML=`<div class="card"><p class="note" style="margin:0">No piden hace más de:</p><div class="seg tres">${[10,20,30].map(n=>`<button class="opt${n==dias?" on":""}" data-dias="${n}">${n} días</button>`).join("")}</div>
   ${des?`<p class="avi">Hoy le escribiste a ${van} de ${CLI.POR_DIA}. Conviene ir de a pocos para que WhatsApp no lo tome como spam.</p>`:`<div class="avi">La casilla para aceptar promos todavía no está en la página, así que nadie nuevo puede sumarse.<button type="button" class="sm" data-ir="vuelve">Ver “Para que vuelvan”</button></div>`}</div>`;
  const fic=c=>{const h=c.escrito?hace(c.escrito):99,ab=abre==c.tel&&h>=30;return`<div class="card fic"><header><b>${esc(nom(c))}</b><span>${dia(hace(c.ultimo))}</span></header><p>${c.pedidos} ${c.pedidos==1?"pedido":"pedidos"}.${c.suele?` Suele llevar ${esc(c.suele)}${c.gusto?", con "+esc(c.gusto):""}.`:""}</p>${h<30?`<span class="hoyv">${UI("si")}${h?`Le escribiste el ${CLI.fecha(c.escrito)}`:"Le escribiste hoy"}</span>`:ab?`<textarea rows="8" id="voT" aria-label="Mensaje para ${esc(nom(c))}">${esc(CLI.mensaje(c,des))}</textarea><a class="big wa" data-manda="${c.tel}" target="_blank" rel="noopener" href="https://wa.me/549${c.tel}">Abrir en WhatsApp</a><button class="del" data-baja="${c.tel}">Pidió no recibir más promos</button>`:`<button class="sm" data-arma="${c.tel}"${van>=CLI.POR_DIA?" disabled":""}>Preparar mensaje</button>`}</div>`};
  $("clL").innerHTML=(si.map(fic).join("")||`<p class="vacio">${l.length?"Ninguno de ellos aceptó recibir promos todavía.":`Nadie lleva más de ${dias} días sin pedir.`}</p>`)
   +(no.length?`<details class="card noa"><summary>${no.length} más sin permiso para escribirles</summary><p class="note">No marcaron la casilla de promos. Si alguno te lo pide, anotalo en Todos.</p>${no.map(c=>`<div class="row"><span>${esc(nom(c))}</span><b>${dia(hace(c.ultimo))}</b></div>`).join("")}</details>`:"")}
 function todos(){const tj=CLI.on("tarjeta"),c0=CLI.cfg("tarjeta");
  $("clH").innerHTML=(tj?`<details class="card noa"><summary>Sumar kilos del mostrador</summary><p class="note">Para que también junte quien compra en el local. Es opcional y no frena el cobro.</p><label for="taP">WhatsApp del cliente</label><input id="taP" type="tel" inputmode="tel" placeholder="Ej: 11 2345 6789"><div class="k3"><button class="sm" data-suma=".25">1/4 kg</button><button class="sm" data-suma=".5">1/2 kg</button><button class="sm" data-suma="1">1 kg</button></div><p class="avi" id="taM" role="status" hidden></p></details>`:"")+`<input id="clS" type="search" placeholder="Buscar por nombre o teléfono" aria-label="Buscar cliente">`;
  $("clS").value=busca;$("clS").oninput=()=>{busca=$("clS").value;lista()};
  const lista=()=>{const q=busca.toLowerCase().trim(),qn=q.replace(/\D/g,""),l=res.clientes.filter(c=>!q||nom(c).toLowerCase().includes(q)||qn&&c.tel.includes(qn)).sort((a,b)=>(tj?!!b.tarjeta?.libres-!!a.tarjeta?.libres:0)||b.pedidos-a.pedidos);
   $("clL").innerHTML=l.slice(0,60).map(c=>{const g=tj&&c.tarjeta?.libres>0;return`<div class="card fic${g?" gano":""}"><header><b>${esc(nom(c))}</b><span>${tj&&c.tarjeta?g?"Tiene un regalo":`${CLI.kg(CLI.lleva(c.tarjeta,c0))} de ${c0.meta} kg`:c.pedidos+(c.pedidos==1?" pedido":" pedidos")}</span></header><p>${esc(c.phone)}${c.ultimo?" · Último: "+dia(hace(c.ultimo)).toLowerCase():""}</p>${tj&&c.tarjeta?CLI.sellos(c.tarjeta,c0):""}<div class="acc">${g?`<button class="sm ok" data-premio="${c.tel}">Le di el regalo</button>`:""}<button class="sm perm${c.acepta?" si":""}" data-perm="${c.tel}">${c.acepta?UI("si")+"Acepta promos":"Pidió recibir promos"}</button></div></div>`}).join("")||`<p class="vacio">${q?"Nadie con ese nombre o teléfono.":"Todavía no hay clientes con teléfono."}</p>`;
   if(l.length>60)$("clL").insertAdjacentHTML("beforeend",`<p class="note">Se muestran 60 de ${l.length}. Buscá por nombre o teléfono para ver otro.</p>`)};lista()}
 $("v-clientes").onclick=async e=>{const t=k=>e.target.closest(`[data-${k}]`);let b;
  if(b=t("vista")){vista=b.dataset.vista;clientes()}else if(b=t("dias")){dias=+b.dataset.dias;clientes()}else if(b=t("ir")){tabs.querySelector("[data-t=promo]").click();ir(b.dataset.ir)}
  else if(b=t("arma")){abre=b.dataset.arma;clientes()}
  else if(b=t("manda")){b.href=b.href.split("?")[0]+"?text="+encodeURIComponent($("voT").value);const tel=b.dataset.manda;setTimeout(()=>cambia(tel,{escrito:CLI.hoy()}),50)}
  else if(b=t("baja"))armar(b,"¿Seguro? Tocá de nuevo",()=>cambia(b.dataset.baja,{acepta:false},"Anotado: no se le escribe más ✓"));
  else if(b=t("perm")){const c=cli(b.dataset.perm);armar(b,c.acepta?"¿No quiere más promos?":"¿Te lo pidió? Tocá de nuevo",()=>cambia(c.tel,c.acepta?{acepta:false}:{nombre:c.nombre,acepta:true,acepta_en:new Date().toISOString()}))}
  else if(b=t("premio")){const c=cli(b.dataset.premio);armar(b,"¿Ya se lo diste?",()=>cambia(c.tel,{premios:c.premios+1},"Regalo entregado ✓"))}
  else if(b=t("suma")){const w=waNum($("taP").value),k=+b.dataset.suma,di=x=>{$("taM").hidden=false;$("taM").textContent=x};if(!w)return di("Escribí el teléfono completo.");const tel=w.slice(3),val=$("taP").value;b.disabled=true;
   await traer();if(await cambia(tel,{kg_extra:(+cli(tel)?.kg_extra||0)+k})){const c=cli(tel),c0=CLI.cfg("tarjeta");$("clH").querySelector("details").open=true;$("taP").value=val;di(c.tarjeta.libres>0?`${c.nombre||"Ese cliente"} tiene ${c0.premio} de regalo.`:`${c.nombre||"Ese cliente"} lleva ${CLI.kg(CLI.lleva(c.tarjeta,c0))} de ${c0.meta} kg.`)}else b.disabled=false}};
 $("prDia").querySelector("[data-volver]").insertAdjacentHTML("afterbegin",UI("atras"));
 tablero();
 return{tablero,ir,dia(p){promoHoy=p;if(!sec)tablero()},abrir(t){if(t=="clientes"){abre=null;clientes();traer().then(clientes)}if(t=="promo"&&sec=="dia")verPromo()},ver(v){vista=v;clientes()}}}
