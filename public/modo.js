// Modo liviano: se decide antes de dibujar nada. La página pide y cobra igual, pero la copa es una foto y casi nada se mueve.
// Se activa solo si el celular tiene poca memoria, el cliente ahorra datos o pidió menos movimiento, si la conexión es lenta,
// o si en una visita anterior la copa 3D no llegó a moverse fluida (lo anota copa.js).
// Para probarlo a mano: ?liviano o ?completo al final del link.
const LIVIANO=(()=>{const q=new URLSearchParams(location.search),c=navigator.connection||{};let antes=0;
 if(q.has("completo"))return false;if(q.has("liviano"))return true;
 try{antes=Date.now()-(+localStorage.getItem("vk_liviano")||0)<30*864e5}catch(e){}
 return antes||navigator.deviceMemory<=4||!!c.saveData||/2g|3g/.test(c.effectiveType||"")||matchMedia("(prefers-reduced-motion: reduce)").matches})();
if(LIVIANO)document.documentElement.classList.add("liviano");
