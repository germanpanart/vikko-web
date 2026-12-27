// Seguimiento del pedido: escena y pasos de la pantalla final, y pastilla en la carta para volver a verla.
// Pregunta el estado a la base con estado_pedido (supabase/seguimiento.sql). Si esa función no está, no se muestra nada de esto.
const SEG=(()=>{
 const K="vk_seg",O="#3f401f",LISTO="Listo / En camino",FIN=["Entregado","Cancelado"];
 let s=null,t=0,oye=()=>{};try{s=JSON.parse(localStorage.getItem(K)||"null")}catch(e){}
 if(s&&Date.now()-s.t>12*36e5)s=null;
 const guarda=()=>{try{s?localStorage.setItem(K,JSON.stringify(s)):localStorage.removeItem(K)}catch(e){}};
 // ---- escenas ----
 const l=(d,f="none",x="")=>`<path class="t" fill="${f}" d="${d}" ${x}/>`,c=(x,y,r,f,k="t")=>`<circle class="${k}" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const piso=`<path class="t" d="M22 138h196" opacity=".35"/>`,CR="#fffdf4",CA="#e3b778",OL="#8a8b52";
 const pote=(cs,x=120,y=138,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${cs.map((f,i)=>`<g class="bo" style="--i:${i}">${c([[0,-62],[-19,-58,],[19,-58]][cs.length==1?0:cs.length==2?i+1:[1,2,0][i]][0],cs.length==3&&i==2?-80:-60,22,f)}</g>`).join("")}${l("M-46-54h92l-11 47a8 8 0 0 1-8 7h-54a8 8 0 0 1-8-7z",CR)}${l("M-48-60h96v9h-96z","#e8e5cc")}<text y="-20" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="20" fill="#55562c">Vikko</text></g>`;
 const E={
  Pendiente:()=>piso+`<g class="sube">${l("M82 24h76v112l-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7z",CR)}<path class="t" d="M96 46h30M96 62h48M96 78h40" opacity=".55"/><path class="t ti" stroke-width="6" d="M102 102l12 12 24-26"/></g>`,
  Preparando:cs=>piso+pote(cs)+`<g class="cuch">${l("M168 26l22-16a6 6 0 0 1 8 9l-23 16z",CA)}${l("M150 30c4-9 20-9 24 0 2 10-4 18-12 18s-15-8-12-18z","#d9dbd2")}</g>`,
  envio:()=>`<path class="t via" d="M10 138h240" stroke-dasharray="26 14" opacity=".45"/><path class="t vto" d="M18 62h26M8 82h24M20 102h20" opacity=".4"/><g class="mot">${l("M56 48h48v40H56z",CR)}<text x="80" y="74" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="13" fill="#55562c">Vikko</text>${l("M60 118c0-20 14-28 30-28h40l10 18h16l-12-56h-14","none")}${l("M56 116c0-18 14-27 34-27h38l12 20h20c10 0 18 6 20 14l-124 1z",OL)}${l("M104 80h26a5 5 0 0 1 0 10h-26z",O)}${l("M160 108l-15-60M130 46h17M150 62l9 3","none")}${l("M156 104c6-8 26-8 32 4","none")}<g class="rue">${c(82,122,16,CR)}${c(82,122,4,O)}<path class="t" d="M82 108v6M82 130v6M68 122h6M90 122h6"/></g><g class="rue r2">${c(172,122,16,CR)}${c(172,122,4,O)}<path class="t" d="M172 108v6M172 130v6M158 122h6M180 122h6"/></g></g>`,
  retiro:cs=>piso+l("M44 60v78M196 60v78")+l("M58 138v-34h124v34z","#e8e5cc")+pote(cs,120,104,.62)+`<g class="told">${[0,1,2,3,4].map(i=>l(`M${35+i*34} 24h34l0 22a17 15 0 0 1-34 0z`,i%2?CR:OL)).join("")}</g>`,
  Entregado:cs=>piso+`<g class="sube">${l("M98 78h44l-22 58z",CA)}<path class="t" stroke-width="2" d="M103 90l20 32M118 80l12 28M138 88l-22 34"/>${c(120,60,25,cs[0])}<path d="M106 54c1-7 6-11 11-12" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6" fill="none"/></g><path class="t chis" d="M72 44l-12-8M66 66H50M168 44l12-8M174 66h16M120 22V10"/>`,
  Cancelado:()=>piso+l("M82 24h76v112l-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7z",CR)+`<path class="t" stroke-width="6" d="M106 58l28 28M134 58l-28 28"/>`};
 const env=()=>s.env,nombre=e=>e==LISTO?(env()?"En camino":"Listo para retirar"):{Pendiente:"Recibido"}[e]||e;
 function html(){const e=s.st,cs=(s.cols&&s.cols.length?s.cols:["#f5a9ad","#f6e7c1","#6b4028"]).slice(0,3),P=["Pendiente","Preparando",LISTO,"Entregado"],n=P.indexOf(e);
  return `<svg class="esc e${n}" viewBox="0 0 240 150" aria-hidden="true">${(e==LISTO?E[env()?"envio":"retiro"]:E[e]||E.Pendiente)(cs)}</svg>`+(s.vivo&&n>=0?`<ol class="linea" style="--n:${n}">${P.map((p,i)=>`<li class="${i<n||n==3?"ya":i==n?"hoy":""}"${i==n?' aria-current="step"':""}><i>${i<n||n==3?UI("si"):""}</i>${[ "Recibido","Preparando",env()?"En camino":"Listo","Entregado"][i]}</li>`).join("")}</ol>`:"")}
 const textos=()=>({Preparando:["Lo estamos preparando",s.ret?`Retirás a las ${s.ret} h.`:"Acá vas a ver cuando salga para tu casa."],[LISTO]:env()?["Va en camino",s.dir?`Sale para ${s.dir}.`:"Tu helado ya salió."]:["Ya está listo","Pasá a buscarlo por Antonio Mentruyt 1694, Banfield."],Entregado:["Entregado","Que lo disfrutes."],Cancelado:["Pedido cancelado","Si tenés dudas, escribinos por WhatsApp."]})[s.st]||null;
 async function preguntar(){if(DEMO)return DEMO.estado(s.id);
  const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);
  try{const r=await fetch(SUPABASE_URL+"/rest/v1/rpc/estado_pedido",{method:"POST",signal:c.signal,headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_id:s.id})});
   if(r.status==404)return undefined;if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(t)}}
 async function mirar(){clearTimeout(t);if(!s||document.hidden)return;const yo=s;let sigue=1;
  try{const r=await preguntar();if(s!==yo)return;
   if(r===undefined)sigue=0;// la base todavía no tiene el seguimiento
   else if(r===null){s=null;guarda();oye(null);return}
   else{const cambio=!s.vivo||r.status!=s.st||r.paid!=s.paid;Object.assign(s,{vivo:1,st:r.status,paid:r.paid});guarda();if(cambio)oye(s);if(FIN.includes(s.st))sigue=0}}catch(e){}
  if(sigue)t=setTimeout(mirar,DEMO?1500:20000)}
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)mirar()});
 return{get s(){return s},html,textos,nombre,mirar,escuchar(f){oye=f},fin:()=>s&&FIN.includes(s.st),
  empezar(x){s={st:"Pendiente",paid:false,vivo:0,t:Date.now(),...x};guarda();mirar()},
  soltar(){clearTimeout(t);s=null;guarda();oye(null)}}})();
