// Vista previa con ?muestra al final del link, en las dos páginas. No toca la base ni manda nada.
// Los pedidos de ejemplo viven en este navegador: lo que se pide en la página de clientes aparece en la caja de muestra, y al revés.
const DEMO=(()=>{if(!new URLSearchParams(location.search).has("muestra"))return null;
 const K="vk_demo4",H=36e5,uid=()=>"demo-"+Math.random().toString(36).slice(2),hora=t=>new Date(t-108e5).toISOString().slice(11,16),dia=t=>new Date(t-108e5).toISOString().slice(0,10);
 const oyen=[];let d=null;
 function semilla(){const t=Date.now(),o=(min,x)=>({id:uid(),created_at:new Date(t-min*6e4).toISOString(),day:dia(t),origin:"Web",status:"Pendiente",paid:false,pay:"Transferencia",phone:"11 5555 0000",code:"VK-"+Math.random().toString(36).slice(2,6).toUpperCase(),...x});
  const it=(q,n,sub,d="")=>({q,n,d,sub}),tot=x=>({...x,total:x.items.reduce((a,i)=>a+i.sub,0)}),ret=m=>`Retiro en el local · en 30 min (≈ ${hora(t+m*6e4)} h)`,env="Envío a domicilio";
  // Clientes, cupones y beneficios inventados. kg = kilos comprados antes de hoy; premios = regalos ya entregados.
  const mas=n=>dia(t+n*864e5),cu=(code,nombre,valor,min,vence,tope,usos)=>({id:uid(),code,nombre,tipo:"pct",valor,min,vence:mas(vence),tope,usos,activo:true}),
   cl=(name,tel,kg,premios,hace,pedidos,suele,gusto,acepta=true)=>({id:uid(),name,phone:"11 5555 "+tel,kg,premios,ultimo:mas(-hace),pedidos,suele,gusto,acepta,escrito:null});
  return{t,cupones:[cu("PRIMERA","Primer pedido",10,10000,30,100,23),cu("VUELVE","Para quien no volvió",15,0,7,40,6)],
   clientes:[cl("Julieta","0101",4,0,12,5,"1 kg","Pistacchio"),cl("Ramiro","0102",5.25,0,3,9,"1/2 kg","Tramontana"),cl("Belén","0103",8.5,1,6,11,"1 kg","Chocolate"),cl("Nicolás","0104",1.5,0,9,3,"1/2 kg","Limón"),
    cl("Paula","0105",3.5,0,41,6,"1/2 kg","Sambayón"),cl("Hernán","0106",7,1,37,8,"1 kg","Dulce de leche granizado"),cl("Micaela","0107",.75,0,52,3,"1/4 kg","Frambuesa"),cl("Diego","0108",2,0,73,2,"1 kg","Americana"),cl("Rocío","0109",1,0,48,2,"1/2 kg","Oreo",false),cl("Ezequiel","0110",.5,0,64,1,"1/2 kg","Chocotorta",false)],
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
  select:()=>p,order:()=>p,limit:()=>p,insert:v=>(op="insert",val=v,p),update:v=>(op="update",val=v,p),upsert:v=>(op="upsert",val=v,p),delete:()=>(op="delete",p),
  eq:(k,v)=>(fs.push(r=>r[k]===v),p),not:(k,_,v)=>(fs.push(r=>!v.includes(r[k])),p),
  then(f,g){lee();const l=d[t]=d[t]||[],si=r=>fs.every(x=>x(r));let data=null;
   if(op=="select")data=l.filter(si).sort((a,b)=>a.created_at<b.created_at?1:-1).map(r=>({...r}));
   else if(op=="insert")l.push({id:uid(),created_at:new Date().toISOString(),day:dia(Date.now()),...val});
   else if(op=="update")l.filter(si).forEach(r=>Object.assign(r,val));
   else if(op=="upsert")val.forEach(v=>{const r=l.find(x=>x.key==v.key);r?r.value=v.value:l.push({...v})});
   else d[t]=l.filter(r=>!si(r));
   if(op!="select")guarda();return Promise.resolve({data,error:null}).then(f,g)}};return p}
 const cliente={from:tabla,rpc:async()=>({data:true}),removeChannel(){},channel:()=>{const c={on:(_,__,f)=>(oyen.push(f),c),subscribe:f=>(f("SUBSCRIBED"),c)};return c},
  auth:{onAuthStateChange:f=>setTimeout(()=>f("INITIAL_SESSION",{user:{email:"muestra"}}),0),signOut(){location.search=""},signInWithPassword:async()=>({error:null})}};
 // En la muestra, los links a teléfonos y a WhatsApp no salen a ningún lado
 addEventListener("click",e=>{if(e.target.closest?.('a[href^="tel:"],a[href*="wa.me"]'))e.preventDefault()},true);
 const PASOS=["Pendiente","Preparando","Listo / En camino","Entregado"];
 return{cliente,ajustes:()=>lee().ajustes,
  cupon:c=>lee().cupones.find(x=>x.code==c),
  // Cliente con los kilos de hoy: cuentan recién cuando el pedido está entregado y cobrado
  clientes(){lee();return d.clientes.map(c=>({...c,nuevos:d.orders.filter(o=>o.phone==c.phone&&o.status=="Entregado"&&o.paid).reduce((a,o)=>a+CLI.kilos(o.items),0)}))},
  pedir(o){lee();const cu=(o.items||[]).map(i=>/^Descuento: (.+)/.exec(i.n)?.[1]).find(Boolean),q=cu&&d.cupones.find(x=>x.nombre==cu);if(q)q.usos++;
   const c=d.clientes.find(c=>c.phone==o.phone);if(c&&(o.items||[]).some(i=>i.gratis))c.premios++;const n={created_at:new Date().toISOString(),day:dia(Date.now()),status:"Pendiente",paid:false,...o};d.orders.push(n);guarda()},
  estado(id){const o=lee().orders.find(o=>o.id==id);return o?{status:o.status,paid:o.paid}:null},
  avanza(id){lee();const o=d.orders.find(o=>o.id==id);if(o){o.status=PASOS[Math.min(3,PASOS.indexOf(o.status)+1)];if(o.status!="Pendiente")o.paid=true;guarda()}}}})();
