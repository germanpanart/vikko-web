// Copa Vikko en 3D de la portada. Se dibuja en la placa de video con un shader propio, sin librerías.
// Es adorno: si el celular no puede con esto, la portada queda como antes, solo con los stickers.
window.COPA=(()=>{
 let cv=document.getElementById("copa");const H=document.getElementById("hero"),ET=document.getElementById("copaT");if(!cv||!H)return null;
 // Modo liviano: la misma copa, en foto. Al tocarla cambia de sabores.
 if(LIVIANO){const i=new Image(),n=[["Frutilla a la crema","Pistacchio","Dulce de leche granizado"],["Menta granizada","Crema del cielo","Chocolate"],["Frambuesa","Americana","Frutos del bosque"]];let k=0;i.id="copa";i.alt="";i.src="/img/copa1.webp";cv.replaceWith(i);
  i.onclick=()=>{k=(k+1)%3;i.src=`/img/copa${k+1}.webp`;ET.textContent=n[k].join(" · ");ET.classList.remove("ver");void ET.offsetWidth;ET.classList.add("ver")};return null}
 const gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:"high-performance"});
 const chau=()=>{H.classList.remove("con3d");cv.remove();ET.remove();dispatchEvent(new Event("resize"));return null};if(!gl)return chau();
 // Tríos de sabores que van pasando: izquierda, derecha, arriba
 const TRIOS=[["Frutilla a la crema","Pistacchio","Dulce de leche granizado"],["Menta granizada","Crema del cielo","Chocolate"],["Frambuesa","Americana","Frutos del bosque"],["Durazno frutado","Limón","Frutilla frutada"],["Dulce de leche","Oreo","Choco Ferrero Rocher"]];
 const VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
 const FS=`precision highp float;
uniform vec2 R;uniform float yaw,pit,sq,tm;uniform vec3 C[3],K[3];uniform float KA[3];uniform sampler2D L;
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec3 x){x=mat3(.0,.8,.6,-.8,.36,-.48,-.6,-.48,.64)*x;vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 c0(){return vec3(-.45,.08,.16);}vec3 c1(){return vec3(.46,.06,.12);}vec3 c2(){return vec3(.0,.70,-.02);}
float bocha(vec3 q,float r,float s){float l=length(q);if(l>r+.5)return l-r-.25;
 float a=atan(q.z,q.x);
 float d=l-r+.022*sin(6.*q.x+s)*sin(7.*q.y+s*2.)*sin(6.*q.z)+.012*sin(17.*q.y+3.*sin(a*2.+s));
 float f=length(vec2(length(q.xz)-r*.9,q.y+r*.52))-r*(.17+.035*sin(a*8.+s)+.02*sin(a*13.+s*3.));
 return smin(d,f,.09);}
float salsa(vec3 q){float a=atan(q.z,q.x),l=length(q);float b=.10+.13*sin(a*3.+.6)+.08*sin(a*5.+2.);
 float d=l-.605-.012*sin(a*5.+2.);return -smin(-d,q.y-b,.07);}
vec2 mapa(vec3 p){
 vec2 r=vec2(1e3,0.);
 // vaso
 float ry=length(p.xz),t=clamp((p.y+1.42)/1.2,0.,1.);
 float v=max((ry-mix(.72,.98,t))*.97,abs(p.y+.82)-.6);v=min(v-.02,length(vec2(ry-1.,p.y+.2))-.055);r=vec2(v,1.);
 vec3 e=vec3(1.,1./sq,1.),z=p;z.y=(p.y+.2)*e.y-.2;
 float d=bocha(z-c0(),.56,1.);if(d<r.x)r=vec2(d,2.);
 d=bocha(z-c1(),.56,4.);if(d<r.x)r=vec2(d,3.);
 d=bocha(z-c2(),.58,7.);if(d<r.x)r=vec2(d,4.);
 vec3 s=z-c2();if(length(s)<1.)d=salsa(s);else d=length(s)-.62;if(d<r.x)r=vec2(d,5.);
 // cereza
 vec3 h=z-vec3(.03,1.40,.05);h.y+=.03*smoothstep(.1,0.,length(h.xz));d=length(h)-.15;if(d<r.x)r=vec2(d,6.);
 vec3 w=h-vec3(.0,.1,0.);float ty=clamp(w.y,0.,.34);d=length(w-vec3(.55*ty*ty+.05*ty,ty,0.))-.014;if(d<r.x)r=vec2(d,7.);
 // barquillo
 vec3 b=z-vec3(.62,.92,-.28);float ca=.906,sa=.4226;b.xy=vec2(ca*b.x-sa*b.y,sa*b.x+ca*b.y);
 float g=max(length(b.xz)-.095,abs(b.y)-.62)-.012;if(g<r.x)r=vec2(g,8.);
 return r;}
vec3 nor(vec3 p){vec2 e=vec2(.0025,-.0025);return normalize(e.xyy*mapa(p+e.xyy).x+e.yyx*mapa(p+e.yyx).x+e.yxy*mapa(p+e.yxy).x+e.xxx*mapa(p+e.xxx).x);}
float som(vec3 p,vec3 l){float r=1.,t=.05;for(int i=0;i<14;i++){float h=mapa(p+l*t).x;r=min(r,9.*h/t);t+=clamp(h,.04,.2);if(r<.02||t>2.2)break;}return clamp(r,0.,1.);}
void main(){
 vec2 u=(gl_FragCoord.xy*2.-R)/R.y;vec3 ro=vec3(0.,.55,6.2),rd=normalize(vec3(u.x*.309,u.y*.309-.008,-1.));
 float cp=cos(pit),sp=sin(pit),cy=cos(yaw),sy=sin(yaw);
 float ti=-.055;rd.yz=mat2(cos(ti),sin(ti),-sin(ti),cos(ti))*rd.yz;ro.y=.55;
 vec3 o=ro-vec3(0.,.12,0.);mat3 M=mat3(cy,0.,-sy,0.,1.,0.,sy,0.,cy)*mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp);o=M*o;vec3 d=M*rd;o.y+=.12;
 float px=.618/R.y,t=3.6,m=0.,cerca=1e3,tc=0.,mc=0.,al=1.;vec2 h=vec2(0.);
 // rayos que ni se acercan a la copa: afuera, sin gastar
 {vec3 q=o-vec3(0.,.12,0.);float b=dot(q,d),k=dot(q,q)-b*b;if(k>3.4){gl_FragColor=vec4(0.);return;}}
 for(int i=0;i<74;i++){h=mapa(o+d*t);if(h.x/t<cerca){cerca=h.x/t;tc=t;mc=h.y;}if(h.x<px*.35*t){m=h.y;break;}t+=h.x*.82;if(t>9.)break;}
 if(m<.5){al=1.-smoothstep(px*.35,px*1.5,cerca);if(al<.02){gl_FragColor=vec4(0.);return;}m=mc;t=tc;}
 vec3 p=o+d*t,n=nor(p),l=normalize(M*vec3(-.55,.95,.75)),l2=normalize(M*vec3(.9,.15,-.5)),col=vec3(1.);float br=.25,po=24.,sss=0.;
 if(m<1.5){col=vec3(.965,.945,.86);float a=atan(p.x,p.z),y=(p.y+1.42)/1.22;
  vec2 q=vec2(a/1.62+.5,(y-.14)/.62);if(p.y<-.27){if(abs(q.x-.5)<.5&&abs(q.y-.5)<.5)col=mix(col,vec3(.245,.255,.085),texture2D(L,q).a);
   float w=px*t*.9;col=mix(col,vec3(.30,.31,.115),max(1.-smoothstep(.011-w,.011+w,abs(y-.085)),1.-smoothstep(.005-w,.005+w,abs(y-.125))));}br=.5;po=60.;}
 else if(m<4.5){int k=m<2.5?0:m<3.5?1:2;vec3 b,c;float ka;if(k==0){b=C[0];c=K[0];ka=KA[0];}else if(k==1){b=C[1];c=K[1];ka=KA[1];}else{b=C[2];c=K[2];ka=KA[2];}
  float g=ns(p*15.),f=ns(p*42.),po2=ns(p*30.+3.);n=normalize(n+.46*(vec3(ns(p*24.),ns(p*24.+7.),ns(p*24.+13.))-.5)+.30*(vec3(f,ns(p*42.+5.),ns(p*42.+9.))-.5));
  col=b*(.90+.17*g);col=mix(col,col*mix(vec3(.8),b,.8),.55*smoothstep(.6,.84,po2));float tr=smoothstep(.66,.70,ns(p*11.+float(k)*4.));col=mix(col,c,tr*ka);br=.13;po=18.;sss=1.;}
 else if(m<5.5){col=vec3(.17,.075,.035);br=1.1;po=70.;vec3 s=p-c2();float a=atan(s.z,s.x);vec2 g=vec2(a*3.4,s.y*7.5),i=floor(g),f=fract(g)-.5;float r=hash(vec3(i,3.)),an=r*6.28;f=mat2(cos(an),sin(an),-sin(an),cos(an))*f;
  float gr=max(abs(f.x)-.27,0.);float dd=length(vec2(gr,f.y))-.085;if(dd<0.&&r>.22&&s.y>.12&&s.y<.52){col=r<.42?vec3(.98,.42,.55):r<.6?vec3(1.,.86,.4):r<.8?vec3(.99,.96,.88):vec3(.55,.80,.62);br=.4;po=30.;n=normalize(n+vec3(0.,.0,0.)+.8*vec3(f.y,0.,0.));}}
 else if(m<6.5){col=vec3(.78,.035,.09);br=1.6;po=110.;}
 else if(m<7.5){col=vec3(.35,.38,.12);}
 else{vec3 b=p-vec3(.62,.92,-.28);float q=(.4226*b.x+.906*b.y)*9.+atan(b.z,b.x)*1.;col=mix(vec3(.86,.60,.31),vec3(.40,.20,.09),smoothstep(.55,.68,abs(fract(q)-.5)*2.));br=.2;}
 col*=col;
 float nl=dot(n,l),di=mix(max(nl,0.),max(nl*.6+.4,0.),sss*.75),sh=mix(som(p+n*.02,l),1.,.18),ao=clamp(.35+.65*mapa(p+n*.16).x/.16,0.,1.);
 float cie=.5+.5*dot(n,M*vec3(0.,1.,0.)),fr=pow(1.-max(dot(n,-d),0.),3.);
 vec3 luz=vec3(1.9,1.75,1.5)*di*sh+vec3(.52,.56,.50)*cie*ao+vec3(.42,.36,.24)*(1.-cie)*ao+vec3(1.1,.7,.55)*max(dot(n,l2),0.)*.55*ao;
 vec3 x=col*luz;x+=col*sss*vec3(.30,.17,.12)*(1.-abs(nl))*ao;
 vec3 hv=normalize(l-d);x+=br*pow(max(dot(n,hv),0.),po)*sh*vec3(1.,.96,.88);x+=fr*(.22+.35*min(br,1.))*vec3(1.,.96,.82)*ao;
 x=x/(1.+x*.32)*1.12;gl_FragColor=vec4(sqrt(clamp(x,0.,1.))*al,al);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
 if(!gl.getProgramParameter(P,gl.LINK_STATUS)){console.warn("copa",gl.getProgramInfoLog(P));return chau()}
 gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const la=gl.getAttribLocation(P,"a");gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(P,n),u={R:U("R"),yaw:U("yaw"),pit:U("pit"),sq:U("sq"),C:U("C"),K:U("K"),KA:U("KA")};
 // El nombre va impreso en el vaso
 const impr=()=>{const c=document.createElement("canvas");c.width=1024;c.height=512;const x=c.getContext("2d");x.scale(2,2);x.textAlign="center";x.textBaseline="middle";x.font="700 176px Fraunces,Georgia,serif";x.fillText("Vikko",256,112);x.font="600 34px Jost,sans-serif";try{x.letterSpacing="12px"}catch(e){}x.fillText("HELADERÍA",262,220);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension("EXT_texture_filter_anisotropic");if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8)};
 impr();document.fonts?.ready.then(()=>{impr();pide()});
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 const metaDe=t=>{const o=t.map(colorDe);return{C:o.flatMap(x=>rgb(x[0])),K:o.flatMap(x=>rgb(x[1]||x[0])),KA:o.map(x=>x[1]?1:0)}};
 let trio=0,meta=metaDe(TRIOS[0]),v={C:[...meta.C],K:[...meta.K],KA:[...meta.KA]};
 let yaw=-.5,vy=0,pit=0,vp=0,sq=1,vs=0,tira=null,raf=0,ult=0,ve=true,dpr=devicePixelRatio||1,NITIDA=Math.max(2,Math.min(2.5,dpr)),esc=NITIDA,media=0,lento=0,cuenta=0,quieta=0,tm=0;
 const talla=()=>{const w=Math.round(cv.clientWidth*esc),h=Math.round(cv.clientHeight*esc);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}};
 function dibuja(){talla();gl.uniform2f(u.R,cv.width,cv.height);gl.uniform1f(u.yaw,yaw+Math.sin(tm*.7)*.16);gl.uniform1f(u.pit,pit+Math.sin(tm*.9)*.02);gl.uniform1f(u.sq,sq*(1+.008*Math.sin(tm*1.8)));gl.uniform3fv(u.C,v.C);gl.uniform3fv(u.K,v.K);gl.uniform1fv(u.KA,v.KA);gl.drawArrays(gl.TRIANGLES,0,3)}
 function cuadro(t){raf=0;const c=ult?t-ult:16;
  // sin nadie tocando alcanza con 60 por segundo: cuida la batería
  if(ult&&!tira&&c<(media?29:13)){raf=requestAnimationFrame(cuadro);return}
  const dt=Math.min(.034,c/1000);ult=t;tm+=dt;
  if(tira){vy=(tira.dx*.011-yaw)*22;vp=(tira.dy*.004-pit)*22}else{vy+=(-yaw*14-vy*3.2)*dt;vp+=(-pit*40-vp*8)*dt}
  yaw+=vy*dt;pit=Math.max(-.22,Math.min(.3,pit+vp*dt));vs+=((1-sq)*260-vs*9)*dt;sq=Math.max(.7,Math.min(1.3,sq+vs*dt));
  const k=1-Math.exp(-dt*7);for(const n of["C","K","KA"])v[n].forEach((x,i)=>v[n][i]+=(meta[n][i]-x)*k);
  dibuja();
  // Si el equipo no llega: primero la mitad de cuadros, sin perder nitidez; después un poco menos de resolución,
  // nunca menos que la de la pantalla; y si ni así, queda quieta pero dibujada en la mejor calidad
  if(++cuenta>8){lento=lento*.9+c*.1;if(lento>(media?46:24)&&cuenta>30){cuenta=0;lento=0;if(!media)media=1;else if(esc>Math.min(1.5,NITIDA)+.01)esc=1.5;else if(esc>Math.min(dpr,1.5)+.01)esc=Math.min(dpr,1.5);else{ve=false;H.classList.add("calma");try{localStorage.setItem("vk_liviano",Date.now())}catch(e){}esc=NITIDA;dibuja();return}}}
  if(ve&&!document.hidden&&!document.querySelector("dialog[open]"))raf=requestAnimationFrame(cuadro);else ult=0}
 const pide=()=>{if(QUIETO){yaw=-.12;dibuja();return}if(!raf&&ve)raf=requestAnimationFrame(cuadro)};
 function cambia(){trio=(trio+1)%TRIOS.length;meta=metaDe(TRIOS[trio]);vs-=3.4;
  if(QUIETO||H.classList.contains("calma")){v=metaDe(TRIOS[trio]);dibuja()}else pide()}
 const cartel=t=>{ET.textContent=t;ET.classList.remove("ver");void ET.offsetWidth;ET.classList.add("ver")};
 cv.onpointerdown=e=>{tira={x:e.clientX-yaw/.011,y:e.clientY,dx:yaw/.011,dy:0,t:Date.now(),m:0,x0:e.clientX,y0:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}pide()};
 cv.onpointermove=e=>{if(!tira)return;tira.dx=e.clientX-tira.x;tira.dy=e.clientY-tira.y;tira.m=Math.max(tira.m,Math.hypot(e.clientX-tira.x0,e.clientY-tira.y0))};
 cv.onpointerup=()=>{const t=tira;tira=null;tocada=Date.now();if(t&&t.m<7){cambia();cartel(TRIOS[trio].join(" · "))}};cv.onpointercancel=()=>{tira=null};
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();cancelAnimationFrame(raf);ve=false;H.classList.remove("con3d");dispatchEvent(new Event("resize"))});
 new IntersectionObserver(e=>{if(H.classList.contains("calma"))return;ve=e[0].isIntersecting;if(ve){ult=0;pide()}}).observe(H);
 addEventListener("visibilitychange",()=>{ult=0;if(!document.hidden)pide()});document.querySelectorAll("dialog").forEach(d=>d.addEventListener("close",()=>{ult=0;pide()}));addEventListener("resize",()=>{if(QUIETO||H.classList.contains("calma"))dibuja()});
 dibuja();pide();
 // sola va cambiando de sabores, hasta que alguien la toca
 let tocada=0;const viva=()=>ve&&!document.hidden&&!document.querySelector("dialog[open]");
 if(!QUIETO){setTimeout(()=>{if(!tocada&&viva())cartel("Girala con el dedo, tocala y cambia")},2200);setInterval(()=>{if(viva()&&Date.now()-tocada>9000&&!H.classList.contains("calma"))cambia()},5200)}
 return{golpe:f=>{vs-=Math.min(2.2,f)},cambia,cv}
})();
