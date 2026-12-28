// Lee un pedido escrito a mano por WhatsApp ("holaa quería 1 kg de choco y limon para mitre 1234") y arma un borrador.
// Compara contra la carta (CATALOGO y SABORES, con lo que se haya cambiado desde la caja), tolera errores de tipeo
// y, cuando no está seguro, deja la duda marcada en vez de adivinar. No usa internet ni guarda nada.
// LEER.leer(texto) -> {items:[{id,ids,q,s:[{n}|{op:[...],t}],v,vs}],name,phone,envio,address,hora,pay,note,avisos,sobra}
const LEER=(()=>{
 const plano=s=>[...s].map(c=>{const d=c.normalize("NFD")[0].toLowerCase();return d.length==c.length?d:c}).join("");
 // Cómo suena la palabra: "bainiya", "vainilla" y "vainiya" dan lo mismo
 const son=w=>{let k=plano(w).replace(/[^a-z0-9]/g,"");if(/^\d/.test(k))return k;
  k=k.replace(/ch|sh/g,"x").replace(/ll/g,"y").replace(/ph/g,"f").replace(/qu(?=[ei])/g,"k").replace(/h/g,"").replace(/c(?=[eiy])/g,"s").replace(/[cq]/g,"k").replace(/z/g,"s").replace(/v/g,"b").replace(/w/g,"u").replace(/(.)\1+/g,"$1");
  if(k.length>3)k=k.replace(/s$/,"");return k.replace(/y$/,"i")};
 function dist(a,b){const n=a.length,m=b.length,d=[];if(Math.abs(n-m)>2)return 9;
  for(let i=0;i<=n;i++){d[i]=[i];for(let j=1;j<=m;j++)d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!=b[j-1]),i>1&&j>1&&a[i-1]==b[j-2]&&a[i-2]==b[j-1]?d[i-2][j-2]+1:9):j}
  return d[n][m]}
 const CHOCO=new Set(["xoko","xok","xokolat","xocolate","xokol"]);
 const set=s=>new Set(s.trim().split(/\s+/).map(son));
 const NEXO=set("de d dde del con c a la el al los las en bien gusto gustos sabor sabores lo ala xon cn kn");
 const VACIAS=set(`le pongas pongan mandalo paga recien helao elao contacto hello want and please hoy dejame reservado reservame deseo adquirir abonare preparas preparame llego estoy unidade anoche bro ey señora hijo hija bnas hola holis ola buenas buen buenos dia dias tarde tardes noche noches como estas estan va andas andan todo bien queria quisiera quiero queriamos necesito necesitaria podria podrian podes puede pueden podran ser seria pedir pedirte pedido pedirles encargar encargo hacer hacerte hago me te les nos mi mis tu si no por favor porfa porfavor porfis plis gracias muchas mil para que q sea sean esto estos estas este esta eso es son helado helados heladito uno una un otro otra otros y e o u tambien ademas mas agregar agregame agregale sumale sumar sumame poner pone poneme dame mandame mandar mandan manda mandarme mandarmelo mandas enviar envias envian enviame enviarme enviarmelo envio delivery domicilio direccion casa llevar llevan traer traen traerme traermelo alcanzar retiro retirar retirarlo busco buscar buscarlo paso pasar pasamos pasaria voy vamos local ahi ahora ya cuando listo dale ok oka genial perfecto barbaro joya queda quedaria total cuanto cual cuales kg kilo gramos gr grs g gustos sabores sabor surtido mitad porque pero solo sola entonces bueno buenisimo che gente amigo amiga saludos besos beso abrazo abrazos disculpa disculpen perdon consulta soy siguientes siguiente seguro igual tipo tamano persona personas cada unidad unidades x muy lindo linda quedo atento atenta se ha he hay tienen tenes tengo fijo rico ricos familia nomas noma gustaria encantaria puedo puedes haber ver aver aca espero avisame avisen avisas confirmame confirmas jaja jajaja jeje fa das darias mira miren tenga tengan pa pido anotas anotame nada vikko abona pagaria entregar entregarlo tal sale saber mando guardas guardame separame asi yo pregunta hacen direcc direc ponga pongan pote potecito calle numero nro hs horas hora alguno algun`);
 const NUM={un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,docena:12,par:2};
 const num=Object.fromEntries(Object.entries(NUM).map(([k,v])=>[son(k),v]));
 // Otras formas de nombrar un sabor. Solo valen si el sabor de la derecha está en la carta.
 const APODOS={"ddl":"Dulce de leche","dulce":"Dulce de leche","ddl gran":"Dulce de leche granizado","dulce de leche gran":"Dulce de leche granizado","ddl granizado":"Dulce de leche granizado","granizado de dulce de leche":"Dulce de leche granizado","granizado de ddl":"Dulce de leche granizado","ddl con nueces":"Dulce de leche c/ nueces","dulce de leche con nuez":"Dulce de leche c/ nueces","ddl con nuez":"Dulce de leche c/ nueces","super ddl":"Súper dulce de leche","ddl merengue":"Dulce de leche c/ merengue","ddl kirschen":"Dulce de leche Kirschen","ddl con bombones":"Dulce de leche con bombones","ddl con bombon":"Dulce de leche con bombones",
  "crema americana":"Americana","americana reina":"Americana Reyna","reina":"Americana Reyna","pistacho":"Pistacchio","crema de vainilla":"Vainilla","vanila":"Vainilla","vanilla":"Vainilla","sabayon":"Sambayón","crema chantilly":"Americana",
  "marroc":"Chocolate marroc","ferrero":"Choco Ferrero Rocher","rocher":"Choco Ferrero Rocher","toffee":"Chocolate blanco c/ tofi","chocolate blanco toffee":"Chocolate blanco c/ tofi","chocolate negro":"Choco amargo","capuccino":"Capuchino","cafe":"Capuchino","quinoto":"Quinotos al whisky","maracuya":"Cheesecake c/ maracuyá","chesecake":"Cheesecake c/ maracuyá","chiscake":"Cheesecake c/ maracuyá","cielo":"Crema del cielo","arcoiris":"Crema arco iris","arco iris":"Crema arco iris","crema granizada":"Granizado","menta":"Menta granizada","dulce de leche kirschen":"Dulce de leche con bombones","dulce de leche con bombon":"Dulce de leche con bombones","chocolate con bombon":"Chocolate con bombones","chocolate kirschen":"Chocolate con bombones","menta con chocolate":"Menta granizada","coco":"Coco split","crema de coco":"Coco split","frutilla agua":"Frutilla frutada","frutilla al agua natural":"Frutilla frutada"};
 // Lo que la gente pide con un nombre que no define cuál es: se pregunta
 const DUDOSOS={"frutilla":["Frutilla a la crema","Frutilla frutada"],"frutos rojos":["Frutos del bosque","Mascarpone c/ frutos del bosque"],"chocolate granizado":["Chocolate","Granizado"],"alfajor":["Alfajor blanco c/ dulce de leche","Alfajor rastafari"],"kirschen":["Dulce de leche Kirschen","Chocolate Kirschen","Dulce de leche con bombones","Chocolate con bombones"],"crema":["Americana","Vainilla"],"almendras":["Crema de almendras","Choco c/ almendras"]};
 const SUELTAS=set("agua crema leche split super frutado frutada blanco dulce");
 const PROD=[["kg1","kilo|kg|k|kgs|kilito|kl|kilogramo"],["kg12","medio kilo|medio kg|medio|medio kilogramo"],["kg14","cuarto kilo|cuarto kg|cuarto|cuartito"],["kg18","octavo|octavo kilo"],
  ["cs","cono simple|cono chico"],["cd","cono doble"],["cu","cucurucho|cucuruchos"],["vc","vaso chico|vasito chico|vaso chiquito"],["vm","vaso mediano|vasito mediano|vaso grande"],
  ["pa","palito agua|palitos frutales|helado agua|palito helado agua|palito fruta"],["pc","palito crema|palito helado crema|palito cremoso"],["pg","palito granizado"],["joy","joy|joi|palito joy"],["cuo","cuore|cuores|cuor"],["bc","bombon crocante|crocante"],["bb","bombon helado"],["max","max|palito max|maxi"],["flow","cono flow|flow"],["tac","tacita|tacitas|taza"],
  ["p750c","pote 750 clasico|pote clasico"],["p750p","pote 750 premium|pote premium"],["b3","balde 3 litros|balde 3 l|balde 3 lt|balde 3|balde tres litros"],["b5","balde 5 litros|balde 5 l|balde 5 lt|balde 5|balde cinco litros"],
  ["alm","almendrado|almendrados"],["besc","bombon escoces|escoces|escoceses|bombon escoceses"],["bsui","bombon suizo"],["tri","tricolor"],
  ["tfr","torta fragola|fragola"],["tor","torta oreo"],["tti","torta tiramisu"],["tta","torta tartufo|tartufo"],["tch","torta chocotorta"],
  ["pa pc pg","palito|palitos|palito helado"],["bb bc besc bsui","bombon|bombones"],["cs cd flow","cono|conito"],["vc vm","vaso|vasito"],["p750c p750p","pote 750|pote|potes|potecito|750"],["b3 b5","balde"],["tfr tor tti tta tch","torta|torta helada"]];
 const LARGO={8:2,5:1},tol=k=>k.length>=8?2:k.length>=5?1:0;
 const parec=(a,b)=>{if(a==b)return 0;const t=Math.min(tol(a),tol(b));if(!t||/\d/.test(a+b)||a[0]!=b[0]&&b.length<8)return 9;const d=dist(a,b);return d<=t?d:9};
 const claves=t=>t.split(/[\s/]+/).map(son).filter(k=>k&&!NEXO.has(k)).map(k=>CHOCO.has(k)?"xokolate":k);
 let dic=null,firma="";
 function diccionario(){const f=JSON.stringify([SABORES,CATALOGO.map(c=>c.items.map(i=>[i.id,i.v]))]);if(f==firma)return dic;firma=f;
  const todos=Object.values(SABORES).flat(),hay=new Set(todos),l=[],cat=CATALOGO.flatMap(c=>c.items),ids=new Set(cat.map(i=>i.id));
  const pon=(txt,x)=>{const k=claves(txt);if(k.length)l.push({k,j:k.join(""),...x})};
  for(const[a,ts]of PROD){const i=a.split(" ").filter(x=>ids.has(x));if(i.length)ts.split("|").forEach(t=>pon(t,{tipo:"P",ids:i}))}
  todos.forEach(s=>pon(s,{tipo:"S",op:[s],ex:1}));
  for(const a in APODOS)if(hay.has(APODOS[a]))pon(a,{tipo:"S",op:[APODOS[a]],ex:1});
  if(hay.has("Dulce de leche con bombones"))pon("ddl kirschen",{tipo:"S",op:["Dulce de leche con bombones"],ex:1});
  for(const a in DUDOSOS){const o=DUDOSOS[a].filter(s=>hay.has(s));if(o.length)pon(a,{tipo:"S",op:o,ex:1})}
  // Variantes de palitos, potes, etc. que no son sabores de helado (uva, naranja, negro...)
  cat.forEach(i=>(i.v||[]).forEach(v=>v.split(/(?<!\bc)\//).forEach(t=>{const k=claves(t);if(!l.some(e=>e.j==k.join("")))pon(t,{tipo:"S",op:k.length>1||SUELTAS.has(k[0])?[]:todos.filter(s=>claves(s).includes(k[0])),ex:1})})));
  l.crudas=new Set([...todos,...cat.map(i=>i.n)].flatMap(s=>plano(s).split(/[^a-z]+/)).filter(w=>w.length>3));
  return dic=l}
 // Mejor entrada para estas palabras: exacta, con errores de tipeo, pegadas o separadas de más, o nombre incompleto
 function mejor(ks){const j=ks.join(""),D=diccionario();let b=null;
  for(const e of D){let d=9;
   if(e.k.length==ks.length){d=0;for(let i=0;i<ks.length&&d<9;i++)d=Math.min(9,d+parec(ks[i],e.k[i]));if(d>=9&&ks.length>1&&j.length>=8&&e.j.length>=9&&ks.every((k,i)=>k[0]==e.k[i][0])&&dist(j,e.j)<=3)d=3.5}
   else if(j.length>=7&&Math.abs(e.k.length-ks.length)<=3){d=j[0]==e.j[0]?parec(j,e.j):9;if(d==9&&ks.length>1&&j[0]==e.j[0]&&j.length>=8&&e.j.length>=10&&e.k.length==ks.length&&dist(j,e.j)<=3)d=3;if(d<9)d+=.5}
   if(d<9&&(!b||d<b.d))b={d,e}}
  if(b)return{tipo:b.e.tipo,ids:b.e.ids,op:b.e.op,d:b.d};
  if(ks.length==1&&(SUELTAS.has(ks[0])||ks[0].length<4||VACIAS.has(ks[0])))return null;
  const op=new Set();let m=9;
  for(const e of D)if(e.tipo=="S"&&e.op.length==1&&e.k.length>ks.length){let d=0;for(const k of ks)d+=Math.min(9,...e.k.map(x=>parec(k,x)));if(d<m){m=d;op.clear()}if(d<9&&d==m)op.add(e.op[0])}
  if(op.size)return{tipo:"S",op:[...op],d:m+1};
  return D.some(e=>e.tipo=="S"&&!e.op.length&&ks.every(k=>e.k.some(x=>parec(k,x)<9)))?{tipo:"S",op:[],d:2}:null}
 // "mediokilo", "vainillaychocolate": separa si toda la palabra se arma con palabras conocidas
 function despega(w){const D=diccionario(),W=plano(w);if(D.crudas.has(W)||VACIAS.has(son(w)))return w;
  const f=[[]];for(let i=1;i<=W.length;i++)for(let j=Math.max(0,i-14);j<i;j++){const c=W.slice(j,i);if(f[j]&&(D.crudas.has(c)||/^(un|dos|tres|medio|cuarto|kilo|kilos|kg|de|y|con)$/.test(c))){const l=[...f[j],c];if(!f[i]||l.length<f[i].length)f[i]=l}}
  const l=f[W.length];return l&&l.length>1&&l.some(c=>c.length>3)?l.join(" "):w}
 const recorta=s=>s.replace(/\s+/g," ").replace(/^[\s,.:;\-]+|[\s,.:;\-]+$/g,"");
 const titulo=s=>s.replace(/(^|\s)\p{Ll}/gu,c=>c.toUpperCase());

 function leer(txt){const o={items:[],name:"",phone:"",envio:null,address:"",hora:"",pay:"",note:"",avisos:[],sobra:[]};
  // 1) Encabezados de WhatsApp al copiar varios mensajes: "[21:15, 28/12/2026] Ana: ..."
  const cab=/^\s*(?:\[([^\]]*\d[^\]]*)\]|(\d{1,2}\/\d{1,2}\/\d{2,4},? \d{1,2}:\d\d[^-]{0,8}-))\s*([^:]{1,60}):\s*/;
  let mio=false;let t=txt.normalize("NFC").replace(/[\u200e\u200f\u202a-\u202e]/g,"").split(/\r?\n/).filter(l=>{const m=cab.exec(l);if(m)mio=/vikko/i.test(m[3]);return!mio}).map(l=>{const m=cab.exec(l);if(!m)return l;
   const q=m[3].trim();if(/^\+?[\d\s()-]{8,}$/.test(q))o.phone=o.phone||q;else if(!o.name)o.name=recorta(q.replace(/[^\p{L}\s.']/gu,""));return l.slice(m[0].length)}).join("\n");
  t=t.replace(/[^\p{L}\p{N}\s.,;:?!¿¡+\-\/()°º½¼$'"%*]/gu," ").replace(/[*"_]/g," ").replace(/\s-+\s|-\s|\s-(?=\p{L})/gu,", ");
  t=t.replace(/\b\d{1,3}\s*%/g," ").replace(/%/g," ").replace(/\p{L}{7,}/gu,despega);
  t=t.replace(/\b(choc|choco|gran|crem|frut|fruti|vain)\.(?=\s)/gi,"$1").replace(/\b[1-4](?:ro|do|er|to)\s+(?=\p{L}{4,})(?!piso)/giu,"segundo ");
  // "3 kg. kg 1: ... kg 2: ..."
  if(/\b([2-9]|dos|tres|cuatro|cinco) ?(kg|kilos|k)\b/i.test(t))t=t.replace(/\b(?:kg|kilo|pote)\s*(?:n(?:ro|°)?\.?\s*)?[1-9]\s*[:)]/gi,"\nsegundo ");
  let p=plano(t);
  const saca=(a,b)=>{const r=t.slice(a,b);t=t.slice(0,a)+"\n"+" ".repeat(Math.max(0,b-a-1))+t.slice(b);p=plano(t);return r};
  const toma=(re,f)=>{const m=re.exec(p);if(!m)return null;const r=f(m,(g)=>{const i=m[0].indexOf(m[g]);return t.slice(m.index+i,m.index+i+m[g].length)});if(r===false)return null;saca(m.index,m.index+m[0].length);return m};
  // 2) Preguntas y condiciones: no son parte del pedido, se muestran aparte
  const extra=[];
  const pre=/(?:^|[\n.,;!?¿])\s*¿?\s*((?:y |hola )?(?:una (?:pregunta|consulta) )?(?:tenes|tienen|tenian|hay|que gustos|que sabores|cuanto|a que hora|hasta que hora|hacen envio|cual es|que precio)[^\n?]*\?)/;
  const cond=/\b((?:y |o )?si no (?:hay|tenes|tienen|esta|te queda|les queda)[^\n.;]*|(?:o )?(?:si no|sino) [^\n.;,]*|en caso de que no [^\n.;]*)/;
  let g=0;while(g++<6&&toma(pre,(m,s)=>{extra.push(s(1))}));
  g=0;while(g++<3&&toma(/\b((?:saber|consultar|preguntar|pasame|decime)\s+(?:el |los |que )?(?:precios?|cuanto)[^\n?.]*)/,(m,s)=>{extra.push(s(1)+"?")}));
  g=0;const alt=[];while(g++<4&&toma(cond,(m,s)=>{alt.push(recorta(s(1)))}));
  const corrige=/\b(en vez de|en lugar de|cambia\w*|mejor|al final|me equivoque|perdon|corrijo|sacale|sacame|saca|quita\w*)\b/.test(p),cambios=[];
  const p0=p;
  // 3) Datos: teléfono, nombre, pago, hora
  toma(/(?:\b(?:mi )?(?:tel(?:efono)?|cel(?:ular)?|whatsapp|wsp|wpp|numero)\b\.?\s*(?:es)?\s*:?\s*)?(\+?(?:54[\s-]*)?(?:9[\s-]*)?(?:\(?0?\d{2,4}\)?[\s-]*)?(?:15[\s-]*)?\d{4}[\s-]?\d{4})(?!\d)/,(m,s)=>{if(m[1].replace(/\D/g,"").length<8||/^\d{4}\s\d{4}$/.test(m[1])&&!/tel|cel|w/.test(m[0]))return false;o.phone=recorta(s(1))});
  toma(/\b(?:a nombre de|a nombre|mi nombre es|me llamo|nombre\s*:|contacto\s*:?|soy)\s+((?!celiac|alerg|de\b|la\b|el\b|un\b|una\b|yo\b)[a-z']+(?:\s+(?!y\b|para\b|pago\b|paso\b|en\b|a\b|con\b|quer|quis|quier|neces|vivo|gracias|te\b|les\b|me\b|por\b|de\b|del\b|mi\b|jaja|digo|mand|envi|direc|calle|tel|cel|retir|busc)[a-z']+)?)/,(m,s)=>{o.name=titulo(s(1))});
  if(!o.name)toma(/\b(?:pedido|encargo) (?:para|de) ([a-z]{3,})\s*:/,(m,s)=>{if(diccionario().crudas.has(m[1]))return false;o.name=titulo(s(1))});
  if(!o.name)toma(/\b(?:retira|busca) ([a-z]{3,})(?=\s*(?:[,.;\n]|$))/,(m,s)=>{if(VACIAS.has(son(m[1])))return false;extra.quien=o.name=titulo(s(1))});
  if(o.name)toma(/\bdigo ([a-z]{3,})/,(m,s)=>{o.name=titulo(s(1))});
  const pagos=[[/\b(?:pago |abono |pagar |abonar )?(?:en |con |x |por )?(?:efectivo|efvo|cash)\b/,"Efectivo"],[/\b(?:te |les |pago |abono )?(?:con |por |x |hago )?(?:mercado ?pago|mercadopago|mp)\b/,"Mercado Pago"],[/\b(?:pago |abono |te |les |hago )?(?:con |por |x |la )?(?:transf\w*|trasnf\w*|tranf\w*)\b/,"Transferencia"],[/\b(?:pago |abono )?(?:con |x )?(?:tarjeta|debito|credito)(?: de (?:debito|credito))?\b/,"Débito/Crédito"]];
  toma(/\b((?:pago con|abono con|tengo|cambio de) (?:\$\s*)?(?:\d{1,3}[.,]?\d{3}|\d{1,3} ?(?:mil|lucas|k\b)|un billete[^\n,.]*))/,(m,s)=>{extra.nota=recorta(s(1));o.pay="Efectivo"});
  for(const[r,n]of pagos)if(toma(r,()=>{}))o.pay=o.pay||n;
  toma(/\b(?:me )?(?:pasas?|pasame|mandas?|mandame)?\s*(?:el |tu )?(?:alias|cbu)\b/,()=>{o.pay=o.pay||"Transferencia";extra.push("Pide el alias para transferir")});
  const hm=(h,m)=>{h=+h;if(h>24||m>59)return"";if(h<12)h+=12;else if(h==12||h==24)h=0;return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")};
  const frac=x=>/media/.test(x||"")?30:/cuarto/.test(x||"")?15:0;
  toma(/\b(?:(?:dentro de|en|tipo|como en)\s+)(?:unos?\s+)?(\d{1,3}|media|una?|dos)\s*(minutos|minutitos|min|mins|hora|horas|hs|h)\b(\s+y\s+media)?/,m=>{const h=/^h/.test(m[2]),n=m[1]=="media"?.5:m[1]=="dos"?2:/^un/.test(m[1])?1:+m[1];o.min=Math.round((h?n*60:n)+(m[3]?30:0))})||
  toma(/\b(?:voy|paso|estoy|llego)(?: a \w+)? en (\d\d)\b(?!\s*(?:k|g))/,m=>{o.min=+m[1]})||
  toma(/\b(?:a eso de|cerca de|a|para|tipo|como a|sobre|despues de)\s+las\s+(una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)(\s+y\s+(?:media|cuarto))?(?:\s+(?:hs|horas|de la (?:noche|tarde)))?(?=\s*(?:[,.;!?\n]|$|gracias|porfa|por favor|si\b|y\b|te\b|soy\b|pago\b))/,m=>{o.hora=hm(num[son(m[1])],frac(m[2]))})||
  toma(/\b(?:(?:para|como|tipo|sobre|por|desde|a eso de|cerca de|despues de|paso|voy)\s+)*(?:a\s+)?(?:las|tipo)\s+(\d{1,2})(?:[:.]\s?(\d\d))?(\s*y\s*(?:media|cuarto))?(?:\s*(?:hs|h|pm|horas))?(?:\s+de la (?:noche|tarde))?\b/,m=>{const x=hm(m[1],m[2]?+m[2]:frac(m[3]));if(!x)return false;o.hora=x})||
  toma(/\b(\d{1,2})\.(\d\d)\s*(?:hs|h)\b/,m=>{const x=hm(m[1],+m[2]);if(!x)return false;o.hora=x})||
  toma(/\b(\d{1,2}):(\d\d)\s*(?:hs|h)?\b/,m=>{const x=hm(m[1],+m[2]);if(!x)return false;o.hora=x})||
  toma(/\b(\d{1,2})\s*(?:hs|pm)\b/,m=>{const x=hm(m[1],0);if(!x)return false;o.hora=x});
  // 4) Dirección: "calle 1234" o lo que venga después de "dirección"
  const D=diccionario(),esItem=w=>{const k=claves(w)[0];return!!k&&D.some(e=>e.k.length==1&&parec(k,e.k[0])<9||e.k.some(x=>x==k))};
  const CORTE=new Set("para pra pr par to pa a en es direccion domicilio envio enviar enviarlo mandar mandarlo mandame y con seria hasta porfa dirrecion dirreccion direcion favor hola buenas gracias vivo estoy dire mandan traer llevar alcanzar entrega eh ahi quiero queria retiro paso tipo pago son de".split(" "));
  const mas=/^[\s,]*(?:(?:piso|depto|dpto|dto|depa|departamento|timbre|casa|torre|lote|manzana|mz|unidad|uf|local|edificio)\b\.?(?:\s*(?!y\b|de\b|a (?:nombre|las|la|partir)\b|un\b|\d+ ?k)[\w°º]{1,3}\b[°º]?){0,3}|(?:pb|ph|planta baja|al fondo)\b(?:\s+[\w]\b)?|\d{1,2}\s*[°º]?\s*[a-h]\b|\d{1,2}(?:do|er|ro|to|mo|vo|°|º)?\s*piso\b(?:\s+[a-z]\b)?|\d{1,2}(?:do|er|ro|to|mo|vo)\b(?:\s+[a-z]\b)?|\d{1,2}[°º]|(?:entre|e\/)\s+[a-z0-9.' ]{2,30}?\s+y\s+[a-z0-9.']+(?:\s+(?!gracias|porfa|para|por|quiero|queria|y|un|una|a|es|con|si|te|pago)[a-z.']+)?|(?:esq\w*|casi)\.?\s+(?:con\s+)?[a-z0-9.']+(?:\s+(?!gracias|porfa|para|por|y)[a-z.']+)?)/;
  const alarga=e=>{let m,n=0;while(n++<6&&(m=mas.exec(p.slice(e)))&&m[0].trim().length>1)e+=m[0].length;return e};
  const calle=/((?:\b\d{1,2} de [a-z]+|\b[a-z.']+(?:[ \t]+[a-z.']+){0,5}))[ \t]+(?:al[ \t]+|n(?:ro|um|umero|°|º)?\.?[ \t]*)?(\d{2,5})\b(?![ \t]*(?:g|gr|grs|gramos|kg|kgs|k|kilos?|l|lts?|litros|min|minutos|hs?|horas|pesos|mil|lucas|%|cc)\b|[:\/]\d)/g;
  const busca=()=>{let m,dir=null;calle.lastIndex=0;
  const num2=/\bcalle\s+\d{1,3}[a-z]?\s*(?:n(?:ro|um|umero|°|º)?\.?\s*)?(?:\d{1,5})?(?:\s*entre\s+\d{1,3}\s+y\s+\d{1,3})?\b/.exec(p);
  const fecha=/\b\d{1,2} de (?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\s+(?:al\s+|n(?:ro|°|º)?\.?\s*)?\d{2,5}\b/.exec(p);
  if(fecha)dir=[fecha.index,fecha.index+fecha[0].length];else if(num2)dir=[num2.index,num2.index+num2[0].length];
  while(!dir&&(m=calle.exec(p))){let ws=[...m[1].matchAll(/\S+/g)],i=0;
   if(!/^\d/.test(m[1]))ws.forEach((w,j)=>{const ult=j==ws.length-1,an=j&&ws[j-1][0];if(ult&&w[0]=="paso"&&/^(a|para|en|calle)$/.test(an))return;if(!ult&&(w[0]=="."||/^[a-z]{4,}\.$/.test(w[0])&&!/^(avda|gral|cnel|pres|prof)\.$/.test(w[0]))||w[0]=="de"&&j==1&&an.length==1)i=j+1;else if(CORTE.has(w[0])&&!(w[0]=="de"&&j>i&&!esItem(ws[j-1][0])&&j<ws.length-1&&j>0&&!CORTE.has(ws[j-1][0]))||j<ws.length-1&&esItem(w[0])&&!/^(san|santa)$/.test(w[0])&&!(w[0]=="blanco"&&j==i))i=j+1});
   if(i>=ws.length||!/^paso$/.test(ws[i][0])&&ws.slice(i).every(w=>VACIAS.has(son(w[0]))||NEXO.has(son(w[0])))||i==ws.length-1&&(/^(pote|potes|balde|tacita|vaso)$/.test(ws[i][0])||esItem(ws[i][0])&&!/^(a|para|en|calle|direccion)$/.test(i?ws[i-1][0]:""))){calle.lastIndex=m.index+m[0].length;continue}
   dir=[m.index+ws[i].index,m.index+m[0].length]}
  if(!dir&&(m=/\b(?:(?:esquina|esq\.?)\s+(?:de\s+|en\s+)?([a-z.]+(?: [a-z.]+)? y [a-z.]+)|(?:para|a|en)\s+([a-z.]+(?: [a-z.]+)? y [a-z.]+)[\s,]*(?:esquina|esq)\b)/.exec(p))&&!(m[1]||m[2]).split(" ").some(esItem)){const v=m[1]||m[2],a=m.index+m[0].indexOf(v);dir=[a,a+v.length]}
  if(!dir&&(m=/\b(?:dirr?ecc?ion|domicilio|dire)\b(?:\s+(?:es|seria|de envio|de entrega))?\s*:?\s*([^\n,;?]{4,80})/.exec(p))&&!/^(tal|\?)/.test(m[1])){const a=m.index+m[0].length-m[1].length;dir=[a,a+m[1].length]}
  if(!dir&&(m=/\b(?:vivo en|estoy en)\s+(?!la puerta|camino|el local|casa\b)([^\n,;?]{4,60})/.exec(p))){const a=m.index+m[0].length-m[1].length;dir=[a,a+m[1].length]}
  return dir};
  const dir=busca();
  if(dir){const e=alarga(dir[1]);o.address=titulo(recorta(saca(dir[0],e)).replace(/^(?:la )?calle (?=\p{L})/iu,""));const d2=/\d/.test(o.address)&&busca();if(d2&&/\d{2}/.test(p.slice(...d2)))o.avisos.push("Nombra otra dirección: "+recorta(t.slice(...d2))+". ¿Son dos entregas?")}
  // 5) Envío o retiro
  const ret=/\b(retir\w+|busc\w+|(?<!te )(?<!les )paso|pasar|pasamos|pasaria|pasare|(?<!me )pasan?(?! (?:el|tu|me|alias|cbu)\b)|llego|yendo|voy|vamos|estoy (?:en la puerta|afuera))\b/.test(p0)||!!extra.quien,env=/\b(envi\w+|mand(?:ar|an|as|en|ame|arme|armelo|amelo|arlo|arnos)|delivery|domicilio|direccion|tra(?:er|en|erme|ermelo|igan)|alcanz\w+|llev(?:an|en|arme|armelo))\b/.test(p0);
  o.envio=o.address?true:ret?false:env?true:null;if(ret&&o.address)o.avisos.push("Nombra una dirección y también retirar. Confirmá cuál es.");
  // 6) Notas sueltas
  const notas=[];g=0;
  while(g++<4&&toma(/\b(sin (?:frutos secos|tacc|gluten|azucar|lactosa|\w+)|(?:soy |es |para )?celiac\w+)(?=[\s,.;]|$)/,(m,s)=>{notas.push(recorta(s(1)));if(/tacc|gluten|celiac|frutos secos|lactosa|azucar/.test(m[1]))o.avisos.push("Atención: "+recorta(s(1))+". Confirmalo con el cliente.")}));g=0;
  while(g++<4&&toma(/\b((?:con|agreg\w+|manda\w*|pone\w*|traigan|traeme|incluy\w+)\s+(?:\w+\s+){0,2}?(?:cuchar\w+|servillet\w+|cucuruch\w+ vacios|cubanit\w+|salsa\w*|bana\w+ de)[^\n,.;]*|(?:el )?timbre no [^\n,.;]*|toc\w+ (?:el )?timbre[^\n,.;]*|(?:no )?toc\w+ bocina[^\n,.;]*|(?:llam\w+|avis\w+|escrib\w+) (?:cuando|al|antes)[^\n,.;]*|es (?:para )?(?:un )?regalo[^\n,.;]*)/,(m,s)=>{notas.push(recorta(s(1)))}));
  toma(/\b(?:para |el |este )*(pasado manana|manana(?: a la (?:tarde|noche))?|(?:lunes|martes|miercoles|jueves|viernes|sabado|domingo)(?: que viene)?)\b/,(m,s)=>{const d=recorta(s(1));notas.push("Para "+d);o.avisos.push("Es para "+d+", no para hoy.")});
  if(extra.nota)notas.push(extra.nota);alt.forEach(a=>notas.push(a));

  // 7) Productos y sabores
  const tk=[...t.matchAll(/(\d+)\s*\/\s*(\d+)|[½¼]|\d+(?:[.,]\d+)?|\p{L}+|[^\s\p{L}\p{N}]|\n/gu)].map(x=>{const r=x[0];
   if(/^\d|[½¼]/.test(r))return{r,n:r=="½"?"1/2":r=="¼"?"1/4":r.replace(/\s/g,"").replace(",","."),k:r};
   if(!/\p{L}/u.test(r))return{r,sep:!/['($:\-]/.test(r)||r=="\n",nada:1};
   const k=r.toLowerCase()=="dl"?"del":son(r);return{r,k,y:k=="i"||k=="e"||r=="mas"}});
  const ms=[];// piezas reconocidas en orden
  const numero=x=>x&&(x.n&&/^\d+$/.test(x.n)?+x.n:num[x.k]);
  const esKg=x=>x&&/^(kilo|kg|kgs|k|kl|kilito|kilogramo)$/.test(x.k||"");
  for(let i=0;i<tk.length;){const x=tk[i],y=tk[i+1];
   if(x.r=="("){ms.push({t:"GR"});i++;continue}
   if(x.nada){if(x.sep)ms.push({t:"|"});i++;continue}
   if(x.y){ms.push({t:"y"});i++;continue}
   if(x.n){const f=x.n;let j=i+1;const kg=esKg(y)||y&&/^(de|d)$/.test(y.r.toLowerCase())&&esKg(tk[i+2]);
    const gr=y&&/^(g|gr|grs|gramo|grm)$/.test(y.k||"");
    if(/\//.test(f)){const id={"1/2":["kg12"],"1/4":["kg14"],"1/8":["kg18"],"3/4":["kg12","kg14"]}[f];
     if(id){if(kg)j=esKg(y)?i+2:i+3;ms.push({t:"P",ids:id.slice(0,1),r:f,kg});if(id[1])ms.push({t:"P",ids:[id[1]],r:f,jun:"3/4 kg"});i=j;continue}}
    else if(gr||kg){const kgs=gr?+f/1000:+f,e=Math.floor(kgs),q=kgs-e;const l=[];if(e)l.push(["kg1",e]);const fr={.5:"kg12",.25:"kg14",.125:"kg18"}[q];if(fr)l.push([fr,1]);if(q==.75&&!gr)l.push(["kg12",1],["kg14",1]);
     if(l.length){ms.push({t:"Q0"});l.forEach(([d,n],z)=>ms.push({t:"P",ids:[d],q:n,r:f,jun:z?f+" kg":""}));i+=esKg(y)||gr?2:3;continue}
     if(kgs==.75){ms.push({t:"P",ids:["p750c","p750p"],r:f});i+=2;continue}}
    if(f!="750"||!mejorEn(i)){if(/^\d{1,2}$/.test(f)&&+f){const z=tk[i+1];if(z&&/^(gusto|sabor|persona|porsion|porsione)/.test(z.k||"")){i+=2;continue}ms.push({t:"Q",n:+f,r:f});i++;continue}
     if(f!="750"){o.sobra.push(f);i++;continue}}}
   if(x.k=="media"&&y&&y.k==son("docena")){ms.push({t:"Q",n:6,r:"6"});i+=2;continue}
   const b=mejorEn(i);
   if(b){b.art=/^(el|del|al)$/i.test(tk[i-1]?.r||"");ms.push(b);i=b.fin;continue}
   const w=plano(x.r);
   if(w=="en"&&y&&/^(vez|lugar)$/.test(plano(y.r))||/^(cambia(me|le|lo|r|rme)?|saca(le|me|r)?|quita(le|me|r)?)$/.test(w)){ms.push({t:"QUITA",r:x.r});i+=w=="en"?2:1;continue}
   if(w=="agua"){const u=[...ms].reverse().find(z=>z.t=="S");if(u&&u.op.length>1&&u.op.includes("Frutilla frutada")){u.op=["Frutilla frutada"];i++;continue}}
   if(/^cambia(la|lo|las|los)$/.test(w)){ms.push({t:"MAS",r:x.r});i++;continue}
   if(w=="no"||w=="nada"&&y&&plano(y.r)=="de"){ms.push({t:"NO",r:x.r});i++;continue}
   if(/^(sean|eran|sea)$/.test(w)&&numero(y)&&(!tk[i+2]||tk[i+2].sep||/^(mejor|por|porfa|gracias)$/.test(plano(tk[i+2].r)))){ms.push({t:"SEAN",n:numero(y)});i+=2;continue}
   if(/^(sean|eran)$/.test(w)&&numero(y)){ms.push({t:"MEJ",r:x.r});i++;continue}
   if(/^otr[oa]$/.test(w)&&y&&plano(y.r)=="de"&&/^[35]$/.test(tk[i+2]?.n||"")&&[...ms].reverse().find(z=>z.t=="P")?.ids[0][0]=="b"){ms.push({t:"P",ids:["b"+tk[i+2].n],q:1,r:"balde"});i+=3;if(/^(l|lt|litro)$/.test(tk[i]?.k||""))i++;continue}
   if(/^(simple|doble)s?$/.test(w)&&ms.length&&ms[ms.length-1].t=="Q"&&ms.some(z=>z.t=="P"&&/^c[sd]$/.test(z.ids[0]))){ms.push({t:"P",ids:[w[0]=="s"?"cs":"cd"],r:x.r});i++;continue}
   if(/^(mejor|perdon|corrijo|equivoque)$/.test(w)){ms.push({t:"MEJ",r:x.r});i++;continue}
   if(/^(agreg|suma|sumar)/.test(w)){ms.push({t:"MAS",r:x.r});i++;continue}
   if(/^(primer|segund|tercer)[oa]?$/i.test(x.r)){ms.push({t:"Q",n:1,w:1,otro:1,r:x.r});i++;continue}
   if(x.k=="x"&&y&&/^\d{1,2}$/.test(y.n||"")){ms.push({t:"Q",n:+y.n,r:y.n,por:1});i+=2;continue}
   if(num[x.k]){const z=y&&num[y.k]&&y.k==son("docena");ms.push({t:"Q",n:z?num[x.k]*12:num[x.k],r:x.r,w:1,otro:/^un[oa]$/i.test(x.r)});if(z)i++;i++;continue}
   if(/^otr[oa]s?$/i.test(x.r)){ms.push({t:"Q",n:1,w:1,otro:1,mas:y&&plano(y.r)=="de",r:x.r});i++;continue}
   if(!NEXO.has(x.k)&&!VACIAS.has(x.k)&&!/^chic[oa]s$/i.test(x.r)&&![...VACIAS].some(v=>v.length>5&&dist(v,x.k)<2)&&x.k.length>1){ms.push({t:"?",r:x.r});}
   i++}
  // La frase más larga desde i que se parece a algo de la carta
  function mejorEn(i){const ks=[],hasta=[];for(let j=i;j<tk.length&&ks.length<5;j++){const x=tk[j];if(x.y||x.sep)break;if(x.nada)continue;
     if(NEXO.has(x.k)){if(!ks.length)return null;continue}
     ks.push(CHOCO.has(x.k)?"xokolate":x.k);hasta.push(j+1)}
   if(!ks.length)return null;let r=null;
   for(let n=ks.length;n;n--){const c=ks.slice(0,n);if(n==1&&(num[c[0]]||VACIAS.has(c[0])&&!/^(kilo|kg|pote|potesito)$/.test(c[0])))continue;
    if(n>1&&(num[c[0]]||VACIAS.has(c[0])&&!/^(kilo|kg|pote|potesito)$/.test(c[0])||VACIAS.has(c[n-1])&&!/^(kilo|kg|l)$/.test(c[n-1])))continue;
    const b=mejor(c);if(!b)continue;
    // Un nombre más largo pero con errores no le gana a uno corto exacto que deja algo entendible después
    if(b.d>=1&&n>1){const s=mejor(c.slice(0,-1)),u=mejor(c.slice(-1));if(s&&u&&s.d==0&&u.d==0&&(s.tipo=="P"||s.op.length==1)&&(u.tipo=="P"||u.op.length))continue}
    r={t:b.tipo,ids:b.ids,op:b.op,d:b.d,ks:c,r:tk.slice(i,hasta[n-1]).map(x=>x.r).join(" "),fin:hasta[n-1]};break}
   return r}

  const info=id=>CATALOGO.flatMap(c=>c.items).find(i=>i.id==id),conSab=x=>x.ids.some(d=>info(d).t=="sab");
  const its=[];let act=null,q=null,sue=[],desde=0;
  const nuevo=(ids,n)=>{act={ids,q:n||1,l:[],par:[]};its.push(act);return act};
  // Chocotorta y Oreo son sabor y torta: si no hay un pote abierto que los reciba, es la torta
  // Correcciones: "en vez de X poneme Y", "cambiame X por Y", "perdón, mejor medio"
  let quita=null,mej=false;const noQuiere=[];
  const comun=(a,b)=>a.op.some(n=>b.op.includes(n))||a.r==b.r;
  ms.forEach((x,i)=>{const sig=ms[i+1];
   if(x.t=="GR"){if(!(act&&conSab(act)&&sig&&sig.t=="S"&&(act.base?act.base.quedan>0:act.q>1)&&ms.slice(i).filter(z=>z.t=="GR").length+(act.base?1:0)>1))return;x={t:"Q",n:1,w:1,otro:1,r:"("}}
   if(x.t=="QUITA"){quita=x;return}
   if(x.t=="MEJ"){mej=true;return}
   if(x.t=="MAS"){mej=false;return}
   if(x.t=="SEAN"){if(act){cambios.push(`cambió la cantidad a ${x.n}`);act.q=x.n;act.fijo=1}return}
   // "chocolate no", "no quiero chocolate", "no le pongas frutilla"
   if(x.t=="NO"){const a=ms[i-1],fin=!sig||sig.t=="|"||sig.t=="MAS";if(a&&a.t=="S"&&fin){for(const c of[sue,...its.map(z=>z.l)])for(let k=c.length;k--;)if(comun(c[k],a))c.splice(k,1);noQuiere.push(a.r)}else if(sig&&sig.t=="S")sig.no=1;return}
   if(x.t=="S"&&x.no){noQuiere.push(x.r);return}
   if(x.t=="P"&&quita){quita=null;q=null;cambios.push("no quiere "+(x.ids.length==1?info(x.ids[0]).n:x.r));return}
   if(x.t=="S"&&quita){const de=[...its].reverse().find(a=>a.l.some(l=>comun(l,x)));quita=null;mej=false;q=null;
    if(de){const n=de.l.findIndex(l=>comun(l,x));de.l.splice(n,1);act=de;cambios.push("sacó "+x.r)}else o.sobra.push(x.r);return}
   if(x.t=="S"&&mej){mej=false;const u=act&&conSab(act)&&!q&&act.l.length&&ms.slice(Math.max(0,i-3),i).some(z=>z==act.l[act.l.length-1])&&act.l.pop();if(u)cambios.push(`cambió ${u.r} por ${x.r}`)}
   if(x.t=="P"&&mej){mej=false;const cu=[...its].reverse().find(a=>conSab(a));if(cu&&its.filter(conSab).length==1&&x.ids.length==1&&info(x.ids[0]).t=="sab"&&!x.jun){const an=info(cu.ids[0]).n;cu.ids=x.ids;cu.q=x.q||(q?q.n:1);cu.fijo=true;act=cu;q=null;cambios.push(`cambió ${an} por ${info(x.ids[0]).n}`);return}}
   if(x.t=="|"&&ms[i-1]&&ms[i-1].t!="MEJ")mej=false;
   if(x.t=="|"||x.t=="y"){if(x.t=="|")q=q&&q.n&&sig&&sig.t=="P"?q:null;return}
   if(x.t=="Q0"){return}
   if(x.t=="Q"&&x.w&&x.n==1&&q&&!q.w&&sig&&sig.t=="P")return;// "3 de un cuarto"
   if(x.t=="Q"){if(mej&&act&&(!sig||sig.t=="|")){mej=false;act.q=x.n;act.fijo=1;cambios.push(`cambió la cantidad a ${x.n}`);return}if(!x.otro&&!q&&act&&!act.fijo&&!act.par.length&&ms[i-1].t!="|"&&(!sig||sig.t=="|"||x.por&&sig.t!="P")){act.q=x.n;act.fijo=1;return}q=x;
    // "2 kilos, uno de chocolate y otro de limón"
    if((x.otro||act&&x.n<(act.base?.quedan??act.q)||act?.base&&x.n<=act.base.quedan)&&act&&sig&&sig.t=="S"&&conSab(act)&&(act.base||act.q>1||x.mas&&act.l.length)){const b=act.base||act;if(b==act&&!act.l.length)its.splice(its.indexOf(act),1);const qs=b.quedan??b.q;nuevo(b.ids,x.n).base=b;b.quedan=qs-x.n;q=null}
    return}
   if(x.t=="P"){
    const n=x.q||(q?q.n:1);
    if(q&&!q.w&&!x.q&&/^1\/[24]$/.test(x.r)&&q.n==1&&ms[i-1]==q)o.avisos.push(`"1 ${x.r}": lo tomé como ${x.r} kg. Si era ${q.n} kg y ${x.r}, corregilo.`);
    if(q&&q.n==3&&/^(tre|3)/.test(son(q.r))&&x.ids[0]=="kg14"&&!/1\/4|¼/.test(x.r)&&q.w)o.avisos.push('"Tres cuartos": lo tomé como 3 de 1/4 kg. Si era 3/4 kg, corregilo.');
    // "kilo y medio"
    const prev=ms[i-1],pp=ms[i-2];
    if(x.jun||prev&&prev.t=="y"&&pp&&pp.t=="P"&&pp.ids[0]=="kg1"&&/^(medio|1\/2|cuarto|1\/4)$/i.test(x.r)&&!x.kg){const a=act;nuevo(x.ids,1);act.con=a;o.avisos.push(`${x.jun||"Kilo y "+x.r}: lo separé en dos envases. Revisá cómo van los gustos.`);q=null;return}
    // "2 bombones, 1 suizo y 1 escocés" o el mismo producto nombrado de nuevo con más detalle
    if(act&&!act.l.length&&!act.par.length&&!q&&act.ids.length>1&&x.ids.every(d=>act.ids.includes(d))){act.ids=x.ids;return}
    if(act&&!act.l.length&&act.ids[0]=="p750c"&&act.ids.length>1&&/^kg/.test(x.ids[0])&&!ms.slice(ms.indexOf(act.de)+1,i).some(z=>z.t=="y"||z.t=="|")){const n0=act.fijo?act.q:n;its.pop();nuevo(x.ids,n0).fijo=1;q=null;return}
    const ya=x.art&&!q&&its.find(a=>a.ids+""==x.ids+""&&!a.l.length);if(ya){act=ya;act.con=null;return}
    nuevo(x.ids,n).fijo=!!(q||x.q);act.de=x;if(sue.length&&conSab(act)){act.l=sue;sue=[]}q=null;return}
   if(x.t=="S"){
    const torta=info("tch")&&x.op[0]=="Chocotorta"&&(!act||q||!conSab(act));
    if(torta){nuevo(["tch"],q?q.n:1);q=null;return}
    if(!act){sue.push(x);return}
    if(!conSab(act)||act.ids.length>1&&!q){// variantes: "3 palitos, 2 de limón y 1 de uva"
     if(q&&act.ids.some(d=>info(d).v)){if(act.l.length){act.par.push({q:act.q,l:act.l});act.l=[];act.q=1}act.par.push({q:q.n,l:[x]});q=null}else if(act.par.length)act.par[act.par.length-1].l.push(x);else act.l.push(x);return}
    q=null;
    const a=act.con&&act.con.l.length<info(act.con.ids[0]).max?act.con:act;a.l.push(x);return}
   if(x.t=="?")q=null;
   if(x.t=="?")o.sobra.push(x.r)});
  if(sue.length)o.sobra.push(...sue.map(s=>s.r));
  const mapSab=l=>{const r=[],v=new Set();l.forEach(x=>{if(!x.op.length){o.sobra.push(x.r);return}const c=x.op.join();if(v.has(c))return;v.add(c);r.push(x.op.length==1?{n:x.op[0]}:{op:x.op,t:x.r})});return r};
  // Elige producto y variante por las palabras que coinciden ("palito de uva" -> Palito de agua, Uva)
  function variante(ids,l){const ks=[...new Set(l.flatMap(x=>x.op.length==1&&x.ks.length==1&&!x.op[0].includes("c/")&&x.d==0&&x.ks[0].length<4?claves(x.op[0]):x.ks))];let b=[],mx=0;
   for(const d of ids){const it=info(d);for(const v of it.v||[""]){const vk=claves(it.n+" "+v),pt=ks.filter(k=>vk.some(z=>parec(k,z)<9)).length;if(!pt&&ks.length)continue;
     const s=pt*10-claves(v).length;if(s>mx||!b.length){mx=s;b=[]}if(s==mx)b.push([d,v])}}
   return b}
  // "3 kilos: 1 kilo de..., 1 kilo de...": el total no es un envase más
  for(const a of[...its])if(a.q>1&&!a.l.length&&conSab(a)&&its.filter(z=>z!=a&&z.ids+""==a.ids+""&&its.indexOf(z)>its.indexOf(a)).reduce((n,z)=>n+z.q,0)==a.q)its.splice(its.indexOf(a),1);
  its.forEach(a=>{const ps=a.par.length?a.par:[{q:a.q,l:a.l}];
   if(a.par.length&&a.par.reduce((s,z)=>s+z.q,0)!=a.q&&a.q>1)o.avisos.push(`Pidió ${a.q} pero el detalle suma ${a.par.reduce((s,z)=>s+z.q,0)}.`);
   ps.forEach(z=>{const it={ids:a.ids,id:a.ids.length==1?a.ids[0]:"",q:z.q,s:[],v:"",vs:null};
    if(it.id&&info(it.id).t=="sab"){it.s=mapSab(z.l);const mx=info(it.id).max;if(it.s.length>mx)it.pasa=it.s.length;}
    else if(it.id&&!info(it.id).v){z.l.forEach(s=>o.sobra.push(s.r))}
    else{const c=z.l.length||it.id?variante(a.ids,z.l):[];const di=[...new Set(c.map(e=>e[0]))];
     if(di.length==1&&z.l.length){it.id=di[0];it.ids=di;const vs=c.map(e=>e[1]).filter(Boolean);if(vs.length==1)it.v=vs[0];else if(vs.length)it.vs=vs}
     else if(!it.id&&z.l.length&&a.ids.some(d=>info(d).t=="sab")){it.s=mapSab(z.l)}
     else if(z.l.length){if(di.length)it.ids=di;it.t=z.l.map(s=>s.r).join(" ")}}
    o.items.push(it)})});
  // Las preguntas se leen como pedido solo si no hay otra cosa: "tenés 1 kg de limón?"
  if(!o.items.length&&extra.length&&!leer.dentro){leer.dentro=1;try{const r=leer(extra.filter(e=>/\?/.test(e)&&!/cu[aá]nto|precio|cu[aá]l|qu[eé] /i.test(e)).join("\n").replace(/\?/g,"").replace(/ten[eé]s|tienen|hay/gi,""));o.items=r.items}finally{leer.dentro=0}}
  extra.forEach(e=>o.avisos.push(/\?/.test(e)?"Pregunta: "+recorta(e):e+"."));
  if(noQuiere.length)o.avisos.unshift(`Dijo que no quiere: ${[...new Set(noQuiere)].join(", ")}. No lo puse.`);
  if(/\bal[eé]rgi|\bme hace mal/.test(p0))o.avisos.unshift("Atención: habla de una alergia o de algo que le hace mal. Leé el mensaje.");
  if(/\bsurtid|\bvariad|\bque (?:me )?recomiend|\bque elij/.test(p0))o.avisos.push("Pide surtido o que elijan ustedes: completá lo que falta.");
  if(/\bcancel|\banul/.test(p0))o.avisos.unshift("Habla de cancelar. Leé el mensaje antes de registrar.");
  if(cambios.length)o.avisos.unshift(`El cliente corrigió el pedido: ${cambios.join(", ")}. Ya está aplicado, revisalo.`);
  else if(corrige)o.avisos.unshift("Parece que el cliente corrigió algo. Revisá el mensaje.");
  // Firma al final ("... retiro, Martín"): una o dos palabras sueltas que no son nada de la carta ni siguen a un gusto
  if(!o.name){const sg=t.split(/[\n,.;!?]+/).map(recorta).filter(Boolean),f=sg[sg.length-1]||"",an=claves(sg[sg.length-2]||"");
   if(sg.length>1&&/^\p{L}{3,}( \p{L}{3,})?$/u.test(f)&&f.split(" ").every(w=>o.sobra.includes(w))&&(!an.some(k=>D.some(e=>e.k.some(z=>z.length>3&&parec(k,z)<9)))||t.slice(0,t.lastIndexOf(f)).replace(/\n {4,}\s*$/,"?").trimEnd().match(/[.?!]$/)&&!/\b(llamar|tocar|avisar|traer|pasar|esperar)$/.test(plano(f))&&o.avisos.push(`Tomé “${f}” como el nombre. Si no lo es, corregilo.`))){o.name=titulo(f);o.sobra=o.sobra.filter(w=>!f.split(" ").includes(w))}}
  o.sobra=[...new Set(o.sobra)];o.note=notas.join(". ");return o}
 return{leer,son}})();
