// Efectos de la página de clientes: portada con stickers, vaso que se arma con los sabores y vuelo al pedido.
// Todo es adorno: si algo de esto falla, pedir sigue funcionando igual.
const QUIETO=matchMedia("(prefers-reduced-motion: reduce)").matches;

// Color de cada sabor y, si lleva, de sus trocitos. Un sabor nuevo toma el color de su familia.
const COLOR_FAM={"Dulces de leche":["#c98a4b"],"Chocolates":["#6b4028"],"Cremas":["#f6e7c1"],"Frutales a la crema":["#f3b9b4"],"Naturales al agua":["#f5d76a"]};
const COLOR={"Dulce de leche":["#c98a4b"],"Dulce de leche c/ nueces":["#c98a4b","#7d5230"],"Dulce de leche granizado":["#c98a4b","#4a2b1a"],"Dulce de leche Kirschen":["#c98a4b","#a3283a"],"Súper dulce de leche":["#b06f33","#e6b877"],"Dulce de leche c/ merengue":["#c98a4b","#fffaf0"],
"Chocolate":["#6b4028"],"Choco amargo":["#3f2417"],"Choco c/ almendras":["#6b4028","#e8c48f"],"Choco blanco dulce":["#f5e6c4","#c98a4b"],"Choco Dubai":["#6b4028","#a9bf5a"],"Choco Ferrero Rocher":["#7a4a2b","#d9a766"],"Choco suizo":["#8a5a3a","#c98a4b"],"Chocolate blanco c/ tofi":["#f5e6c4","#b9742f"],"Chocolate marroc":["#94623c","#f0d9b0"],"Chocolate Kirschen":["#6b4028","#b32d42"],
"Americana":["#fbf3dc"],"Americana Reyna":["#fbf3dc","#c98a4b"],"Alfajor blanco c/ dulce de leche":["#f7ead0","#c98a4b"],"Alfajor rastafari":["#e9cf9d","#5a3522"],"Cheesecake c/ maracuyá":["#f9e6ad","#f0a020"],"Chocotorta":["#a8713f","#3f2417"],"Crema de almendras":["#f3dfb9","#b98046"],"Crema del cielo":["#a9d6ec"],"Crema arco iris":["#f6c5d6","#7cc5e0"],"Crema Oreo c/ dulce de leche":["#ece4d6","#33261f"],"Oreo":["#e9e4dc","#2c2320"],"Flan c/ dulce de leche":["#f0c869","#b06f33"],"Frutos del bosque":["#a8578c","#5b2a57"],"Granizado":["#fbf3dc","#4a2b1a"],"Mantecol c/ dulce de leche":["#d9b27a","#a86a34"],"Mascarpone c/ frutos del bosque":["#f7ecdc","#8b3a72"],"Menta granizada":["#b4e0c4","#3f2a1c"],"Pistacchio":["#b9c97a","#7c8f3d"],"Tiramisú":["#e6cfa5","#5a3522"],"Tramontana":["#fbf0d4","#8a5230"],"Sambayón":["#f4d27c"],"Vainilla":["#f8e39f"],
"Banana split":["#f8e6a0","#c98a4b"],"Coco split":["#fdf8ea","#c98a4b"],"Frutilla a la crema":["#f5a9ad"],"Cereza a la crema":["#ee9aa6","#a3283a"],"Banana":["#f7e08a"],"Capuchino":["#c7a27c"],"Quinotos al whisky":["#f5c27a","#e07b1f"],"Crema rusa":["#f7ead0","#8d5c34"],
"Ananá frutado":["#f8dc5e"],"Durazno frutado":["#f9b872"],"Frutilla frutada":["#ec5f68"],"Frambuesa":["#cf3560"],"Limón":["#f3f0a8"],"Limón patagónico":["#dfe88f","#7f9a3c"]};
const colorDe=s=>COLOR[s]||COLOR_FAM[Object.keys(SABORES).find(f=>SABORES[f].includes(s))]||["#f6ead0"];

// ---- Vaso en vivo ----
const VASO=(()=>{
 const tipo=id=>/^c[sdu]$/.test(id)?"cono":/^v[cm]$/.test(id)?"copa":"pote";
 // [x,y,escala] de cada bocha según cuántas hay
 const POS={pote:[[],[[100,80,1.3]],[[74,84,1.08],[126,84,1.08]],[[72,86,1.05],[128,86,1.05],[100,50,1.05]],[[64,88,.95],[136,88,.95],[100,82,1],[100,42,1]]],
  copa:[[],[[100,82,1.1]],[[80,86,.9],[120,86,.9]],[[79,88,.88],[121,88,.88],[100,56,.9]]],
  cono:[[],[[100,78,1.12]],[[100,86,1.02],[100,46,.95]],[[100,90,.95],[100,56,.88],[100,24,.8]]]};
 const F={pote:`<path class="li" fill="#fffdf4" d="M36 98h128l-13 58a9 9 0 0 1-9 7H58a9 9 0 0 1-9-7z"/><path class="li" fill="#e8e5cc" d="M34 90h132a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H34a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4z"/><text x="100" y="143" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="30" fill="#55562c">Vikko</text>`,
  copa:`<path class="li" fill="#fffdf4" d="M54 98h92l-12 58a9 9 0 0 1-9 7H75a9 9 0 0 1-9-7z"/><path class="li" fill="none" d="M58 110h84"/><text x="100" y="143" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="24" fill="#55562c">Vikko</text>`,
  cono:`<path class="li" fill="#e3b778" d="M66 96h68l-34 74z"/><path class="li" fill="none" stroke-width="2" d="M74 98l40 40M98 98l24 25M126 98l-40 40M102 98l-24 25"/>`};
 const B="M-30 4C-32-18-16-30 0-30S32-18 30 4C31 12 22 14 18 9 14 16 4 16 0 10-5 16-14 16-18 9-23 14-31 12-30 4Z";
 const T=[[-15,-10,20],[4,-20,-35],[14,-6,60],[-4,-3,-15],[-21,1,75],[21,3,10]];
 const bola=(c,t)=>`<g><path class="li" fill="${c}" d="${B}"/>${t?T.map(([x,y,r])=>`<rect x="${x-3}" y="${y-1.7}" width="6.5" height="3.6" rx="1.6" transform="rotate(${r} ${x} ${y})" fill="${t}"/>`).join(""):""}<path d="M-20-9C-17-18-10-22-4-23" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/></g>`,bocha=s=>bola(...colorDe(s));
 const tr=([x,y,s])=>`translate(${x}px,${y}px) scale(${s})`;
 const NS="http://www.w3.org/2000/svg";let k,max;
 return{bola,html(it){k=tipo(it.id);max=it.max;return `<div class="vaso" aria-hidden="true"><svg id="vz" viewBox="0 -12 200 186"><g class="fs">${POS[k][Math.min(max,POS[k].length-1)].map(p=>`<path class="fantasma" d="${B}" style="transform:${tr(p)}"/>`).join("")}</g><g class="bs"></g><g class="cu">${F[k]}</g></svg></div>`},
  pinta(sel){const vz=document.getElementById("vz");if(!vz)return;const bs=vz.querySelector(".bs"),P=POS[k][Math.min(sel.length,POS[k].length-1)];
   vz.querySelector(".fs").style.display=sel.length?"none":"";
   bs.querySelectorAll(".bo1:not(.va)").forEach(g=>{if(!sel.includes(g.dataset.b)){g.classList.add("va");g.style.transform+=" scale(.3)";setTimeout(()=>g.remove(),QUIETO?0:290)}});
   sel.forEach((s,i)=>{let g=[...bs.children].find(x=>x.dataset.b==s&&!x.classList.contains("va"));
    if(!g){g=document.createElementNS(NS,"g");g.dataset.b=s;g.setAttribute("class","bo1 cae");g.innerHTML=bocha(s);bs.append(g);const cu=vz.querySelector(".cu");cu.classList.remove("toc");cu.getBoundingClientRect();cu.classList.add("toc")}
    if(P[i])g.style.transform=tr(P[i])})}}
})();

// ---- Dibujo en vivo de lo que se elige por variante (palitos, bombones, Cuore, Max, Cono Flow y potes 750) ----
// Se pinta con el color del gusto elegido, y cada opción muestra su propia miniatura.
const ARTE=(()=>{
 const CH="#4f2d1b",O="#55562c";
 // Gustos que no están en la lista de sabores, o que en ese producto tienen otro color
 const G={"Ananá":["#f9dd55"],"Naranja":["#f79a3c"],"Uva":["#9064b4"],"Frutilla":["#f58f98"],"Choco":["#6b4028"],"Crema granizada":["#fbf3dc","#4a2b1a"],"Crema cookies":["#efe8da","#2c2320"],
  "Mascarpone c/ frutos rojos":["#f7ecdc","#b32d52"],"Mantecol":["#d9b27a","#a86a34"],"Choco c/ avellanas":["#a5703f","#f0d3a0"],"Frutos rojos":["#d2436b","#8b1f45"],"Blanco":["#f8f0dc"],"Negro":[CH]};
 // Bañados: [baño, helado de adentro, relleno, trocitos del baño]
 const DL="#c9843c",MAX={"Choco c/ avellanas":["#5a3420","#94623c","","#e8c48f"],"Dulce de leche":["#f8f1e0","#b9855a",DL],"Frutos rojos":["#f4a6bc","#fdf3ea","#c02a4a"]},
  BB={"Americana":[CH,"#fdf3dc"],"Dulce de leche":[CH,"#d49a55"]},FLOW={"Americana":[CH,"#fdf3dc"],"Chocolate":[CH,"#94623c"],"Dulce de leche":["#f8edd2","#fdf6e6"]},NADA=["#f1ead2","#fffdf4"];
 const col=s=>G[s]||colorDe(s),VACIO=["#fffdf4"];
 const li=(d,f,x="")=>`<path class="li" fill="${f}" ${x}d="${d}"/>`;
 const bits=(c,l)=>c?l.map(([x,y,r])=>`<rect x="${x-4}" y="${y-2.3}" width="8.5" height="4.6" rx="2" transform="rotate(${r} ${x} ${y})" fill="${c}"/>`).join(""):"";
 const brillo=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>`;
 const palo=y=>`<rect class="li" x="90" y="${y}" width="20" height="${170-y}" rx="9" fill="#ecca95"/>`;
 const CP="M58 36a42 42 0 0 1 84 0v84a13 13 0 0 1-13 13H71a13 13 0 0 1-13-13z",BR=brillo("M71 74V38c0-11 5-19 13-23");
 // gota que se derrite y cae, y rayitas y corazón como los del Instagram: solo cuando ya hay gusto elegido
 const der=(c,l,v)=>v?"":l.map(([x,y,t])=>`<path class="li der" style="--t:${t}s" fill="${c}" d="M${x} ${y-9}c5 7 7 10 7 14a7 7 0 0 1-14 0c0-4 2-7 7-14z"/>`).join("");
 const chispa=`<g class="chi" stroke="${O}" stroke-width="7" stroke-linecap="round"><path d="M18 46l-14-5M25 29L12 16M42 20l-4-17"/></g><path class="chi" style="--t:.8s" d="M178 112c-10-6-15-13-11-19 4-5 10-2 11 3 3-5 10-6 12-1 2 7-4 12-12 17z" fill="none" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
 const banado=([c,h,r,t],v)=>palo(122)+der(h,[[128,130,.8]],v)+li(CP,h)+(r?`<path d="M112 6c8 2 18 10 20 22 1 10-3 16-8 14-7-2-8-12-14-18-5-6-4-19 2-18z" fill="${r}"/>`:"")+li("M89-4.6A42 42 0 0 0 58 36v84a13 13 0 0 0 13 13h58a13 13 0 0 0 13-13V62q-14 4-18-8-16 0-16-16-14-4-9-18Q82 4 89-4.6z",c)+bits(t,[[76,58,30],[94,74,-40],[120,86,15],[78,98,70],[104,112,-20],[128,114,50],[86,34,-60]])+BR;
 const D={
  // de agua: canaletas y burbujitas de hielo
  pa:([a],_,v)=>palo(122)+der(a,[[76,130,0],[124,130,1.3]],v)+li(CP,a)+`<path d="M86 34v76M114 34v76" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round" opacity=".22"/><g class="bur" fill="#fff" opacity=".6"><circle cx="100" cy="52" r="3.5"/><circle cx="127" cy="84" r="3"/><circle cx="101" cy="100" r="2.5"/><circle cx="73" cy="104" r="3"/></g>`+BR,
  // dos gustos, uno arriba y otro abajo
  pc:([a],[b],v)=>palo(122)+der(b,[[78,130,.4],[126,130,1.9]],v)+li(CP,a)+li("M58 70c10-9 18 7 28 0s18 7 28 0 18 7 28 0v50a13 13 0 0 1-13 13H71a13 13 0 0 1-13-13z",b)+BR,
  // carita: el segundo gusto es la cara, y el primero los ojos y la sonrisa
  joy:([a],[b],v)=>palo(114)+der(b,[[70,116,.6],[130,116,1.9]],v)+`<circle class="li" cx="100" cy="64" r="60" fill="${b}"/><ellipse class="li ojo" cx="79" cy="41" rx="8.5" ry="15" fill="${a}"/><ellipse class="li ojo" cx="121" cy="41" rx="8.5" ry="15" fill="${a}"/>`+li("M60 68c26 7 54 7 80 0 3 28-16 45-40 45S57 96 60 68z",a)+brillo("M50 60c1-15 7-26 17-34"),
  // corazón bañado
  cuo:([a])=>palo(116)+li("M100 138C64 124 32 94 37 50 41 14 82 6 100 30c18-24 59-16 63 20 5 44-27 74-63 88z",a)+brillo("M52 54c0-14 7-22 19-25"),
  // mordidos: afuera el baño, adentro el helado y su relleno
  bb:(a,b,v,s)=>banado(BB[s]||NADA,v),
  max:(a,b,v,s)=>banado(MAX[s]||NADA,v),
  flow:(a,b,v,s)=>{const[c,h]=FLOW[s]||NADA;return der(c,[[68,100,.3],[134,100,1.6]],v)+li("M66 90h68l-34 80z","#e3b778")+`<path class="li" fill="none" stroke-width="2" d="M73 98l41 42M97 98l26 27M127 98l-41 42M103 98l-26 27"/><g class="o1">`+li("M64 96c-20-2-24-24-8-32-8-14 4-28 18-27-2-14 12-18 18-28 4-7 5-13 7-19 9 8 9 18 14 26 6 8 15 10 14 23 14 1 21 14 13 26 15 8 10 29-8 31z",c)+`<path d="M108 6c4 12-2 20-10 26M124 44c-2 9-8 14-16 18M138 70c-3 8-10 13-20 15" fill="none" stroke="${c==CH?"#fff":O}" stroke-width="4" stroke-linecap="round" opacity=".25"/>`+(v?"":`<circle class="li" cx="83" cy="62" r="18" fill="${h}"/><circle cx="84" cy="63" r="9" fill="${DL}"/>`)+`</g>`}};
 // pote de 750 con tapa oscura y etiqueta lisa, sin marca: son envasados de otra casa
 const pote=pr=>([a,t],_,v)=>`<g class="he">`+(pr?[[74,40,1.05],[126,40,1.05],[100,16,1.05]]:[[100,42,1.62]]).map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${VASO.bola(a,t)}</g>`).join("")+`</g>`+li("M46 60h108l-10 98a9 9 0 0 1-9 8H65a9 9 0 0 1-9-8z",v?"#f1ead2":a)+li("M72 62h56l-3 103H75z","#fffdf4")+li("M44 50h112a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H44a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4z","#4a342a")+der(a,[[60,69,.5],[142,69,2]],v)+`<text x="100" y="${pr?148:122}" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="25" fill="${O}">750</text>`+(pr?`<path transform="translate(0 16)" d="M100 72l5 10 11 1.5-8 7.5 2 11-10-5.5-10 5.5 2-11-8-7.5 11-1.5z" fill="#d9a766" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`:"");
 D.p750c=pote(0);D.p750p=pote(1);
 // "Choco/Vainilla" son dos gustos; "Choco c/ avellanas" es uno solo
 const partes=s=>/c\//.test(s)?[s]:s.split("/");
 const svg=(id,s,x="")=>{const q=s?id=="pa"&&s=="Limón"?[["#f3f5e6"]]:partes(s).map(col):[VACIO];return `<svg ${x} viewBox="0 -12 200 186" aria-hidden="true">${D[id](q[0],q[1]||q[0],!s,s)}${s&&x?chispa:""}</svg>`};
 const gotas=s=>{const c=partes(s).map(x=>col(x)[0]);return `<g class="got">${[-150,-118,-62,-30,-90,-172,-8].map((a,i)=>`<circle class="li" cx="100" cy="66" r="${[7,5,6,5,4,4,6][i]}" fill="${c[i%c.length]}" style="--x:${Math.round(Math.cos(a*Math.PI/180)*[96,88,92,98,84,100,96][i])}px;--y:${Math.round(Math.sin(a*Math.PI/180)*72)}px"/>`).join("")}</g>`};
 let it,act;
 // color que mejor identifica a cada gusto en la lista: [uno] o [dos mitades]
 const tono=(id,s)=>id=="pa"&&s=="Limón"?["#f3f5e6"]:id=="max"&&MAX[s]?[MAX[s][0]]:partes(s).map(x=>col(x)[0]);
 return{tono,tiene:i=>!!D[i],
  html(i){it=i;act="";return `<div class="vaso" aria-hidden="true"><div class="arte a-${i.id}">${svg(i.id,"",'id="vz"')}</div></div>`},
  mini:(id,s)=>svg(id,s),
  pinta(s){const w=document.querySelector("#pkB .arte");if(!w||!s||s==act)return;act=s;
   w.querySelectorAll(".sale").forEach(x=>x.remove());const v=w.querySelector("#vz");v.removeAttribute("id");v.setAttribute("class","sale");
   w.insertAdjacentHTML("beforeend",svg(it.id,s,'id="vz" class="llena"'));w.insertAdjacentHTML("beforeend",`<svg class="gts" viewBox="0 -12 200 186">${gotas(s)}</svg>`);
   w.querySelectorAll(".gts").forEach((x,i,l)=>{if(i<l.length-1)x.remove()});
   w.classList.remove("sal");void w.offsetWidth;w.classList.add("sal");
   setTimeout(()=>{if(act==s)w.querySelectorAll(".sale,.gts").forEach(x=>x.remove())},QUIETO?0:750)}}
})();

// Al tocar el dibujo grande (o el vaso con sus bochas) pega un salto con vuelta entera
pkB.addEventListener("click",e=>{const d=e.target.closest(".arte,.vaso>svg");if(!d||QUIETO||!d.animate||d.getAnimations().some(a=>a.id=="salto"))return;
 d.animate([{transform:"none"},{transform:"scale(1.14,.8)",offset:.14},{transform:"translateY(-26px) rotate(170deg) scale(.94,1.06)",offset:.48},{transform:"translateY(0) rotate(360deg) scale(1.12,.86)",offset:.8},{transform:"rotate(360deg)"}],{duration:760,easing:"ease-in-out",id:"salto"})});

// ---- Vuelo del producto hasta la barra del pedido ----
function volar(id){if(QUIETO||!Element.prototype.animate)return;
 const vz=dPick.open&&document.getElementById("vz"),o=vz||menu.querySelector(`.add[data-id="${id}"]`)?.closest(".prod").querySelector(".ico svg");if(!o)return;
 const a=o.getBoundingClientRect();if(!a.width)return;const x1=innerWidth/2,y1=innerHeight-44,x0=a.left+a.width/2,y0=a.top+a.height/2;
 const d=document.createElement("div"),e=document.createElement("div");d.className="vuela vaso";d.style.cssText="position:fixed;margin:0;padding:0;background:none";e.className=vz?"":"ico";
 const c=o.cloneNode(true);c.removeAttribute("id");c.removeAttribute("class");e.style.cssText=`width:${a.width}px;height:${a.height}px;margin:${-a.height/2}px 0 0 ${-a.width/2}px;${vz?"":"background:none;overflow:visible"}`;c.style.cssText="width:100%;height:100%;animation:none";c.querySelectorAll(".cae").forEach(g=>g.classList.remove("cae"));
 e.append(c);d.append(e);document.body.append(d);
 const t={duration:620,fill:"forwards"},alto=Math.min(y0,y1)-90;
 d.animate([{transform:`translate(${x0}px,${y0}px)`,easing:"cubic-bezier(.2,.7,.5,1)"},{transform:`translate(${x0+(x1-x0)*.35}px,${Math.max(60,alto)}px)`,offset:.38,easing:"cubic-bezier(.5,0,.9,.6)"},{transform:`translate(${x1}px,${y1}px)`}],t);
 e.animate([{transform:"scale(1)"},{transform:"scale(1.08) rotate(-8deg)",offset:.38},{transform:"scale(.16) rotate(24deg)"}],t).onfinish=()=>d.remove()}

// ---- Portada: stickers con peso, que se arrastran, se tiran y saltan al tocarlos ----
(()=>{const H=document.getElementById("hero"),K=document.getElementById("stk"),G=document.querySelector("#gota path");if(!H||!K)return;
 const IDS=H.classList.contains("con3d")?[["cuo",70],["pa",72],["cu",78],["max",74]]:[["tfr",96],["kg1",104],["cu",108],["bb",88],["max",92],["cuo",84],["vm",92],["pa",86]];
 const B=8,P=19;let W=0,A=0,agarrado=null,cop=0;// B: aire contra los bordes, para que no se corte el troquelado
 const cs=IDS.map(([id,t],i)=>{const e=document.createElement("div");e.className="sk";const s=ICONO(id);e.innerHTML=s.replace("<svg",'<svg class="so"')+s.replace("<svg",'<svg class="bo"')+s;K.append(e);return{e,t,vx:0,vy:0,a:(i%2?1:-1)*(.12+i*.05),va:0}});
 function medir(){const CO=document.getElementById("copa");cop=CO&&H.classList.contains("con3d")?CO.clientHeight:0;const w=K.clientWidth,h=K.clientHeight;if(w==W&&h==A)return;const nuevo=!W;W=w;A=h;const f=Math.min(1.35,Math.max(.8,w/390));
  cs.forEach((c,i)=>{c.d=c.t*f;c.r=c.d*.45;c.e.style.width=c.e.style.height=c.d+"px";if(nuevo){c.x=cop?w/2+(i%2?1:-1)*Math.min(w*.4,cop*.62):w*(.14+.72*((i*.37)%1));c.y=-80-i*95;c.va=(i%3-1)*2}else{c.x=Math.min(w-c.r-B,Math.max(c.r+B,c.x));c.y=Math.min(h-c.r-P,c.y)}})}
 function paso(dt){
  for(const c of cs){if(c==agarrado){c.vx=(c.tx-c.x)*18;c.vy=(c.ty-c.y)*18}else c.vy+=2100*dt;
   c.x+=c.vx*dt;c.y+=c.vy*dt;c.a+=c.va*dt;c.va*=1-.6*dt}
  for(let n=0;n<4;n++){
   for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++){const p=cs[i],q=cs[j],dx=q.x-p.x,dy=q.y-p.y,m=p.r+q.r,d2=dx*dx+dy*dy;if(d2>=m*m||!d2)continue;
    const d=Math.sqrt(d2),ux=dx/d,uy=dy/d,s=(m-d)/2;if(p!=agarrado){p.x-=ux*s;p.y-=uy*s}if(q!=agarrado){q.x+=ux*s;q.y+=uy*s}
    const v=(q.vx-p.vx)*ux+(q.vy-p.vy)*uy;if(v<0){const k=v*(v<-120?.66:.5);p.vx+=ux*k;p.vy+=uy*k;q.vx-=ux*k;q.vy-=uy*k;
     const vt=(q.vx-p.vx)*-uy+(q.vy-p.vy)*ux;p.va+=vt/p.r*.04;q.va+=vt/q.r*.04}}
   // la copa del medio es sólida: los stickers le rebotan y la hacen temblar
   if(cop)for(const c of cs){if(c==agarrado||c.y<0)continue;const X=W/2,Y=A-10,toca=(ux,uy,m)=>{c.x+=ux*m;c.y+=uy*m;const v=c.vx*ux+c.vy*uy;if(v<0){c.vx-=ux*v*1.45;c.vy-=uy*v*1.45;if(v<-260)window.COPA?.golpe(-v/500)}};
    for(const[y,r]of[[.55,.25],[.72,.17]]){const dx=c.x-X,dy=c.y-(Y-cop*y),d=Math.hypot(dx,dy)||1,m=c.r+cop*r-d;if(m>0)toca(dx/d||.1,dy/d,m)}
    const dx=c.x-X,m=c.r+cop*.27-Math.abs(dx);if(m>0&&c.y>Y-cop*.42)toca(dx<0?-1:1,0,m)}
   for(const c of cs){if(c.x<c.r+B){c.x=c.r+B;c.vx=Math.abs(c.vx)*.5}else if(c.x>W-c.r-B){c.x=W-c.r-B;c.vx=-Math.abs(c.vx)*.5}
    if(c.y>A-c.r-P){c.y=A-c.r-P;if(c.vy>0)c.vy=c.vy>140?-c.vy*.38:0;c.vx*=.985;c.va+=(c.vx/c.r-c.va)*.12}}}
 }
 const pinta=()=>cs.forEach(c=>c.e.style.transform=`translate3d(${(c.x-c.d/2).toFixed(1)}px,${(c.y-c.d/2).toFixed(1)}px,0) rotate(${c.a.toFixed(3)}rad)`);
 // helado que chorrea debajo de la portada: se estira con el scroll
 const GO=[[.07,.08,16],[.235,.06,3],[.39,.09,28],[.56,.065,8],[.72,.085,21],[.9,.07,4]];let g=0,vg=0;
 function gota(){const w=W||innerWidth,m=Math.max(1,Math.round(w/420)),t=w/m;let p="M0 0V8";/* en pantallas anchas se repite, no se agranda */for(let i=0;i<m;i++)for(const[x,a,l]of GO){const c=(i+x)*t,r=Math.max(9,a*t*.42),y=8+Math.max(0,l*g);p+=`H${(c-r-11).toFixed(1)}q11 0 11 13V${(y+13).toFixed(1)}a${r} ${r} 0 0 0 ${2*r} 0V21q0-13 11-13`}G.setAttribute("d",p+`H${w}V0Z`)}
 const meta=()=>.7+Math.min(1,Math.max(0,scrollY)/260)*.3;
 let raf=0,ult=0,calma=0,ve=true;
 function cuadro(t){raf=0;const dt=Math.min(.034,ult?(t-ult)/1000:.016);ult=t;
  const n=Math.max(1,Math.round(dt*120));for(let i=0;i<n;i++)paso(dt/n);pinta();
  vg+=((meta()-g)*90-vg*9)*dt;g+=vg*dt;gota();
  const mov=agarrado||cs.some(c=>Math.abs(c.vx)+Math.abs(c.vy)>22||c.y<0)||Math.abs(vg)>.01||Math.abs(meta()-g)>.01;
  calma=mov?0:calma+1;if(calma<25&&ve&&!document.hidden)raf=requestAnimationFrame(cuadro);else ult=0}
 const despierta=()=>{calma=0;if(!raf&&ve&&!QUIETO)raf=requestAnimationFrame(cuadro)};
 medir();
 if(QUIETO){for(let i=0;i<900;i++)paso(1/120);g=.9;pinta();gota()}else{pinta();gota();despierta()}
 addEventListener("resize",()=>{medir();pinta();gota();despierta()});
 new IntersectionObserver(e=>{ve=e[0].isIntersecting;if(ve)despierta()}).observe(H);
 let sy=scrollY;addEventListener("scroll",()=>{const d=scrollY-sy;sy=scrollY;if(!ve||QUIETO)return;
  if(Math.abs(d)>5)for(const c of cs)if(c!=agarrado&&c.y>0){c.vy-=Math.min(260,Math.abs(d)*7);c.vx+=(Math.random()-.5)*60}despierta()},{passive:true});
 cs.forEach(c=>{let x0,y0;const mover=e=>{const b=K.getBoundingClientRect();c.tx=Math.min(W-c.r,Math.max(c.r,e.clientX-b.left));c.ty=Math.min(A-c.r,Math.max(c.r,e.clientY-b.top))};
  c.e.onpointerdown=e=>{if(QUIETO)return;x0=e.clientX;y0=e.clientY;agarrado=c;try{c.e.setPointerCapture(e.pointerId)}catch(_){}mover(e);despierta()};
  c.e.onpointermove=e=>{if(agarrado==c){mover(e);despierta()}};
  c.e.onpointerup=e=>{if(agarrado!=c)return;agarrado=null;if(Math.hypot(e.clientX-x0,e.clientY-y0)<7){c.vy=-880;c.vx=(Math.random()-.5)*320;c.va=(Math.random()<.5?-1:1)*11}else{const m=Math.hypot(c.vx,c.vy),k=m>1700?1700/m:1;c.vx*=k;c.vy*=k;c.va=c.vx/c.r*.6}despierta()};
  c.e.onpointercancel=()=>{if(agarrado==c){agarrado=null;c.vx=c.vy=0;despierta()}}});
})();

// ---- El dibujo de la lista crece hasta convertirse en el de la ventana de elección ----
function crecer(id,abre){const s=menu.querySelector(`.add[data-id="${id}"]`)?.closest(".prod").querySelector(".ico svg"),r=s?.getBoundingClientRect();
 if(QUIETO||!document.startViewTransition||!r?.width||r.bottom<0||r.top>innerHeight)return abre();
 s.style.viewTransitionName="prod";let hecho=0;const f=()=>{if(hecho++)return;s.style.viewTransitionName="";abre()};
 try{const t=document.startViewTransition(()=>{f();const v=document.getElementById("vz");if(v)v.style.viewTransitionName="prod"});
  t.ready.catch(()=>{});t.finished.catch(()=>{}).then(()=>{f();const v=document.getElementById("vz");if(v)v.style.viewTransitionName=""})}catch(e){f()}}

// La luz de la ventana toma el color del último gusto elegido
function luz(c){pkB.style.setProperty("--luz",c?`color-mix(in oklab,${c} 48%,#ffe9c4)`:"#e8e5cc")}

// El total del pedido sube contando
let contado=0,contRaf=0;
function contar(el,v){cancelAnimationFrame(contRaf);const a=contado,t0=performance.now();contado=v;
 if(QUIETO||a==v||!a){el.textContent=$m(v);return}
 const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/520)),e=1-(1-k)**3;el.textContent=$m(k<1?Math.round((a+(v-a)*e)/100)*100:v);if(k<1)contRaf=requestAnimationFrame(f)};contRaf=requestAnimationFrame(f)}

// Las tarjetas se inclinan hacia donde las tocás
if(!QUIETO){let c=null;const suelta=()=>{c?.classList.remove("incl");c=null};
 menu.addEventListener("pointermove",e=>{const p=e.target.closest(".prod");if(p!=c){suelta();c=p}if(!p)return;const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  p.classList.add("incl");p.style.setProperty("--rx",((.5-y)*9).toFixed(1)+"deg");p.style.setProperty("--ry",((x-.5)*7).toFixed(1)+"deg");p.style.setProperty("--px",(x*100).toFixed(0)+"%");p.style.setProperty("--py",(y*100).toFixed(0)+"%")},{passive:true});
 for(const n of["pointerleave","pointercancel","pointerup"])menu.addEventListener(n,suelta)}

// Dibujos del cierre de la página
{const p=document.getElementById("pst");if(p)p.innerHTML=["pa","cuo","cd","joy","max"].map(ICONO).join("")}
