// Fotos reales como acompañamiento de los dibujos: un botoncito redondo en cada producto que abre la foto grande,
// una foto asomada en el título de cada sección y una franja por familia al elegir los sabores.
// Los archivos están en /img/fotos: <id>.webp (grande) e <id>-m.webp (miniatura). Para sumar una, agregar su id acá.
const FOTOS=(()=>{
 const T=new Set("pa pc pg joy cuo bb bc max flow p750p b3 b5 alm besc bsui tri tfr tor tti tta tch".split(" "));
 const PLENA=new Set(["alm","besc","bsui","tri"]);// foto entera; las demás están recortadas, sin fondo
 const MARCA=new Set(["p750p","b3","b5",...PLENA]);// ya traen el logo puesto en la foto
 const TAPA=["","bc","b5","besc","tfr"];// la que asoma en cada sección
 const src=(id,m)=>`/img/fotos/${id}${m?"-m":""}.webp`;
 const d=document.createElement("dialog");d.id="dFoto";d.setAttribute("aria-labelledby","ftT");
 d.innerHTML=`<div class="dh"><h3 id="ftT"></h3><button class="x" aria-label="Cerrar">✕</button></div><div class="ftc"><img id="ftI" alt=""><span class="ftl" aria-hidden="true"></span></div><div class="df"><button class="big" id="ftA"></button></div>`;
 document.body.append(d);
 const $=s=>d.querySelector(s);let id,elegir;
 $(".x").onclick=()=>d.close();d.onclick=e=>{if(e.target==d)d.close()};
 $("#ftA").onclick=()=>{d.close();elegir(id)};
 return{
  boton:(x,nombre)=>T.has(x)?`<button class="fto" data-foto="${x}" aria-label="Ver foto de ${nombre}"><img src="${src(x,1)}" width="48" height="48" loading="lazy" decoding="async" alt=""${PLENA.has(x)?' class="pl"':""}></button>`:"",
  tapa:n=>TAPA[n]?`<img class="tapa${PLENA.has(TAPA[n])?" pl":""}" src="${src(TAPA[n])}" loading="lazy" decoding="async" alt="">`:"",
  familia:n=>`<img src="/img/fotos/fam${n}.webp" width="756" height="280" loading="lazy" decoding="async" alt="">`,
  ver(it,no,tinte,alElegir){const x=id=it.id,im=$("#ftI");
   elegir=alElegir;$("#ftT").textContent=it.n+" · "+$p(it.p);im.src=src(x,1);im.alt="Foto de "+it.n;
   // primero la miniatura, que ya está cargada, y la grande apenas llega
   const g=new Image;g.onload=()=>{if(id==x)im.src=g.src};g.src=src(x);
   d.className=(PLENA.has(x)?"pl":"")+(MARCA.has(x)?" mar":"");d.style.setProperty("--tin",tinte);
   $("#ftA").textContent=no?"Agotado":it.t?"Elegir gusto":"Agregar";$("#ftA").disabled=no;d.showModal()}
 }})();
