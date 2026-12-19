// A: Tarjetas
//
// Acuerdo con B y C: cada tarjeta es un elemento con la clase "tarjeta"
// y con data-id, data-nombre, data-categoria y data-valor.

const { createElement } = require("react");

/**
 * Vacía #catalogo y crea una tarjeta por cada elemento de la lista
 * (createElement, textContent, dataset). Después llama a actualizarContador().
 * @param {Array} lista - elementos del catálogo
 */
function pintarTarjetas(lista) {
  const contenedor = document.getElementById("catalogo");
  
  // Vaciamos el elemento #catalogo, como se pide
  contenedor.textContent = "";

  for(let l of lista) {
    let a = document.createElement("article");
    a.setAttribute("class", "tarjeta");
    a.dataset.id = l.id; // equivale a `a.setAttribute("data-id", l.id);`
    a.dataset.titulo = l.titulo;
    a.dataset.artista = l.artista;
    a.dataset.genero = l.genero;
    a.dataset.precio = l.precio;
    a.dataset.resumen = l.resumen;

    let portada = document.createElement("img");
    portada.setAttribute("src", l.portada);
    portada.setAttribute("alt", a.dataset.titulo);

    let h3 = document.createElement("h3");
    h3.textContent = a.dataset.titulo;  // equivale a `a.getAttribute("data-titulo");`
    let pArtista = document.createElement("p");
    pArtista.textContent = a.dataset.artista;
    let pGenero = document.createElement("p");
    pGenero.textContent = a.dataset.genero;
    let pPrecio = document.createElement("p");
    pPrecio.textContent = a.dataset.precio;
    let pResumen = document.createElement("p");
    pResumen.textContent = a.dataset.resumen;

    // se añaden los elementos al DOM
    a.append(portada);
    a.append(h3);
    a.append(pArtista);
    a.append(pGenero);
    a.append(pPrecio);
    a.append(pResumen);

    // DATASETS Y ELEMENTOS ADICIONALES (extra)
    let claves = Object.keys(l.detalles);
    for(let c of claves) {
      // creamos el dataset
      a.dataset[c] = l.detalles[c];

      // creamos los elementos y los añadimos
      let p = document.createElement("p");
      p.textContent = a.dataset[c];
      a.append(p);
    }

    // añadimos el 'article' al contenedor y refrescamos
    contenedor.append(a);
    actualizarContador()
  }
}
