// Dibujos de cada producto (SVG de línea, color de la marca).
// Trazo = color oliva, relleno claro = crema, acento = caramelo.
const ICONO=(()=>{
const S='class="st"',C='class="cr st"',A='class="ac st"',W='class="wh st"';
const circ=(x,y,r,cls=C)=>`<circle ${cls} cx="${x}" cy="${y}" r="${r}"/>`;
// montaña de helado (con una bola de otro color arriba si n>1)
const monte=(n,y=0)=>`<g transform="translate(0 ${y})"><path ${C} d="M11 22c-1-6 3-10 7-9 1-5 10-6 12-1 5-1 8 4 7 10z"/>${n>1?`<path ${A} d="M19 14c0-5 3-7 6-7s6 3 5 7c-3 1-8 1-11 0z"/>`:""}${n>2?`<path ${S} d="M15 17c1-1 2-1 3 0m11 0c1-1 2-1 3 0"/>`:""}</g>`;
// pote de helado por kilo, más chico según el tamaño
const pote=(k,n)=>`<g transform="translate(24 26) scale(${k}) translate(-24 -26)">${monte(n)}<path ${W} d="M10 21h28l-3 20a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2z"/><path ${S} d="M12 27h24"/></g>`;
const cono=(n,flow)=>{let top;
 if(flow)top=`<path ${A} d="M15 24c-5-1-6-7-2-9-1-4 2-7 5-7 0-3 4-4 5-8 3 3 3 5 5 7 2 1 4 3 4 6 4 1 5 5 3 7 2 3 0 5-4 4z"/>${circ(20,15,3.6)}`;
 else top=n==1?circ(24,16,9):n==2?circ(24,10,7,A)+circ(24,19,8):circ(24,6,5)+circ(24,12,6.5,A)+circ(24,20,7.5);
 return top+`<path ${W} d="M15 23h18l-9 20z"/><path ${S} d="M18 26l9 7M23 26l5.5 4.5M19 31l4.5 4"/>`};
const vaso=n=>`<path ${S} d="M34 4l-6 14"/>${monte(n,1)}<path ${W} d="M10 22h28l-3 18a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2z"/><path ${S} d="M12 28h24"/>`;
const palito=(fill,extra="")=>`<path ${S} d="M24 36v9"/><rect ${fill} ${S} x="15" y="5" width="18" height="32" rx="9"/>${extra}`;
const torta=top=>`${top}<path ${W} d="M8 24h32v14a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z"/><path ${S} d="M8 31c4 3 8-3 12 0s8-3 12 0 6 1 8-1"/><path ${C} d="M8 24c0-3 4-5 16-5s16 2 16 5c-2 2-4 0-6 2s-4-1-6 1-4-1-6 1-4-1-6 1-4-2-8-5z"/>`;
const D={
 kg1:pote(1,3),kg12:pote(.88,2),kg14:pote(.78,2),kg18:pote(.7,1),
 cs:cono(1),cd:cono(2),cu:cono(3),flow:cono(1,1),
 vc:vaso(1),vm:vaso(2),
 pa:palito(A),
 pc:palito(W,`<path ${A} d="M15 21h18v7a9 9 0 0 1-18 0z"/>`),
 pg:palito(C,`<path ${S} d="M20 12v1m7 2v1m-5 5v1m6 3v1m-8 3v1"/>`),
 joy:`<path ${S} d="M24 35v10"/>${circ(24,20,15,A)}<path ${C} d="M14 21c7 2 13 2 20 0 1 7-4 11-10 11s-11-4-10-11z"/><path ${S} d="M19 12v4M29 12v4"/>`,
 cuo:`<path ${S} d="M24 34v10"/><path ${A} d="M24 37C14 33 7 25 8 15 9 6 19 4 24 11c5-7 15-5 16 4 1 10-6 18-16 22z"/><path d="M13 16c0-3 2-5 4-6" stroke="#fffdf4" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>`,
 bb:palito(A,`<path ${C} d="M23 5c6-1 10 3 10 9v4c-3 1-4-1-4-3-3 0-4-2-4-4-2-1-3-3-2-6z"/>`),
 bc:palito(A,`<path ${C} d="M23 5c6-1 10 3 10 9v4c-3 1-4-1-4-3-3 0-4-2-4-4-2-1-3-3-2-6z"/><path d="M20 15h.1M20 24h.1M27 22h.1M24 30h.1M29 29h.1" stroke="#e8c48f" stroke-width="3" stroke-linecap="round"/>`),
 max:palito(A,`<path ${C} d="M23 5c6-1 10 3 10 9v4c-3 1-4-1-4-3-3 0-4-2-4-4-2-1-3-3-2-6z"/><path d="M19 27v-12" stroke="#fffdf4" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>`),
 tac:`<path ${A} d="M10 19h28l-3 18a4 4 0 0 1-4 3H17a4 4 0 0 1-4-3z"/><path ${W} d="M13 10h22l3 5H10z"/><path ${W} d="M9 14h30a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z"/><path ${W} d="M16 26h16v7H17z"/>`,
 p750c:`<path ${C} d="M11 14h26v4H11z"/><path ${W} d="M12 18h24l-2 21a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z"/><path ${S} d="M17 27h14M19 32h10"/>`,
 p750p:`<path ${A} d="M11 14h26v4H11z"/><path ${W} d="M12 18h24l-2 21a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z"/><path ${S} d="M24 24l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4z"/>`,
 b3:`<path ${S} fill="none" d="M12 18c0-12 24-12 24 0"/><path ${W} d="M9 18h30l-3 23a3 3 0 0 1-3 2H15a3 3 0 0 1-3-2z"/><path ${C} d="M10 24h28l-1 7H11z"/>`,
 b5:`<path ${S} fill="none" d="M11 16c0-13 26-13 26 0"/><path ${W} d="M7 16h34l-3 25a3 3 0 0 1-3 2H13a3 3 0 0 1-3-2z"/><path ${A} d="M8 22h32l-1 8H9z"/>`,
 alm:`<path ${C} d="M12 13h25v10H12z"/><path ${A} d="M11 14c1-5 4-2 6-4s4 1 6-1 4 2 7 1 6-1 8 4c-3 3-5 0-8 1s-5 1-7 0-4 2-6 0-4 1-6-1z"/><path ${C} d="M8 28h29v11H8z"/><path ${A} d="M7 29c1-5 4-2 7-4s5 1 7-1 5 2 8 1 7-1 9 4c-3 3-6 0-9 1s-5 1-8 0-5 2-7 0-5 1-7-1z"/>`,
 besc:`<path ${A} d="M8 37c0-13 7-22 16-22s16 9 16 22z"/><path d="M24 15c-5 4-9 9-10 16M24 15c-1 6-3 11-2 17M24 15c5 4 6 9 6 15M24 15c6 2 10 7 12 13" fill="none" stroke="#fffdf4" stroke-width="1.8" stroke-linecap="round"/><path ${S} d="M5 37h38"/>`,
 bsui:`<path ${A} d="M5 21l22-9 16 7-21 10z"/><path ${A} d="M5 21l17 8v12L5 32z"/><path ${C} d="M22 29l21-10v12L22 41z"/><path ${W} d="M22 33l21-10v4L22 37z"/>`,
 tri:`<path ${W} d="M8 18h32v20H8z"/><path ${C} d="M8 25h32v6H8z"/><path ${A} d="M8 31h32v7H8z"/>`,
 tfr:torta(`<path ${A} d="M24 18c-4-1-6-5-4-9 2-2 6-2 8 0 2 4 0 8-4 9z"/><path ${S} d="M21 8l3 2 3-2"/>`),
 tor:torta(`<circle ${A} cx="17" cy="14" r="4"/><circle ${A} cx="31" cy="14" r="4"/><circle ${C} cx="24" cy="12" r="4"/>`),
 tti:torta(`<path ${S} d="M16 13h.1M22 10h.1M28 13h.1M33 10h.1M19 7h.1M26 6h.1"/>`),
 tta:torta(`<circle ${A} cx="24" cy="12" r="6"/><path ${S} d="M21 9h.1M26 13h.1"/>`),
 tch:torta(`<path ${A} d="M14 15h20v-3H14z"/><path ${C} d="M16 12h16V9H16z"/>`)
};
// Colores reales de cada producto: [claro, acento, blanco] = clases cr, ac, wh
const N="#5a3420",R="#f3b1b6",K="#e8bd7c",P={
 kg1:[R,N],kg12:[R,N],kg14:["#f8e39f",N],kg18:[R],cs:[R,,K],cd:[R,N,K],cu:[R,N,K],vc:["#f8e39f"],vm:[R,N],
 pa:[,"#f79a3c"],pc:[,"#f8e39f",N],pg:["#fbf3dc"],joy:["#fffaf0","#f3a9cb"],cuo:[,N],bb:["#d49a55",N],bc:["#fdf3dc",N],max:["#fdf3ea","#f4a6bc"],flow:["#fdf3dc",N,K],tac:[,"#f0a9cf"],
 p750c:["#4a342a"],p750p:[,"#4a342a"],b3:[R],b5:[,"#c98a4b"],
 alm:["#fdf6e6","#d9a05a"],besc:[,N],bsui:["#b9805a",N],tri:["#fffaf0","#f3a9cb","#a8745a"],
 tfr:["#e5484b","#e5484b","#f6c3d8"],tor:["#3a2a24","#3a2a24"],tti:["#9a5836",,"#f3e3cc"],tta:["#c9955a",N],tch:["#fdf3e0",N,"#c99a72"]};
const tinta=id=>(P[id]||[]).map((c,i)=>c?`--${["cr","ac","wh"][i]}:${c}`:"").filter(Boolean).join(";");
return id=>D[id]?`<svg style="${tinta(id)}" viewBox="0 0 48 48" aria-hidden="true">${D[id]}</svg>`:"";
})();
