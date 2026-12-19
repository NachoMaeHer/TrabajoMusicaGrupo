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
  contenedor.setAttribute("class", "mt-4");

  // para cada elemento del catálogo
  for(let l of lista) {
    let a = document.createElement("article");
    a.setAttribute("class", "tarjeta d-flex flex-column ps-3"); // incluído bootstrap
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
    // centramos el título. Para conseguirlo lo transformamos en un contenedor flexbox
    h3.setAttribute("class", 
      "mt-3 d-flex flex-column flex-grow-1 justify-content-center text-center");

    let pArtista = document.createElement("p");
    // margen superior, para que los campos tras el título se alineen verticalmente
    pArtista.classList.add("mt-auto");
    let spanArtista = document.createElement("span");
    spanArtista.textContent = "Artista: ";
    spanArtista.setAttribute("class", "fw-light"); // bootstrap
    pArtista.textContent = a.dataset.artista;
    pArtista.prepend(spanArtista);

    let pGenero = document.createElement("p");
    let spanGenero = document.createElement("span");
    spanGenero.textContent = "Genero: ";
    spanGenero.setAttribute("class", "fw-light"); // bootstrap
    pGenero.textContent = a.dataset.genero;
    pGenero.prepend(spanGenero);

    let pPrecio = document.createElement("p");
    // Aumentamos el grosor y tamaño de los dígitos del precio
    pPrecio.classList.add("fw-bold")
    pPrecio.classList.add("fs-3"); // bootstrap
    let spanPrecio = document.createElement("span");
    spanPrecio.textContent = "Precio: ";
    // Estilo 'palabra precio'
    spanPrecio.setAttribute("class", "fw-light fs-6 align-top me-2"); // bootstrap
    pPrecio.textContent = a.dataset.precio + " €";
    pPrecio.prepend(spanPrecio);

    // se añaden los elementos 'p' al 'article' actual
    a.append(portada);
    a.append(h3);
    a.append(pArtista);
    a.append(pGenero);
    a.append(pPrecio);

    // DATASETS ADICIONALES (extra)
    let claves = Object.keys(l.detalles);
    for(let c of claves) {
      a.dataset[c] = l.detalles[c];
    }

    // añadimos el 'article' al contenedor y refrescamos
    contenedor.append(a);
    actualizarContador()
  }
}
