// Prueba del lector de pedidos escritos a mano: node pruebas/leer.js
// Compara lo que entiende de pruebas/mensajes.txt (mensajes inventados) con pruebas/esperado.txt.
// Con "guardar" al final, deja lo que entiende ahora como lo esperado. No se publica con la web.
const fs=require("fs"),vm=require("vm"),path=require("path"),d=__dirname,lee=f=>fs.readFileSync(path.join(d,f),"utf8");
vm.runInThisContext(lee("../public/catalog.js")+"\n"+lee("../public/leer.js")+";globalThis.L=LEER;globalThis.C=CATALOGO");
const nom=id=>C.flatMap(c=>c.items).find(i=>i.id==id)?.n;
const msgs=[];let b=null;for(const l of lee(process.argv[3]||"mensajes.txt").trim().split("\n")){if(l=="---"){msgs.push(b.join("\n"));b=null}else if(b)b.push(l);else if(l[0]=="[")b=[l];else msgs.push(l.replace(/\\n/g,"\n"))}
const ver=m=>{const r=L.leer(m);return["» "+m,...r.items.map(i=>`   ${i.q} x ${nom(i.id)||"¿"+i.ids.map(nom).join(" o ")+"?"}: ${i.s.map(s=>s.n||`¿${s.op.join(" o ")}?`).join(", ")||i.v||(i.vs?`¿${i.vs.join(" o ")}?`:"-")}`),
 "   "+JSON.stringify(Object.fromEntries(["name","phone","envio","address","hora","min","pay","note","avisos","sobra"].map(k=>[k,r[k]]).filter(([,v])=>v!==""&&v!=null&&(!Array.isArray(v)||v.length))))].join("\n")};
const sale=msgs.map(ver),f=path.join(d,"esperado.txt");
if(process.argv[2]=="ver")console.log(sale.join("\n"));
else if(process.argv[2]=="guardar")fs.writeFileSync(f,sale.join("\n\n")+"\n");
else{const e=lee("esperado.txt").trim().split(/\n\n(?=» )/),mal=sale.filter((s,i)=>s!=e[i]);console.log(mal.length?mal.join("\n\n"):"");console.log(`${sale.length-mal.length} de ${sale.length} mensajes bien`);process.exit(mal.length?1:0)}
