// Anuncio de la promo del día. Lo usan la página de clientes y la vista previa de la caja: es el mismo dibujo en los dos lados.
// Los extras viajan dentro de promos.items junto a los productos, así la base no cambia:
// {id:"envio",p} precio con envío · {id:"estilo",v} colores · {id:"cartel",t} texto de arriba · g:1 en un producto = va de regalo
const PROMO=(()=>{
 const ESTILOS={oliva:"Oliva",navidad:"Navidad",frutilla:"Frutilla",pistacho:"Pistacho",choco:"Chocolate"};
 const CARTEL="¡Solo por hoy!",PICO={pote:"kg14",cono:"cd",palito:"pc",torta:"tfr",postre:"bsui"};
 // los helados sueltos se muestran con la copa 3D, más grande o más chica según el tamaño
 const COPAS={kg1:1,kg12:.9,kg14:.74,kg18:.64,vc:.68,vm:.78};
 const e=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function leer(p,byId){const l=Array.isArray(p.items)?p.items:[],x=k=>l.find(i=>i.id==k),inc=l.filter(i=>byId[i.id]).map(i=>({id:i.id,q:Math.min(10,Math.max(1,+i.q||1)),g:i.g?1:0})),loc=inc.some(i=>byId[i.id].loc)?1:0;
  return{inc,loc,pe:loc?0:+x("envio")?.p||0,estilo:ESTILOS[x("estilo")?.v]?x("estilo").v:"oliva",cartel:String(x("cartel")?.t||CARTEL).slice(0,28)}}
 const frase=(inc,byId)=>inc.map(i=>(i.q>1?i.q+" × ":"")+byId[i.id].n+(i.g?" de regalo":"")).join(" + ");
 // hasta 3 dibujos: si son pocos se ven todos, si son muchos va uno por producto con su cantidad
 function arte(inc,icon){if(!inc.length)inc=[{id:PICO[icon]||"kg14",q:1}];
  const u=inc.reduce((a,i)=>a+i.q,0),l=(u<4?inc.flatMap(i=>Array(i.q).fill({...i,q:1})):inc).slice(0,3);let c=0;
  return `<div class="p-arte n${l.length}">${l.map((i,k)=>`<span class="p-it${i.g?" p-reg":""}" style="--k:${k};--s:${COPAS[i.id]||.8}">${COPAS[i.id]?`<img src="/img/copa${c++%3+1}.webp" alt="" width="430" height="520">`:`<span class="dib">${ICONO(i.id)}</span>`}${i.q>1?`<b class="p-q">×${i.q}</b>`:""}${i.g?`<b class="p-gr">¡De regalo!</b>`:""}</span>`).join("")}</div>`}
 const falta=()=>{const r=Math.max(0,new Date(new Date(Date.now()-108e5).toISOString().slice(0,10)+"T03:00:00Z").getTime()+864e5-Date.now()),z=n=>String(n).padStart(2,"0");return{r,h:z(Math.floor(r/36e5)),m:z(Math.floor(r/6e4)%60),s:z(Math.floor(r/1e3)%60)}};
 // vivo: el de los clientes, con ids y botones que andan. Sin vivo es una muestra.
 function html(p,byId,vivo){const x=leer(p,byId),id=n=>vivo?` id="${n}"`:"",t=falta(),off=p.old_price>p.price&&p.price?Math.round((1-p.price/p.old_price)*100):0,
   des=[p.descr||(x.inc.length?"Incluye "+frase(x.inc,byId)+".":""),x.loc?"🏪 Se retira en el local.":""].filter(Boolean).join(" "),b=vivo?"button":"span";
  return `<div class="p-fx" aria-hidden="true"><i class="p-ray"></i>${Array.from({length:14},(_,i)=>`<i class="p-c" style="--x:${(i*37+6)%97}%;--d:${-(i*1.37%7).toFixed(2)}s;--v:${(6+i*1.7%4).toFixed(1)}s;--z:${6+i*5%7}px"></i>`).join("")}</div>
<div class="p-car">${e(x.cartel)}</div><h3 class="p-tit"${id("prTit")}>${e((p.title||"Título de la promo").replace(/(\d) (?=kg|de regalo)/g,"$1\u00a0"))}</h3>
<div class="p-esc">${arte(x.inc,p.icon)}${off>0?`<div class="p-sello" aria-label="${off}% menos"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,r=i%2?42:49;return(i?"L":"M")+(50+r*Math.cos(a)).toFixed(1)+" "+(50+r*Math.sin(a)).toFixed(1)}).join("")}Z"/></svg><b>${off}%</b><small>menos</small></div>`:""}</div>
<p class="p-des"${id("prDes")}${des?"":" hidden"}>${e(des)}</p>
<div class="p-pre"><div><small>${x.pe?"En el local":"Hoy"}</small><b${id("prNew")}>${p.price?$m(p.price):"$"}</b>${p.old_price>p.price?`<s${id("prOld")}>${$m(p.old_price)}</s>`:""}</div>${x.pe?`<div${id("prEnv")}><small>Con envío</small><b>${$m(x.pe)}</b></div>`:""}</div>
<div class="p-cnt"><span>Termina en</span><b${id("prH")}>${t.h}</b><i>:</i><b${id("prM")}>${t.m}</b><i>:</i><b${id("prS")}>${t.s}</b></div>
<${b} class="p-go"${id("prGo")}>¡La quiero!</${b}><${b} class="p-no"${id("prNo")}>Ahora no</${b}>`}
 return{ESTILOS,CARTEL,COPAS,leer,frase,html,falta,arte}
})();
