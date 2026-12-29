// Vista previa con ?muestra al final del link, en las dos páginas. No toca la base ni manda nada.
// Los pedidos de ejemplo viven en este navegador: lo que se pide en la página de clientes aparece en la caja de muestra, y al revés.
const DEMO=(()=>{if(!new URLSearchParams(location.search).has("muestra"))return null;
 const K="vk_demo5",H=36e5,uid=()=>"demo-"+Math.random().toString(36).slice(2),hora=t=>new Date(t-108e5).toISOString().slice(11,16),dia=t=>new Date(t-108e5).toISOString().slice(0,10);
 const oyen=[];let d=null;
 function semilla(){const t=Date.now(),o=(min,x)=>({id:uid(),created_at:new Date(t-min*6e4).toISOString(),day:dia(t),origin:"Web",status:"Pendiente",paid:false,pay:"Transferencia",phone:"11 5555 0000",code:"VK-"+Math.random().toString(36).slice(2,6).toUpperCase(),...x});
  const it=(q,n,sub,d="")=>({q,n,d,sub}),tot=x=>({...x,total:x.items.reduce((a,i)=>a+i.sub,0)}),ret=m=>`Retiro en el local · en 30 min (≈ ${hora(t+m*6e4)} h)`,env="Envío a domicilio";
  // Clientes inventados. b = lo que compraron antes de hoy
  const cl=(nombre,n,kg,hace,pedidos,suele,gusto,acepta=true)=>({tel:"115555"+n,nombre,acepta,escrito:null,kg_extra:0,premios:0,b:{kg,hace,pedidos,suele,gusto}});
  return{t,clientes:[cl("Julieta","0101",4,4,5,"1 kg","Pistacchio"),cl("Ramiro","0102",5.25,3,9,"1/2 kg","Tramontana"),cl("Belén","0103",3.5,6,11,"1 kg","Chocolate"),cl("Nicolás","0104",1.5,9,3,"1/2 kg","Limón"),
    cl("Paula","0105",3.5,41,6,"1/2 kg","Sambayón"),cl("Hernán","0106",2,12,8,"1 kg","Dulce de leche granizado"),cl("Micaela","0107",.75,17,3,"1/4 kg","Frambuesa"),cl("Diego","0108",2,26,2,"1 kg","Americana"),cl("Rocío","0109",1,15,2,"1/2 kg","Oreo",false),cl("Ezequiel","0110",.5,33,1,"1/2 kg","Chocotorta",false)],
   ajustes:[],promos:[],orders:[
   o(3,tot({name:"Lucía F.",delivery:env,address:"Calle de ejemplo 1250, 2° B",note:"Tocar timbre dos veces",items:[it(1,"1 kg",18000,"Pistacchio, Frambuesa, Dulce de leche granizado, Choco Dubai"),it(2,"Cuore",3800,"Negro")]})),
   o(9,tot({name:"Martín",delivery:ret(8),paid:true,items:[it(1,"1/2 kg",10000,"Tramontana, Limón, Chocolate")]})),
   o(24,tot({name:"Sofía R.",delivery:env,address:"Calle de ejemplo 480",paid:true,status:"Preparando",items:[it(1,"1/4 kg",6000,"Sambayón, Menta granizada"),it(1,"Bombón suizo",2700)]})),
   o(33,tot({name:"Joaquín",delivery:ret(-4),status:"Preparando",note:"Sin cucharitas",items:[it(1,"Torta Oreo",27000)]})),
   o(46,tot({name:"Camila",delivery:env,address:"Calle de ejemplo 77, timbre 3",paid:true,status:"Listo / En camino",items:[it(1,"1 kg",18000,"Americana, Chocotorta, Frutilla a la crema, Oreo")]})),
   ...[[62,"Efectivo",[it(2,"Cono doble",7000)]],[95,"Mercado Pago",[it(1,"Cucurucho",5000),it(1,"Vaso chico",3200)]],[130,"Efectivo",[it(1,"1/2 kg",10000)]],[170,"Débito/Crédito",[it(3,"Palito crema",3300)]]].map(([m,pay,items])=>o(m,tot({origin:"Mostrador",name:"",code:null,phone:null,pay,items,status:"Entregado",paid:true})))]}}
 const lee=()=>{try{d=JSON.parse(localStorage.getItem(K))}catch(e){}if(!d||Date.now()-d.t>6*H){d=semilla();guarda()}return d};
 const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}};
 const avisa=p=>oyen.forEach(f=>setTimeout(()=>f(p),0));
 addEventListener("storage",e=>{if(e.key!=K)return;const antes=new Set((d?.orders||[]).map(o=>o.id));lee();const n=d.orders.find(o=>!antes.has(o.id));avisa(n?{eventType:"INSERT",new:n}:{eventType:"UPDATE",new:{}})});
 lee();
 // Imita lo que la caja usa de la librería de Supabase
 function tabla(t){let op="select",val,una=0;const fs=[],p={
  select:()=>p,order:()=>p,limit:()=>p,insert:v=>(op="insert",val=v,p),update:v=>(op="update",val=v,p),upsert:v=>(op="upsert",val=[].concat(v),p),delete:()=>(op="delete",p),
  eq:(k,v)=>(fs.push(r=>r[k]===v),p),like:(k,v)=>(fs.push(r=>(r[k]||"").startsWith(v.slice(0,-1))),p),not:(k,_,v)=>(fs.push(r=>!v.includes(r[k])),p),
  then(f,g){lee();const l=d[t]=d[t]||[],si=r=>fs.every(x=>x(r));let data=null;
   if(op=="select")data=l.filter(si).sort((a,b)=>a.created_at<b.created_at?1:-1).map(r=>({...r}));
   else if(op=="insert")l.push({id:uid(),created_at:new Date().toISOString(),day:dia(Date.now()),...val});
   else if(op=="update")l.filter(si).forEach(r=>Object.assign(r,val));
   else if(op=="upsert")val.forEach(v=>{const k=v.key?"key":"tel",r=l.find(x=>x[k]==v[k]);r?Object.assign(r,v):l.push({acepta:false,escrito:null,kg_extra:0,premios:0,b:{kg:0,hace:0,pedidos:0},...v})});
   else d[t]=l.filter(r=>!si(r));
   if(op!="select")guarda();return Promise.resolve({data,error:null}).then(f,g)}};return p}
 // Lo mismo que supabase/clientela.sql, sobre los datos inventados
 const tel=t=>{const n=String(t||"").replace(/\D/g,"");return n.length>=8?("11"+n).slice(-10):null},aj=k=>{const v=d.ajustes.find(a=>a.key=="cli|"+k)?.value;return v&&v.on?v:null},usa=(o,b)=>o.status!="Cancelado"&&(o.items||[]).some(i=>i.b==b);
 const tarj=t=>{const c=d.clientes.find(c=>c.tel==t),o=d.orders.filter(o=>tel(o.phone)==t),v=aj("tarjeta")||{meta:5},kg=(c?c.b.kg+c.kg_extra:0)+o.filter(o=>o.paid&&o.status=="Entregado").reduce((a,o)=>a+CLI.kilos(o.items),0);return{kg,libres:Math.max(0,Math.floor(kg/v.meta)-(c?.premios||0)-o.filter(o=>usa(o,"premio")).length)}};
 const RPC={is_staff:()=>true,
  revisar_beneficio({p_que:q,p_tel,p_base}){const t=tel(p_tel),c=aj(q=="premio"?"tarjeta":q),cl=d.clientes.find(c=>c.tel==t),o=d.orders.filter(o=>tel(o.phone)==t&&o.status!="Cancelado");
   if(!c)return"apagado";if(q=="premio")return tarj(t).libres?null:"no";
   if(q=="primera")return c.hasta<CLI.hoy()?"termino":d.orders.filter(o=>usa(o,q)).length>=c.tope?"tope":p_base!=null&&p_base<c.min?"min":t&&(o.length||cl?.b.pedidos)?"ya":null;
   return!t?null:!cl?.escrito?"no":o.some(o=>usa(o,q))?"ya":null},
  mi_tarjeta({p_ids}){const o=d.orders.find(o=>p_ids.includes(o.id)&&o.paid&&o.status=="Entregado"),t=p_ids.includes("demo-julieta")?"1155550101":o&&tel(o.phone);return t&&aj("tarjeta")?tarj(t):null},
  clientes_resumen(){const ts=new Set([...d.clientes.map(c=>c.tel),...d.orders.filter(o=>o.phone&&o.phone!="11 5555 0000").map(o=>tel(o.phone))]);
   return{usos:{primera:d.orders.filter(o=>usa(o,"primera")).length},clientes:[...ts].filter(Boolean).map(t=>{const c=d.clientes.find(c=>c.tel==t)||{b:{pedidos:0}},o=d.orders.filter(o=>tel(o.phone)==t&&o.status!="Cancelado");
    return{tel:t,nombre:o[0]?.name||c.nombre,phone:t.replace(/(..)(....)(....)/,"$1 $2 $3"),pedidos:c.b.pedidos+o.length,ultimo:o.length?CLI.hoy():c.b.pedidos?CLI.mas(-c.b.hace):null,suele:c.b.suele||o[0]?.items[0]?.n,gusto:c.b.gusto,acepta:!!c.acepta,escrito:c.escrito||null,kg_extra:c.kg_extra||0,premios:c.premios||0,tarjeta:tarj(t)}})}}};
 const rpc=async(f,a)=>{lee();return RPC[f](a||{})};
 const cliente={from:tabla,rpc:async(f,a)=>({data:await rpc(f,a),error:null}),removeChannel(){},channel:()=>{const c={on:(_,__,f)=>(oyen.push(f),c),subscribe:f=>(f("SUBSCRIBED"),c)};return c},
  auth:{onAuthStateChange:f=>setTimeout(()=>f("INITIAL_SESSION",{user:{email:"muestra"}}),0),signOut(){location.search=""},signInWithPassword:async()=>({error:null})}};
 // En la muestra, los links a teléfonos y a WhatsApp no salen a ningún lado
 addEventListener("click",e=>{if(e.target.closest?.('a[href^="tel:"],a[href*="wa.me"]'))e.preventDefault()},true);
 const PASOS=["Pendiente","Preparando","Listo / En camino","Entregado"];
 return{cliente,rpc,ajustes:()=>lee().ajustes,
  pedir(o){lee();const n={created_at:new Date().toISOString(),day:dia(Date.now()),status:"Pendiente",paid:false,...o};d.orders.push(n);
   if(o.promos){const c=d.clientes.find(c=>c.tel==tel(o.phone));c?c.acepta=true:d.clientes.push({tel:tel(o.phone),nombre:o.name,acepta:true,escrito:null,kg_extra:0,premios:0,b:{kg:0,hace:0,pedidos:0}})}guarda()},
  estado(id){const o=lee().orders.find(o=>o.id==id);return o?{status:o.status,paid:o.paid}:null},
  avanza(id){lee();const o=d.orders.find(o=>o.id==id);if(o){o.status=PASOS[Math.min(3,PASOS.indexOf(o.status)+1)];if(o.status!="Pendiente")o.paid=true;guarda()}}}})();
