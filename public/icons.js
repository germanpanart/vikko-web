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
 if(flow)top=`<path ${C} d="M14 23c-3-4 1-8 5-6-1-5 4-8 7-5 2-4 9-2 7 3 4 0 5 6 1 8z"/><path ${S} d="M25 6c2 1 2 4-1 5"/>`;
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
 joy:palito(W,`<path ${A} d="M15 26l18-12v14a9 9 0 0 1-18 0z"/>`),
 cuo:`<path ${S} d="M24 34v10"/><path ${A} d="M24 36C12 28 8 21 10 15c2-6 10-7 14-1 4-6 12-5 14 1 2 6-2 13-14 21z"/><path ${S} d="M16 16c1-2 3-3 5-2"/>`,
 bb:`<path ${S} d="M24 33v11"/><circle ${A} cx="24" cy="21" r="12"/><path ${S} d="M14 17c3 2 5-2 8 0s5-2 8 0 3 1 4 0"/>`,
 bc:`<path ${S} d="M24 33v11"/><circle ${A} cx="24" cy="21" r="12"/><path ${S} d="M18 15h.1M26 13h.1M30 20h.1M20 23h.1M27 27h.1M17 29h.1"/>`,
 max:palito(A,`<path ${C} d="M15 12a9 9 0 0 1 18 0v6c-3 2-6-1-9 1s-6-1-9 1z"/>`),
 tac:`<path ${C} d="M13 22c0-4 5-7 11-7s11 3 11 7"/><path ${W} d="M10 22h28v4a14 14 0 0 1-28 0z"/><path ${S} d="M38 25c4 0 5 5 0 6M30 14l5-8"/>`,
 p750c:`<path ${C} d="M11 14h26v4H11z"/><path ${W} d="M12 18h24l-2 21a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z"/><path ${S} d="M17 27h14M19 32h10"/>`,
 p750p:`<path ${A} d="M11 14h26v4H11z"/><path ${W} d="M12 18h24l-2 21a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z"/><path ${S} d="M24 24l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4z"/>`,
 b3:`<path ${S} fill="none" d="M12 18c0-12 24-12 24 0"/><path ${W} d="M9 18h30l-3 23a3 3 0 0 1-3 2H15a3 3 0 0 1-3-2z"/><path ${C} d="M10 24h28l-1 7H11z"/>`,
 b5:`<path ${S} fill="none" d="M11 16c0-13 26-13 26 0"/><path ${W} d="M7 16h34l-3 25a3 3 0 0 1-3 2H13a3 3 0 0 1-3-2z"/><path ${A} d="M8 22h32l-1 8H9z"/>`,
 alm:`<path ${C} d="M8 34 38 18v14L8 40z"/><path ${W} d="M8 34 38 18 30 14 8 30z"/><path ${A} d="M20 25c1-2 4-2 4 0-1 1-3 1-4 0zm8-4c1-2 4-2 4 0-1 1-3 1-4 0z"/>`,
 besc:`<path ${A} d="M9 36c0-10 7-18 15-18s15 8 15 18z"/><path ${S} d="M7 36h34"/><path ${C} d="M20 18c0-5 8-5 8 0"/>`,
 bsui:`<path ${A} d="M9 36c0-10 7-18 15-18s15 8 15 18z"/><path ${S} d="M7 36h34M12 27c3 2 4-2 7 0s4-2 7 0 4-2 7 0 3 1 3 0"/>`,
 tri:`<path ${W} d="M8 18h32v20H8z"/><path ${C} d="M8 25h32v6H8z"/><path ${A} d="M8 31h32v7H8z"/>`,
 tfr:torta(`<path ${A} d="M24 18c-4-1-6-5-4-9 2-2 6-2 8 0 2 4 0 8-4 9z"/><path ${S} d="M21 8l3 2 3-2"/>`),
 tor:torta(`<circle ${A} cx="17" cy="14" r="4"/><circle ${A} cx="31" cy="14" r="4"/><circle ${C} cx="24" cy="12" r="4"/>`),
 tti:torta(`<path ${S} d="M16 13h.1M22 10h.1M28 13h.1M33 10h.1M19 7h.1M26 6h.1"/>`),
 tta:torta(`<circle ${A} cx="24" cy="12" r="6"/><path ${S} d="M21 9h.1M26 13h.1"/>`),
 tch:torta(`<path ${A} d="M14 15h20v-3H14z"/><path ${C} d="M16 12h16V9H16z"/>`)
};
return id=>D[id]?`<svg viewBox="0 0 48 48" aria-hidden="true">${D[id]}</svg>`:"";
})();
