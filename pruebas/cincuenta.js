// Medición con 50 mensajes difíciles: node pruebas/cincuenta.js
// Lo esperado (cincuenta.json) se escribió antes de probarlos. Muestra cada diferencia y qué avisó la caja.
const fs=require("fs"),vm=require("vm"),d=__dirname+"/";
vm.runInThisContext(["../public/catalog.js","../public/leer.js"].map(f=>fs.readFileSync(d+f,"utf8")).join("\n")+";globalThis.L=LEER");
const pl=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9+]+/g," ").replace(/^(calle|la calle) /,"").trim(),ord=t=>t.split(";").filter(Boolean).map(x=>{const[a,b]=x.split("=");return a+"="+(b||"").split("|").map(pl).sort().join("|")}).sort().join(" ; ");
let ok=0;const casos=JSON.parse(fs.readFileSync(d+(process.argv[2]||"cincuenta")+".json"));casos.forEach(([m,e],k)=>{const r=L.leer(m),dif=[];
 const its=r.items.map(i=>`${i.q} ${i.id||"?"+i.ids.join("/")}=${i.s.map(s=>s.n||"?"+s.t).join("|")||i.v}`).join(";");
 if(ord(its)!=ord(e.i))dif.push(`productos: ${its||"nada"}`);
 const c=(k,v,w)=>{if(w!==undefined&&pl(v)!=pl(w))dif.push(`${k}: ${v||"nada"} (era ${w})`)};
 if(e.e!==undefined&&r.envio!==!!e.e)dif.push("entrega: "+r.envio);c("dirección",r.address,e.a);c("hora",r.hora,e.h);c("nombre",r.name,e.n);c("teléfono",r.phone,e.t);c("pago",r.pay,e.p);
 if(!e.a&&r.address)dif.push("dirección de más: "+r.address);if(!e.n&&r.name)dif.push("nombre de más: "+r.name);if(!e.h&&r.hora)dif.push("hora de más: "+r.hora);
 if(e.s&&!r.sobra.join(" ").includes(e.s))dif.push("no avisó "+e.s);
 if(!dif.length){ok++;return}
 console.log(`${k+1}. ${m.replace(/\n/g," / ")}\n   MAL ${dif.join(" · ")}\n   avisó: ${[...r.avisos,r.sobra.length?"no entendí "+r.sobra.join(", "):"",r.items.some(i=>i.s.length>(CATALOGO.flatMap(c=>c.items).find(z=>z.id==i.id)||{}).max)?"gustos de más":""].filter(Boolean).join(" / ")||"NADA"}${r.note?" · nota: "+r.note:""}`)});
console.log(`${ok} de ${casos.length} como se esperaba`);
