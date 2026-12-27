// Reglas del tablero de pedidos de la caja: columnas, tiempos y textos. El dibujo está en caja.html y tablero.css.
const TAB=(()=>{
 // Minutos desde que entró un envío para pintarlo de amarillo y de rojo.
 // En los retiros manda la hora que eligió el cliente: amarillo cuando faltan estos minutos, rojo cuando ya pasó.
 const ENVIO=[20,40],RETIRO=10,LISTO="Listo / En camino",M=6e4;
 const COLS=[["Pendiente","Por preparar","No hay pedidos esperando."],["Preparando","Preparando","Nada en preparación."],[LISTO,"Listos y en camino","Nada para entregar."]];
 const envio=d=>/^Envío/i.test(d.delivery||""),fin=d=>d.status=="Entregado"||d.status=="Cancelado";
 const col=d=>COLS.some(c=>c[0]==d.status)?d.status:"Pendiente";
 // Hora prometida de un retiro. Si es menor que la del pedido, es pasada la medianoche.
 const prometida=d=>{const m=!envio(d)&&/(\d\d):(\d\d)/.exec(d.delivery||"");if(!m)return 0;let t=inicioDia(d.createdAt)+(+m[1]*60+ +m[2])*M;if(t<d.createdAt-5*M)t+=DIA;return t};
 const vence=d=>prometida(d)||d.createdAt+ENVIO[1]*M;
 const dura=m=>m<60?m+" min":Math.floor(m/60)+" h "+(m%60?m%60+" min":"");
 function tiempo(d,a){const p=prometida(d);
  if(p){const f=Math.round((p-a)/M);if(d.status==LISTO)return{t:f<0?"Hace "+dura(-f):"En "+dura(f),c:""};return f<0?{t:"Tarde "+dura(-f),c:"rojo"}:{t:"En "+dura(f),c:f<=RETIRO?"ama":""}}
  const m=Math.max(0,Math.floor((a-d.createdAt)/M));return{t:dura(m),c:m>=ENVIO[1]?"rojo":m>=ENVIO[0]?"ama":""}}
 const hora=d=>{const p=prometida(d);return p?horaAR(p)+" h":"en el local"};
 const sigue=d=>({Pendiente:"Preparando",Preparando:LISTO})[col(d)]||"Entregado";
 const boton=d=>({Preparando:"Empezar a preparar",[LISTO]:envio(d)?"Sale a domicilio":"Listo para retirar",Entregado:d.paid?"Entregado":"Entregado y cobrado"})[sigue(d)];
 const nombre=(d,e)=>e==LISTO?(envio(d)?"en camino":"listo para retirar"):e.toLowerCase();
 // "Pistacchio, Limón" con el color de cada sabor. Si algo no es un sabor conocido, queda el texto tal cual.
 const gustos=(t,esc)=>{const l=t.split(", ");return l.every(x=>COLOR[x])?l.map(x=>`<span class="gu"><i style="background:${colorDe(x)[0]}"></i>${esc(x)}</span>`).join(""):esc(t)};
 // Ventas por hora. Siempre de 14 a 23, para que el gráfico ocupe todo el ancho y los días se comparen; se estira si hubo ventas antes
 function horas(l){if(!l.length)return`<p class="note">Sin ventas.</p>`;
  const h={};l.forEach(d=>{const k=Math.floor((d.createdAt-inicioDia(d.createdAt))/36e5);h[k]=(h[k]||0)+(+d.total||0)});
  const ks=Object.keys(h).map(Number),a=Math.min(14,...ks),b=23,mx=Math.max(...Object.values(h),1);let pico=ks.reduce((x,y)=>h[y]>h[x]?y:x),o="";
  for(let i=a;i<=b;i++)o+=`<div class="${i==pico?"pico":""}" title="${i} h: ${$m(h[i]||0)}"><span>${i==pico?$m(h[i]):""}</span><i class="${h[i]?"":"cero"}" style="--h:${((h[i]||0)/mx).toFixed(3)}"></i><small>${i}</small></div>`;
  return`<div class="horas" role="img" aria-label="Hora con más ventas: ${pico} h, ${$m(h[pico])}">${o}</div>`}
 return{COLS,envio,fin,col,vence,tiempo,hora,sigue,boton,nombre,gustos,horas}})();
