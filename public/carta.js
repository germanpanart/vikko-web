// Carta editable desde la caja. catalog.js trae los valores de arranque y la tabla
// "ajustes" de Supabase los pisa, así cambiar un precio no necesita publicar la web.
// Claves de "ajustes":
//   precio|<producto>          -> precio
//   off|p|<producto>           -> producto agotado
//   off|s|<sabor>              -> sabor agotado
//   off|v|<producto>|<opción>  -> opción agotada (palitos, potes...)
//   sabor|<nombre>             -> sabor agregado (valor: familia)
//   horario                    -> 7 días desde domingo, cada uno con turnos [desde, hasta] en minutos
//   pausa                      -> {hasta}: no se toman pedidos web hasta ese momento
const SAB_BASE=JSON.parse(JSON.stringify(SABORES));
CATALOGO.forEach(c=>c.items.forEach(i=>i.base=i.p));
const CARTA={off:new Set(),horario:null,pausa:0,nuevos:[]};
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
 CARTA.horario=Array.isArray(v.horario)&&v.horario.length==7?v.horario:null;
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
function enHorario(ms){if(!CARTA.horario)return true;const d=inicioDia(ms);return[...turnos(d-DIA),...turnos(d)].some(([a,b])=>ms>=a&&ms<b)}
const enPausa=ms=>ms<CARTA.pausa;
const abierto=ms=>!enPausa(ms)&&enHorario(ms);
function proximaApertura(ms){if(!CARTA.horario)return null;const m=Math.max(ms,CARTA.pausa);if(m>ms&&enHorario(m))return m;
 for(let i=0,d=inicioDia(m);i<8;i++,d+=DIA)for(const[a]of turnos(d))if(a>=m)return a;return null}
function cuandoAbre(ms){const p=proximaApertura(ms);if(!p)return"";const n=Math.round((inicioDia(p)-inicioDia(ms))/DIA);
 return(n==0?"hoy":n==1?"mañana":"el "+DIAS[diaSem(p)].toLowerCase())+" a las "+horaAR(p)+" h"}
