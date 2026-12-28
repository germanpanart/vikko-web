// Clientes que vuelven: descuento del primer pedido, descuento por volver, tarjeta de kilos y repetir pedido.
// Acá están las reglas y el dibujo de cada cosa, que comparten la página de clientes y la vista previa de la caja.
// Nada aparece hasta que se publica desde la caja: cada una se guarda en "ajustes" como cli|<nombre> con on:true.
// La base (supabase/clientela.sql) comprueba los descuentos y los regalos.
const WEB="pedidos.heladeriavikko.workers.dev";// dirección que va en los mensajes a clientes
const CLI=(()=>{
 const KG={"1 kg":1,"1/2 kg":.5,"1/4 kg":.25};
 const DIAS_SIN=10,POR_DIA=10;// días sin pedir para aparecer en la lista, y mensajes por día para que WhatsApp no lo tome como spam
 const hoy=()=>new Date(Date.now()-108e5).toISOString().slice(0,10),mas=(n,d=hoy())=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10);
 // Valores de arranque, editables desde la caja
 const BASE={primera:()=>({valor:10,min:10000,hasta:mas(30),tope:100}),vuelve:()=>({valor:15,dias:7}),tarjeta:()=>({meta:5,premio:"1/4 kg"}),repetir:()=>({})};
 const cfg=k=>({...BASE[k](),...CARTA.cli[k]});
 const on=k=>!!CARTA.cli[k]?.on&&(k!="primera"||CARTA.cli[k].hasta>=hoy());
 const kilos=items=>(items||[]).reduce((a,i)=>a+(KG[i.n]||0)*(+i.q||0),0);
 // 3.75 -> "3 3/4"
 const kg=n=>{const e=Math.floor(n),f={25:"1/4",50:"1/2",75:"3/4"}[Math.round((n-e)*100)]||"";return(e||!f?e:"")+(e&&f?" ":"")+f};
 const fecha=d=>+d.slice(8,10)+"/"+ +d.slice(5,7);
 const TITULO={primera:"Descuento primer pedido",vuelve:"Descuento por volver"};
 const MAL={apagado:"Ese beneficio ya no está disponible.",termino:"El descuento del primer pedido ya terminó.",tope:"El descuento del primer pedido ya llegó a su límite de usos.",ya:{primera:"El descuento es para el primer pedido, y con ese teléfono ya hay uno.",vuelve:"Ese descuento ya se usó."},no:{vuelve:"Ese descuento es para el teléfono que recibió el mensaje, y ya no está vigente o es otro número.",premio:"Con ese teléfono no hay un regalo disponible."}};
 const mal=(k,x)=>typeof MAL[x]=="string"?MAL[x]:MAL[x]?.[k]||MAL.apagado;
 // Tarjeta {kg, libres}: lo que se muestra lleno
 const lleva=(t,c)=>t.libres>0?c.meta:t.kg%c.meta;
 const COL=["#f5a9ad","#c98a4b","#b9c97a","#f4d27c","#6b4028"];let nid=0;
 const pote=(lleno,i)=>{const y=33-19*lleno,id="pt"+nid++,d="M7 14h26l-3 18a3 3 0 0 1-3 2.5H13A3 3 0 0 1 10 32z";return`<svg viewBox="0 0 40 40" aria-hidden="true"><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fffdf4"/>${lleno?`<g clip-path="url(#${id})"><path d="M0 ${y}q5-3 10 0t10 0 10 0 10 0V40H0z" fill="${COL[i%5]}"/></g>`:""}<path class="t" d="${d}"/><path class="t" fill="${lleno==1?"#d9a766":"#fffdf4"}" d="M5 9.5h30V14H5z"/></svg>`};
 const regalo=si=>`<svg viewBox="0 0 40 40" class="rg${si?" si":""}" aria-hidden="true"><path class="t" fill="${si?"#cf5a6a":"#fffdf4"}" d="M8 19h24v15H8z"/><path class="t" fill="${si?"#f5a9ad":"#fffdf4"}" d="M5 12h30v7H5z"/><path class="t" d="M20 12v22M20 12c-8 0-9-7-4.5-7 3 0 4.5 7 4.5 7zm0 0c8 0 9-7 4.5-7-3 0-4.5 7-4.5 7z"/></svg>`;
 const sellos=(t,c)=>{const n=lleva(t,c);return`<div class="sellos" style="--n:${Math.min(+c.meta+1,6)}" role="img" aria-label="${kg(n)} de ${c.meta} kilos">${Array.from({length:c.meta},(_,i)=>pote(Math.max(0,Math.min(1,n-i)),i)).join("")}${regalo(t.libres>0)}</div>`};
 // ---- dibujos ----
 const condicion=c=>c.min?`En pedidos desde ${$m(c.min)}.`:"";
 // x: {usado, desc, mal} según lo que ya hizo el cliente
 const primera=(c,x={})=>`<section class="prim${x.usado?" si":""}"><b class="pct">${c.valor}%</b><div><h2>${x.usado?"Ya es tuyo":"menos en tu primer pedido"}</h2><p>${x.usado?(x.desc?`Ahorrás ${$m(x.desc)} en este pedido.`:x.mal||"Armá tu pedido y se descuenta solo. "+condicion(c)):condicion(c)+` Hasta el ${fecha(c.hasta)}.`}</p></div>${x.usado?"":`<button type="button" class="big" data-cli="primera">Usar mi ${c.valor}%</button>`}</section>`;
 const vuelve=(c,x={})=>`<section class="prim si"><b class="pct">${c.valor}%</b><div><h2>Qué bueno que volviste</h2><p>${x.desc?`Ahorrás ${$m(x.desc)} en este pedido.`:x.mal||"Armá tu pedido y se descuenta solo."}</p></div></section>`;
 // t: {kg, libres}. va: kilos del pedido en curso. puesto: el regalo ya está en el pedido
 function tarjeta(c,t,va=0,puesto=false){const n=lleva(t,c),f=c.meta-n,si=t.libres>0;
  return`<section class="tarje${si?"":" va"}"><h2>${si?`Te ganaste ${c.premio}`:n?`Llevás ${kg(n)} de ${c.meta} kilos`:`Cada ${c.meta} kilos, ${c.premio} de regalo`}</h2><p>${si?(puesto?"Ya está en tu pedido.":"Va de regalo con tu próximo pedido. Elegí los sabores."):va?`Con este pedido sumás ${kg(va)} kg${va>=f?" y te ganás "+c.premio+" para la próxima":""}.`:n?`Te falta${f>1?"n":""} ${kg(f)} kg para ganarte ${c.premio} de regalo.`:"Cada kilo que comprás llena un pote."}</p>${sellos(t,c)}${si&&!puesto?`<button type="button" class="big" data-cli="premio">Elegir mi regalo</button>`:""}</section>`}
 // l: [{id, q, n, gustos}]
 const repetir=(x,esc)=>`<section class="rep"><h2>¿Lo mismo de la última vez?</h2><small>Tu pedido del ${x.dia}, a los precios de hoy</small><ul>${x.l.map(l=>`<li>${FOTOS.dib(l.id)}<div><b>${l.q>1?l.q+" × ":""}${esc(l.n)}</b><small>${esc(l.gustos)}</small></div></li>`).join("")}</ul>${x.no?.length?`<p class="nh">Hoy no hay ${esc(x.no.join(" ni "))}. Al repetir vas a poder sacarlo.</p>`:""}<button type="button" class="big" data-cli="repetir"><span>Repetir pedido</span><span>${$p(x.total)}</span></button></section>`;
 const casilla=(extra="")=>`<label class="acep"><input type="checkbox" ${extra}><span>Quiero recibir promos de Vikko por WhatsApp</span></label>`;
 // Mensaje para quien hace rato que no pide. d: descuento por volver, si está publicado
 const mensaje=(c,d)=>`Hola${c.nombre?" "+c.nombre.trim().split(" ")[0]:""}! Te escribimos de Heladería Vikko. ${c.suele?`¿Te guardamos ${c.suele}${c.gusto?" con "+c.gusto:""}, como te gusta?`:"¿Tenés ganas de helado?"}${d?` Tenés ${d.valor}% de descuento hasta el ${fecha(mas(d.dias))}.`:""}\n${d?`Entrá por acá y se descuenta solo: ${WEB}/?vuelvo`:"Pedí acá: "+WEB}\n\nSi no querés recibir más promos, respondé BAJA.`;
 // ---- base ---- (la página pregunta sin sesión; la caja usa la suya)
 async function rpc(f,args){if(DEMO)return DEMO.rpc(f,args);const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);
  try{const r=await fetch(SUPABASE_URL+"/rest/v1/rpc/"+f,{method:"POST",signal:c.signal,headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify(args)});if(!r.ok)throw new Error(f+" "+r.status);return await r.json()}finally{clearTimeout(t)}}
 return{DIAS_SIN,POR_DIA,BASE,cfg,on,kilos,kg,fecha,hoy,mas,TITULO,mal,lleva,sellos,primera,vuelve,tarjeta,repetir,casilla,mensaje,rpc}})();
