// Prueba de public/precios.js: node pruebas/precios.js
const fs=require("fs"),vm=require("vm"),path=require("path"),lee=f=>fs.readFileSync(path.join(__dirname,"../public",f),"utf8");
vm.runInThisContext("const DEMO=null,FOTOS={};"+["catalog.js","config.js","carta.js","clientela.js","precios.js"].map(lee).join("\n")+";globalThis.R=PRECIOS.revisar;globalThis.C=CATALOGO;globalThis.A=aplicarCarta;globalThis.T=CLI.TITULO");
let n=0,mal=0;const it=(q,n,sub,b)=>({q,n,d:"",sub,...(b?{b}:{})}),va=(t,items,re,x={},promos=[])=>{n++;const r=R({origin:"Web",delivery:"Retiro en el local",items,...x},promos);if(re?!re.test(r):r){mal++;console.log("MAL",t,"→",r)}};
va("toda la carta",C.flatMap(c=>c.items).map(i=>it(2,i.n,i.p*2)),null);
va("$1",[it(1,"1 kg",1)],/dice \$1 y corresponde \$18\.000/);va("cantidad",[it(3,"1 kg",18000)],/corresponde \$54\.000/);
va("inventado",[it(1,"1 kg especial",10)],/no está en la carta/);va("raro",[it("x",5,0),null],/no se entiende/);va("cantidad cero",[it(0,"1 kg",0)],/no se entiende/);
va("mostrador",[it(1,"Importe suelto",10)],null,{origin:"Mostrador"});
va("regalo",[it(1,"1 kg",18000),it(1,"1/4 kg de regalo",0,"premio")],null);va("regalo grande",[it(1,"1 kg",0,"premio")],/no es el regalo/);
va("descuento",[it(1,"1 kg",18000),it(1,T.primera,-1800,"primera")],null);va("producto como descuento",[it(1,"1 kg",1,"primera")],/no es un descuento/);
const P=[{title:"2 kg",price:30000,items:[{id:"kg1",q:2},{id:"envio",p:32000}]}],E={delivery:"Envío a domicilio"};
va("promo",[it(2,"PROMO · 2 kg",60000)],null,{},P);va("promo envío",[it(1,"PROMO · 2 kg",32000)],null,E,P);va("promo falsa",[it(1,"PROMO · 2 kg",5)],/corresponde \$30\.000/,{},P);
va("promo de otro día",[it(1,"PROMO · x",5)],/no es una promo/,{},P);va("promos sin leer",[it(1,"PROMO · x",5)],null,{},null);
A([{key:"precio|kg1",value:20000}]);va("precio editado",[it(1,"1 kg",20000)],null);va("precio viejo",[it(1,"1 kg",18000)],/Si cambiaste el precio/);
console.log(`${n-mal} de ${n} bien`);process.exit(mal?1:0);
