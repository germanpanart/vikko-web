// Prueba de supabase/clientela.sql en un Postgres en memoria. Uso, desde la raíz del repo: npm i --no-save @electric-sql/pglite && node pruebas/clientela.mjs
import {PGlite} from '@electric-sql/pglite';import fs from 'fs';
const S='supabase/',db=new PGlite(),r=async(q,p)=>(await db.query(q,p)).rows;let mal=0,n=0;
const eq=(t,a,b)=>{n++;if(JSON.stringify(a)!=JSON.stringify(b)){mal++;console.log('MAL',t,JSON.stringify(a),'esperado',JSON.stringify(b))}};
await db.exec(`create role anon;create role authenticated;create schema auth;create function auth.jwt() returns jsonb language sql stable as $$select coalesce(nullif(current_setting('app.j',true),''),'{}')::jsonb$$;grant usage on schema auth,public to anon,authenticated;create publication supabase_realtime;`);
for(const f of['schema','carta','promos','seguimiento','clientela','clientela'])await db.exec(fs.readFileSync(S+f+'.sql','utf8'));
const como=async(rol,f)=>{await db.exec(`set role ${rol};set app.j='${rol=='authenticated'?'{"email":"TU_EMAIL@ejemplo.com"}':''}'`);try{return await f()}finally{await db.exec("reset role;set app.j=''")}};
const falla=async f=>{try{await f();return false}catch(e){return e.message}};
for(const[a,b]of[['11 5555-0101','1155550101'],['+54 9 11 5555 0101','1155550101'],['011 15 5555 0101','1155550101'],['15 5555 0101','1155550101'],['55550101','1155550101'],['0221 15 555 0101','2215550101'],['123',null],[null,null]])eq('tel '+a,(await r('select public.vk_tel($1) t',[a]))[0].t,b);
let k=0;const id=()=>`00000000-0000-4000-8000-${String(++k).padStart(12,'0')}`;
const it=(q,n,sub,b,d='Limón, Oreo')=>({q,n,d,sub,...(b?{b}:{})});
const pedir=async(tel,items,x={})=>{const o={id:id(),phone:tel,name:'Ana',items,total:items.reduce((a,i)=>a+(i?.sub||0),0),...x};
 await como('anon',()=>r(`insert into public.orders(id,origin,name,phone,items,total,promos,aviso) values($1,'Web',$2,$3,$4,$5,$6,'trampa')`,[o.id,o.name,o.phone,JSON.stringify(items),o.total,x.promos??null]));
 return{id:o.id,aviso:(await r('select aviso from public.orders where id=$1',[o.id]))[0].aviso}};
const rev=(q,t,b)=>como('anon',async()=>(await r('select public.revisar_beneficio($1,$2,$3) x',[q,t,b]))[0].x);
const cfg=(q,v)=>como('authenticated',()=>r(`insert into public.ajustes(key,value) values($1,$2) on conflict(key) do update set value=excluded.value`,['cli|'+q,JSON.stringify(v)]));
const res=()=>como('authenticated',async()=>(await r('select public.clientes_resumen() x'))[0].x),cl=async t=>(await res()).clientes.find(c=>c.tel==t);
const hoy=(await r('select public.vk_hoy()::text h'))[0].h,mas=d=>new Date(Date.parse(hoy)+d*864e5).toISOString().slice(0,10);
// apagado
for(const q of['primera','vuelve','premio','otra'])eq('apagado '+q,await rev(q,'1155550101',20000),'apagado');
eq('descuento con todo apagado',(await pedir('1155550901',[it(1,'1 kg',18000),it(1,'D',-1800,'primera')])).aviso,'No le corresponde el descuento del primer pedido.');
eq('pedido común',(await pedir('1155550101',[it(1,'1 kg',18000)])).aviso,null);
eq('descuento inventado',(await pedir('1155550902',[it(1,'1 kg',18000),it(1,'x',-9000)])).aviso,'Tiene un descuento que no salió de la caja.');
eq('total falso',(await pedir('1155550903',[it(1,'1 kg',18000)],{total:100})).aviso,'El total no coincide con los productos.');
// primera
const P={on:true,valor:10,min:10000,hasta:mas(30),tope:2,desde:new Date().toISOString()};await cfg('primera',P);
eq('sin tel',await rev('primera',null,null),null);eq('min',await rev('primera','1155550201',9000),'min');eq('ya compró',await rev('primera','+5491155550101',20000),'ya');eq('nuevo',await rev('primera','1155550201',10000),null);
eq('ok',(await pedir('1155550201',[it(1,'1 kg',18000),it(1,'D',-1800,'primera')])).aviso,null);
eq('repite',(await pedir('011 15 5555 0201',[it(1,'1 kg',18000),it(1,'D',-1800,'primera')])).aviso,'No le corresponde el descuento del primer pedido.');
eq('usos',(await res()).usos.primera,2);eq('tope',await rev('primera',null,null),'tope');
await cfg('primera',{...P,tope:50});eq('exagerado',(await pedir('1155550202',[it(1,'1 kg',18000),it(1,'D',-5000,'primera')])).aviso,'El descuento es mayor al publicado.');
eq('sobre promo',(await pedir('1155550203',[it(1,'PROMO · x',18000),it(1,'D',-1800,'primera')])).aviso,'No le corresponde el descuento del primer pedido.');
await cfg('primera',{...P,hasta:mas(-1)});eq('terminó',await rev('primera',null,null),'termino');
// casilla y volver
const a=await pedir('1155550301',[it(2,'1/2 kg',20000)],{promos:true});eq('acepta',(await cl('1155550301')).acepta,true);eq('no acepta',(await cl('1155550101')).acepta,false);
await cfg('vuelve',{on:true,valor:15,dias:7});eq('sin mensaje',await rev('vuelve','1155550301',9e4),'no');
await como('authenticated',()=>r(`insert into public.clientes(tel,escrito) values('1155550301',$1) on conflict(tel) do update set escrito=excluded.escrito`,[hoy]));
eq('con mensaje',await rev('vuelve','1155550301',9e4),null);eq('usa',(await pedir('1155550301',[it(1,'1 kg',18000),it(1,'D',-2700,'vuelve')])).aviso,null);eq('dos veces',await rev('vuelve','1155550301',9e4),'ya');
await r(`update public.clientes set escrito=$1 where tel='1155550301'`,[mas(-8)]);eq('vencido',await rev('vuelve','1155550301',9e4),'no');
// tarjeta
await cfg('tarjeta',{on:true,meta:5,premio:'1/4 kg',desde:'2026-01-01T00:00:00Z'});
const mia=ids=>como('anon',async()=>(await r('select public.mi_tarjeta($1) x',[ids]))[0]?.x??null);
const t=await pedir('1155550401',[it(5,'1 kg',90000),it(3,'Cuore',5700)]);eq('sin entregar',await mia([t.id]),null);
await como('authenticated',()=>r(`update public.orders set status='Entregado',paid=true where id=$1`,[t.id]));
eq('tarjeta',await mia([t.id]),{kg:5,libres:1});eq('regalo ok',await rev('premio','1155550401'),null);eq('regalo ajeno',await rev('premio','1155550101'),'no');
eq('canje',(await pedir('1155550401',[it(1,'1/2 kg',10000),it(1,'1/4 kg de regalo',0,'premio')])).aviso,null);eq('sin más',await mia([t.id]),{kg:5,libres:0});
eq('canje doble',(await pedir('1155550401',[it(1,'1/2 kg',10000),it(1,'1/4 kg de regalo',0,'premio')])).aviso,'El regalo de la tarjeta no le corresponde.');
const c=await cl('1155550401');eq('resumen',[c.suele,c.gusto,c.pedidos,c.ultimo],['1/2 kg','Limón',3,hoy]);
// datos raros no rompen nada
await pedir('1155550501',[{q:'x',n:5,d:null,sub:0},'hola',null],{total:0});eq('raro',(await cl('1155550501')).pedidos,1);
// permisos
eq('anon no lee clientes',!!await falla(()=>como('anon',()=>r('select * from public.clientes'))),true);
for(const f of["public.clientes_resumen()","public.vk_tarjeta('1155550401')","public.vk_mal('primera','1',1)","public.vk_cfg('primera')"])eq('anon '+f,/permission denied/.test(await falla(()=>como('anon',()=>r('select '+f)))),true);
await db.exec("delete from public.staff");eq('no staff',/Sin permiso/.test(await falla(res)),true);
console.log(`${n-mal} de ${n} bien`);
