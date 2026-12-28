// Íconos de línea de la interfaz, iguales en las dos páginas. Toman el color y el tamaño del texto.
const UI=(()=>{const D={
 local:'<path d="M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5"/>',
 moto:'<circle cx="6" cy="17" r="2.6"/><circle cx="18" cy="17" r="2.6"/><path d="M8.6 17h6.8c0-3 1-4.6 2.6-5.6L15.8 5H13M3.4 15c0-3 1.6-4.5 4-4.5h4.6l2 3.5M4 7.2h5"/>',
 promo:'<path d="M3 4v7l10 10 8-8L11 3H4a1 1 0 0 0-1 1zM7.5 7.5h.01"/>',
 luna:'<path d="M20 14A8.5 8.5 0 0 1 10 4a8.5 8.5 0 1 0 10 10z"/>',
 pin:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 tel:'<path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 chat:'<path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.5 19z"/><path d="M9 10.5h6M9 13.5h4"/>',
 campana:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
 nota:'<path d="M5 3h10l4 4v14H5zM9 9h3M9 13h6M9 17h6"/>',
 reloj:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 regalo:'<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-5 0-6-4-3-4 2 0 3 4 3 4zm0 0c5 0 6-4 3-4-2 0-3 4-3 4z"/>',
 cargar:'<path d="M5 11h14l2 9H3zM8 11V4h8v7M10 7h4M8 15h.01M12 15h.01M16 15h.01"/>',
 lista:'<path d="M6 4h12v17H6zM9 2.5h6V6H9zM9.5 11h5M9.5 15h5"/>',
 carta:'<path d="M7 11a5 5 0 1 1 10 0M6 11h12l-6 10z"/>',
 gente:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5M15.5 4.8a3.5 3.5 0 0 1 0 6.400M18 14.5c2.200.9 3.5 2.900 3.5 5.5"/>',
 repetir:'<path d="M4 11a8 8 0 0 1 14-4.5L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.5L4 15M4 20v-5h5"/>',
 cierre:'<path d="M4 20h16M6.5 20v-6M12 20V5M17.5 20v-9"/>',
 atras:'<path d="M15 5l-7 7 7 7"/>',va:'<path d="M9 5l7 7-7 7"/>',si:'<path d="M5 12.5l5 5 9-11"/>',
 ojo:'<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3"/>'};
 return n=>`<svg class="ui" viewBox="0 0 24 24" aria-hidden="true">${D[n]||""}</svg>`})();
document.querySelectorAll("[data-ui]").forEach(e=>e.insertAdjacentHTML("afterbegin",UI(e.dataset.ui)));
