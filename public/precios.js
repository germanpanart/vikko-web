// Compara un pedido de la web con la carta. La base revisa la suma y los descuentos (supabase/clientela.sql),
// pero no conoce los precios de la carta: eso se mira acá, en la caja, y se muestra como "Revisar".
const PRECIOS=(()=>{
 const lista=()=>CATALOGO.flatMap(c=>c.items);
 // promos: las del día del pedido, o null si no se pudieron leer (entonces no se juzgan)
 function revisar(o,promos){if(o.origin!="Web")return"";const mal=[],env=/^Envío/.test(o.delivery||"");
  for(const i of Array.isArray(o.items)?o.items:[]){const n=String(i?.n??""),q=i?.q,sub=i?.sub;
   if(i?.b=="premio"){if(sub!==0||n!=CLI.cfg("tarjeta").premio+" de regalo")mal.push(`“${n}” no es el regalo de la tarjeta.`);continue}
   if(i?.b){if(!(sub<=0)||n!=CLI.TITULO[i.b])mal.push(`“${n}” no es un descuento de la caja.`);continue}
   if(sub<0)continue;// descuento sin origen: ya lo marca la base
   if(!Number.isInteger(q)||q<1||!Number.isFinite(sub)){mal.push(`“${n}” tiene una cantidad o un precio que no se entiende.`);continue}
   let ok;
   if(n.startsWith("PROMO · ")){if(!promos)continue;const l=promos.filter(p=>"PROMO · "+p.title==n);
    ok=l.flatMap(p=>[+p.price||0,...(env?(p.items||[]).filter(x=>x.id=="envio").map(x=>+x.p||0):[])]);
    if(!l.length){mal.push(`“${n}” no es una promo de ese día.`);continue}}
   else{const p=lista().find(x=>x.n==n);if(!p){mal.push(`“${n}” no está en la carta.`);continue}ok=[p.p]}
   if(!ok.some(p=>p*q==sub))mal.push(`${q} × ${n}: el pedido dice ${$m(sub)} y corresponde ${$m(ok[0]*q)}.`)}
  return mal.length?mal.join(" ")+" Si cambiaste el precio después del pedido, está bien.":""}
 const conPromo=o=>(Array.isArray(o.items)?o.items:[]).some(i=>String(i?.n??"").startsWith("PROMO · "));
 return{revisar,conPromo}})();
