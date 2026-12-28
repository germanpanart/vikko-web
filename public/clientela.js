// Clientes que vuelven: repetir el último pedido, cupones y tarjeta de kilos.
// MUESTRA: por ahora solo funciona con ?muestra (DEMO), con clientes y beneficios inventados. No usa la base.
// Los números de REGLA son un ejemplo: los define la dueña.
const REGLA={meta:5,premio:"1/4 kg",porDia:10};
const CLI=(()=>{
 const KG={"1 kg":1,"1/2 kg":.5,"1/4 kg":.25};
 const kilos=items=>(items||[]).reduce((a,i)=>a+(KG[i.n]||0)*(+i.q||0),0);
 // 3.75 -> "3 3/4"
 const kg=n=>{const e=Math.floor(n),f={25:"1/4",50:"1/2",75:"3/4"}[Math.round((n-e)*100)]||"";return(e||!f?e:"")+(e&&f?" ":"")+f};
 const fecha=d=>d.slice(8,10).replace(/^0/,"")+"/"+d.slice(5,7).replace(/^0/,"");
 const beneficio=c=>c.tipo=="pct"?c.valor+"% de descuento":$m(c.valor)+" de descuento";
 // Devuelve {desc} o {mal}. base = lo que cuesta el pedido sin contar la promo del día
 function cupon(c,base,hoy){
  if(!c||!c.activo)return{mal:"Ese cupón no existe. Fijate si está bien escrito."};
  if(c.vence<hoy)return{mal:`Ese cupón venció el ${fecha(c.vence)}.`};
  if(c.tope&&c.usos>=c.tope)return{mal:"Ese cupón ya se usó todas las veces que se podía."};
  if(!base)return{mal:"El cupón no se suma a la promo del día."};
  if(c.min&&base<c.min)return{mal:`Vale en pedidos desde ${$m(c.min)}. Te faltan ${$m(c.min-base)}.`};
  return{desc:Math.min(base,c.tipo=="pct"?Math.round(base*c.valor/100):c.valor)}}
 // Un pote de 1 kg que se llena de abajo hacia arriba
 const COL=["#f5a9ad","#c98a4b","#b9c97a","#f4d27c","#6b4028"];
 const pote=(lleno,i)=>{const y=33-19*lleno,id="pt"+Math.random().toString(36).slice(2,8);return`<svg viewBox="0 0 40 40" aria-hidden="true"><clipPath id="${id}"><path d="M7 14h26l-3 18a3 3 0 0 1-3 2.5H13A3 3 0 0 1 10 32z"/></clipPath><path d="M7 14h26l-3 18a3 3 0 0 1-3 2.5H13A3 3 0 0 1 10 32z" fill="#fffdf4"/>${lleno?`<g clip-path="url(#${id})"><path d="M0 ${y}q5-3 10 0t10 0 10 0 10 0V40H0z" fill="${COL[i%5]}"/></g>`:""}<path class="t" d="M7 14h26l-3 18a3 3 0 0 1-3 2.5H13A3 3 0 0 1 10 32z"/><path class="t" fill="${lleno==1?"#d9a766":"#fffdf4"}" d="M5 9.5h30V14H5z"/></svg>`};
 const regalo=si=>`<svg viewBox="0 0 40 40" class="rg${si?" si":""}" aria-hidden="true"><path class="t" fill="${si?"#cf5a6a":"#fffdf4"}" d="M8 19h24v15H8z"/><path class="t" fill="${si?"#f5a9ad":"#fffdf4"}" d="M5 12h30v7H5z"/><path class="t" d="M20 12v22M20 12c-8 0-9-7-4.5-7 3 0 4.5 7 4.5 7zm0 0c8 0 9-7 4.5-7-3 0-4.5 7-4.5 7z"/></svg>`;
 const sellos=(n,listo)=>`<div class="sellos" role="img" aria-label="${kg(n)} de ${REGLA.meta} kilos">${Array.from({length:REGLA.meta},(_,i)=>pote(Math.max(0,Math.min(1,(listo?REGLA.meta:n)-i)),i)).join("")}${regalo(listo)}</div>`;
 // Kilos comprados y pagados menos los que ya se canjearon
 const estado=c=>{const t=c.kg+c.nuevos,ganados=Math.floor(t/REGLA.meta)-c.premios;return{total:t,listo:ganados>0,lleva:ganados>0?REGLA.meta:t-Math.floor(t/REGLA.meta)*REGLA.meta}};
 return{kilos,kg,fecha,beneficio,cupon,sellos,estado}})();
