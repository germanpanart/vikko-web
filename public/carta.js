// Carta editable desde la caja. catalog.js trae los valores de arranque y la tabla
// "ajustes" de Supabase los pisa, así cambiar un precio no necesita publicar la web.
// Claves de "ajustes":
//   precio|<producto>          -> precio
//   off|p|<producto>           -> producto agotado
//   off|s|<sabor>              -> sabor agotado
//   off|v|<producto>|<opción>  -> opción agotada (palitos, potes...)
//   sabor|<nombre>             -> sabor agregado (valor: familia)
//   horario                    -> 7 días desde domingo, cada uno con turnos [desde, hasta] en minutos
//   margen                     -> {envio, retiro}: minutos antes del cierre en que se deja de tomar cada tipo de pedido
//   cli|<nombre>               -> primera, vuelve, tarjeta y repetir: {on, ...condiciones} (clientela.js)
//   pausa                      -> {hasta}: no se toman pedidos web hasta ese momento
const SAB_BASE=JSON.parse(JSON.stringify(SABORES));
CATALOGO.forEach(c=>c.items.forEach(i=>i.base=i.p));
// Horario y márgenes de la dueña (22/12/2026). Rigen hasta que se guarden otros desde la caja.
const HORARIO0=[[[840,0]],[[840,1410]],[[840,1410]],[[840,1410]],[[840,1410]],[[840,0]],[[840,0]]];
const MARGEN0={envio:15,retiro:5};
const CARTA={off:new Set(),horario:HORARIO0,margen:MARGEN0,pausa:0,nuevos:[],cli:{}};
let cartaTxt="";
// Devuelve true si algo cambió.
function aplicarCarta(filas){
 const txt=JSON.stringify([...filas].sort((a,b)=>a.key<b.key?-1:1));if(txt==cartaTxt)return false;cartaTxt=txt;
 const v=Object.fromEntries(filas.map(f=>[f.key,f.value]));
 CATALOGO.forEach(c=>c.items.forEach(i=>{const p=v["precio|"+i.id];i.p=Number.isInteger(p)&&p>0?p:i.base}));
 CARTA.off=new Set(Object.keys(v).filter(k=>k.startsWith("off|")).map(k=>k.slice(4)));
 for(const f in SAB_BASE)SABORES[f]=[...SAB_BASE[f]];
 CARTA.nuevos=[];
 for(const k in v)if(k.startsWith("sabor|")){const n=k.slice(6),f=v[k];if(SABORES[f]&&!SABORES[f].includes(n)){SABORES[f].push(n);CARTA.nuevos.push(n)}}
 CARTA.cli=Object.fromEntries(Object.keys(v).filter(k=>k.startsWith("cli|")).map(k=>[k.slice(4),v[k]]));
 CARTA.horario=Array.isArray(v.horario)&&v.horario.length==7?v.horario:HORARIO0;
 CARTA.margen={...MARGEN0,...v.margen};
 CARTA.pausa=v.pausa&&Date.parse(v.pausa.hasta)||0;
 return true}
async function traerCarta(){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);
 try{const r=await fetch(SUPABASE_URL+"/rest/v1/ajustes?select=key,value",{headers:{apikey:SUPABASE_KEY},cache:"no-store",signal:c.signal});
  if(!r.ok)throw new Error("ajustes "+r.status);return await r.json()}
 finally{clearTimeout(t)}}
// Horarios, siempre en hora de Argentina (UTC-3 todo el año)
const AR=108e5,DIA=864e5;
const DIAS=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
const inicioDia=ms=>Math.floor((ms-AR)/DIA)*DIA+AR;
const diaSem=ms=>new Date(ms-AR).getUTCDay();
const horaAR=ms=>new Date(ms-AR).toISOString().slice(11,16);
// Turnos que empiezan el día que arranca en d0. Si "hasta" es menor que "desde", cierra después de medianoche.
const turnos=d0=>(CARTA.horario[diaSem(d0)]||[]).map(([a,b])=>[d0+a*6e4,d0+(b<=a?b+1440:b)*6e4]).sort((x,y)=>x[0]-y[0]);
const turnoDe=ms=>{const d=inicioDia(ms);return[...turnos(d-DIA),...turnos(d)].find(([a,b])=>ms>=a&&ms<b)};
const enHorario=ms=>!!turnoDe(ms);
const enPausa=ms=>ms<CARTA.pausa;
// Se toman pedidos de este tipo ("envio" o "retiro") hasta unos minutos antes del cierre
const limite=(ms,tipo)=>{const t=turnoDe(ms);return t?t[1]-CARTA.margen[tipo]*6e4:0};
const toma=(ms,tipo)=>!enPausa(ms)&&ms<limite(ms,tipo);
const abierto=ms=>toma(ms,"envio")||toma(ms,"retiro");
function proximaApertura(ms){const m=Math.max(ms,CARTA.pausa);if(m>ms&&enHorario(m))return m;
 for(let i=0,d=inicioDia(m);i<8;i++,d+=DIA)for(const[a]of turnos(d))if(a>=m)return a;return null}
function cuandoAbre(ms){const p=proximaApertura(ms);if(!p)return"";const n=Math.round((inicioDia(p)-inicioDia(ms))/DIA);
 return(n==0?"hoy":n==1?"mañana":"el "+DIAS[diaSem(p)].toLowerCase())+" a las "+horaAR(p)+" h"}
// Horario resumido, juntando días seguidos iguales: [["Lunes a jueves","14:00 a 23:30"],...]
function resumenHorario(){const g=[];for(const d of[1,2,3,4,5,6,0]){const t=CARTA.horario[d].map(r=>r.map(m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")).join(" a ")).join(" y ")||"Cerrado";
  const u=g[g.length-1];if(u&&u[1]==t)u[2]=d;else g.push([d,t,d])}
 return g.map(([a,t,b])=>[a==b?DIAS[a]:DIAS[a]+" a "+DIAS[b].toLowerCase(),t])}
