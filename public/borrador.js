// Borrador editable de un pedido escrito a mano (lo lee leer.js). Se revisa y se corrige antes de registrarlo.
const BORRADOR0=({esc,PAGOS,prev,regWa})=>{
 let b=null;
 const it=id=>CATALOGO.flatMap(c=>c.items).find(i=>i.id==id),off=k=>CARTA.off.has(k);
 const opts=(l,v,t)=>`<option value="">${t}</option>`+l.map(x=>`<option value="${esc(x[0])}"${x[0]===v?" selected":""}>${esc(x[1])}</option>`).join("");
 const prods=()=>CATALOGO.map(c=>`<optgroup label="${esc(c.cat)}">${c.items.map(i=>`<option value="${i.id}">${esc(i.n)}</option>`).join("")}</optgroup>`).join("");
 const sabs=()=>Object.entries(SABORES).map(([f,l])=>`<optgroup label="${esc(f)}">${l.map(s=>`<option>${esc(s)}</option>`).join("")}</optgroup>`).join("");
 const duda=(t,l,at)=>`<div class="duda"><p>${t}</p><div class="opts">${l.map(([v,n])=>`<button type="button" class="opt" ${at} data-v="${esc(v)}">${esc(n)}</button>`).join("")}</div></div>`;
 const det=x=>x.s.length?x.s.map(s=>s.n||s.t+" (confirmar)").join(", "):x.v||(x.vs?x.vs.join(" o ")+" (confirmar)":"");
 function item(x,i){const p=x.id&&it(x.id);let h=`<div class="bi"><div class="bih"><b>${p?esc(p.n):"¿Cuál es?"}</b><span class="price">${p?$p(p.p*x.q):""}</span><div class="step"><button type="button" data-a="menos" data-i="${i}" aria-label="Menos">−</button><span>${x.q}</span><button type="button" data-a="mas" data-i="${i}" aria-label="Más">+</button></div></div>`;
  if(!p)h+=duda(x.t?`Escribió “${esc(x.t)}”. ¿Qué producto es?`:"No aclaró cuál. Elegí uno:",x.ids.map(d=>[d,it(d).n]),`data-a="prod" data-i="${i}"`);
  if(p&&p.v&&!x.v)h+=duda("Falta elegir:",(x.vs||p.v).map(v=>[v,v]),`data-a="var" data-i="${i}"`);
  if(p&&p.v&&x.v)h+=`<div class="gus"><button type="button" class="gx" data-a="novar" data-i="${i}" aria-label="Cambiar ${esc(x.v)}">${esc(x.v)}<i>×</i></button></div>`;
  if(p&&p.t=="sab"||!p&&x.s.length){h+=`<div class="gus">${x.s.map((s,k)=>s.n?`<button type="button" class="gx" data-a="quita" data-i="${i}" data-k="${k}" aria-label="Quitar ${esc(s.n)}">${esc(s.n)}<i>×</i></button>`:"").join("")}${p&&x.s.length<p.max?`<select data-a="suma" data-i="${i}" aria-label="Sumar gusto"><option value="">+ Gusto</option>${sabs()}</select>`:""}</div>`;
   x.s.forEach((s,k)=>{if(!s.n)h+=duda(`Puso “${esc(s.t)}”. ¿Cuál es?`,s.op.map(n=>[n,n]),`data-a="gusto" data-i="${i}" data-k="${k}"`)})}
  if(p&&x.s.length>p.max)h+=`<p class="ojo">Pidió ${x.s.length} gustos y lleva hasta ${p.max}. Quitá ${x.s.length-p.max}.</p>`;
  if(p&&p.t=="sab"&&!x.s.length)h+=`<p class="ojo">No dijo qué gustos quiere.</p>`;
  const ag=[...(p&&off("p|"+p.id)?[p.n]:[]),...x.s.filter(s=>s.n&&off("s|"+s.n)).map(s=>s.n),...(p&&x.v&&off("v|"+p.id+"|"+x.v)?[x.v]:[])];
  if(ag.length)h+=`<p class="ojo">Agotado: ${esc(ag.join(", "))}.</p>`;
  return h+`</div>`}
 const total=()=>b.items.reduce((a,x)=>a+(x.id?it(x.id).p*x.q:0),0);
 function pinta(){const av=[...b.avisos],ps=b.items.filter(x=>x.id).map(x=>it(x.id));
  if(b.envio){const l=ps.filter(p=>p.loc);if(l.length)av.push("Solo en el local: "+l.map(p=>p.n).join(", ")+".");else if(ps.length&&ps.every(p=>p.ad))av.push("Con envío, esto va junto con 1/4 kg o más, potes, postres o tortas.")}
  if(b.items.some(x=>x.id&&!it(x.id).p))av.push("Hay un producto sin precio: el total no lo incluye.");
  prev.innerHTML=`<div class="borr"><h3>Así lo entendí</h3>${b.items.length?b.items.map(item).join(""):`<p class="ojo">No encontré ningún producto. Sumalo acá abajo o revisá si copiaste el mensaje completo.</p>`}
  <select data-a="nuevo" aria-label="Agregar producto"><option value="">+ Agregar producto</option>${prods()}</select>
  ${b.sobra.length?`<p class="ojo">No entendí: ${b.sobra.map(s=>`“${esc(s)}”`).join(", ")}</p>`:""}${av.map(a=>`<p class="ojo">${esc(a)}</p>`).join("")}
  <div class="seg"><button type="button" class="opt${b.envio===true?" on":""}" data-a="ent" data-v="1">Envío</button><button type="button" class="opt${b.envio===false?" on":""}" data-a="ent" data-v="">Retira</button></div>
  ${b.envio===null?`<p class="ojo">No dijo si es envío o retiro.</p>`:b.envio?`<label>Dirección<input data-c="address" maxlength="200" value="${esc(b.address)}"></label>${b.address?"":`<p class="ojo">Falta la dirección.</p>`}`:`<label>Pasa a las<input type="time" data-c="hora" value="${esc(b.hora)}"></label>`}
  <div class="row2"><label>Nombre<input data-c="name" maxlength="80" value="${esc(b.name)}"></label><label>Teléfono<input type="tel" data-c="phone" maxlength="30" value="${esc(b.phone)}"></label></div>
  <label>Pago<select data-c="pay">${opts(PAGOS.map(p=>[p,p]),b.pay,"No lo dijo")}</select></label>
  <label>Nota<input data-c="note" maxlength="300" value="${esc(b.note)}"></label>
  <div class="tot"><span>Total</span><span>${$m(total())}</span></div></div>`;
  const mal=!b.items.length||b.items.some(x=>!x.id);regWa.disabled=mal||b.envio===null;regWa.textContent=b.items.length&&mal?"Falta elegir un producto":b.items.length&&b.envio===null?"Falta elegir envío o retiro":"Registrar pedido"}
 prev.addEventListener("click",e=>{const t=e.target.closest("button[data-a]");if(!b||!t)return;const{a,v}=t.dataset,i=+t.dataset.i,k=+t.dataset.k,x=b.items[i];
  if(a=="mas")x.q++;else if(a=="menos"){if(--x.q<1)b.items.splice(i,1)}
  else if(a=="prod"){x.id=v;x.ids=[v];if(it(v).t!="sab")x.s=[]}
  else if(a=="var"){x.v=v;x.vs=null}else if(a=="novar"){x.v="";x.vs=null}
  else if(a=="quita")x.s.splice(k,1);else if(a=="gusto")x.s.some(s=>s.n==v)?x.s.splice(k,1):x.s[k]={n:v};
  else if(a=="ent")b.envio=!!v;pinta()});
 prev.addEventListener("input",e=>{const c=e.target.dataset.c;if(b&&c)b[c]=e.target.value});
 prev.addEventListener("change",e=>{const t=e.target,a=t.dataset.a;if(!b||!a||!t.value)return;
  if(a=="nuevo")b.items.push({ids:[t.value],id:t.value,q:1,s:[],v:"",vs:null});
  else if(a=="suma"){const x=b.items[+t.dataset.i];if(!x.s.some(s=>s.n==t.value))x.s.push({n:t.value})}pinta()});
 return{
  abrir(txt){b=LEER.leer(txt);
   if(b.min&&!b.hora)b.hora=horaAR(Date.now()+b.min*6e4);
   if(b.envio&&b.hora)b.note=[b.note,"Entregar a las "+b.hora].filter(Boolean).join(". ");
   pinta()},
  fin(){b=null},
  // El pedido tal como se guarda en la base, con los nombres y precios de la carta
  pedido(){if(!b||!b.items.length||b.items.some(x=>!x.id)||b.envio===null)return null;
   const items=b.items.map(x=>{const p=it(x.id);return{q:x.q,n:p.n,d:[det(x),p.enc?"por encargue":""].filter(Boolean).join(" · "),sub:p.p*x.q}});
   return{origin:"WhatsApp",items,total:total(),name:b.name.trim(),phone:b.phone.trim(),pay:b.pay,note:b.note.trim().slice(0,300),
    delivery:b.envio?"Envío a domicilio":"Retiro en el local"+(b.hora?` · ${b.hora} h`:""),address:b.envio?b.address.trim():""}}}};
