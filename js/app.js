// Catálogo – Fase 1 (DOM)
// Archivo común: lo mantiene todo el grupo.
// Orden de carga (index.html): datos.js, tarjetas.js, filtros.js, orden.js, app.js.

/**
 * Muestra en #contador el número de tarjetas visibles
 * (las que no tienen la clase "oculto").
 * La llaman A, B y C cuando cambia lo que se ve.
 */
function actualizarContador() {
  const visibles = document.querySelectorAll(".tarjeta:not(.oculto)").length;
  document.getElementById("contador").textContent = visibles;
}

// Inicio
pintarTarjetas(catalogo); // A
crearFiltros();           // B
prepararOrden();          // C
prepararDetalle();        // C
