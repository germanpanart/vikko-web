// Fotos reales: en cada producto que tiene foto reemplaza al dibujo de la carta y al tocarla se ve grande;
// una foto asomada en el título de cada sección y una franja por familia al elegir los sabores.
// Las fotos van sin ninguna marca a la vista, ni la del proveedor ni la de Vikko (pedido de Germán, 27/12/2026).
// Los archivos están en /img/fotos: <id>.webp (grande) e <id>-m.webp (miniatura). Para sumar una, agregar su id acá.
const FOTOS=(()=>{
 const T=new Set("pa pc pg joy cuo bb bc max flow p750p b3 b5 alm besc bsui tri tfr tor tti tta tch".split(" "));
 const PLENA=new Set(["alm","besc","bsui","tri"]);// foto entera; las demás están recortadas, sin fondo
 const TAPA=["","bc","b5","besc","tfr"];// la que asoma en cada sección
 const src=(id,m)=>`/img/fotos/${id}${m?"-m":""}.webp`;
 // La ventana de la foto grande se arma recién la primera vez que se abre (la caja no la usa)
 let d,id,elegir;const $=s=>d.querySelector(s);
 const armar=()=>{d=document.createElement("dialog");d.id="dFoto";d.setAttribute("aria-labelledby","ftT");
 d.innerHTML=`<div class="dh"><h3 id="ftT"></h3><button class="x" aria-label="Cerrar">✕</button></div><div class="ftc"><img id="ftI" alt=""></div><div class="df"><button class="big" id="ftA"></button></div>`;
 document.body.append(d);
 $(".x").onclick=()=>d.close();d.onclick=e=>{if(e.target==d)d.close()};
 $("#ftA").onclick=()=>{d.close();elegir(id)}};
 return{
  // Lo que tiene foto muestra la foto, que se toca para verla grande; lo que no, sigue con su dibujo animado
  ico:(x,nombre,css)=>T.has(x)?`<button class="ico fto" style="${css}" data-foto="${x}" aria-label="Ver foto de ${nombre}"><img src="${src(x,1)}" width="96" height="96" loading="lazy" decoding="async" alt=""${PLENA.has(x)?' class="pl"':""}></button>`:`<span class="ico" style="${css}">${ICONO(x)}</span>`,
  // Para la caja: la foto chica, o el dibujo si no hay foto
  dib:x=>`<span class="dib">${T.has(x)?`<img src="${src(x,1)}" width="44" height="44" loading="lazy" decoding="async" alt=""${PLENA.has(x)?' class="pl"':""}>`:ICONO(x)}</span>`,
  tapa:n=>TAPA[n]?`<img class="tapa${PLENA.has(TAPA[n])?" pl":""}" src="${src(TAPA[n])}" loading="lazy" decoding="async" alt="">`:"",
  familia:n=>`<img src="/img/fotos/fam${n}.webp" width="756" height="280" loading="lazy" decoding="async" alt="">`,
  ver(it,no,tinte,alElegir){if(!d)armar();const x=id=it.id,im=$("#ftI");
   elegir=alElegir;$("#ftT").textContent=it.n+" · "+$p(it.p);im.src=src(x,1);im.alt="Foto de "+it.n;
   // primero la miniatura, que ya está cargada, y la grande apenas llega
   const g=new Image;g.onload=()=>{if(id==x)im.src=g.src};g.src=src(x);
   d.className=PLENA.has(x)?"pl":"";d.style.setProperty("--tin",tinte);
   $("#ftA").textContent=no?"Agotado":it.t?"Elegir gusto":"Agregar";$("#ftA").disabled=no;d.showModal()}
 }})();
