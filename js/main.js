// 1. Cambiá este número por el WhatsApp real (código país + área + número, sin + ni espacios)
const WHATSAPP_NUMBER = "5493442530793";

function crearLinkWhatsApp(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

// 2. Lista de tejidos (editá textos, precios o agregá fotos en /img)
const productos = [
  {
    nombre: "Suéter tejido a medida",
    categoria: "adultos",
    etiqueta: "Adultos y jóvenes",
    descripcion: "Suéter artesanal en el color, largo y talle que prefieras.",
    modalidad: "A pedido",
    imagen: "" // ejemplo: "img/sueter.jpg"
  },
  {
    nombre: "Conjunto para bebé",
    categoria: "ninos-bebes",
    etiqueta: "Niños y bebés",
    descripcion: "Tejido suave y abrigado ideal para recién nacidos o regalo.",
    modalidad: "A pedido",
    imagen: ""
  },
  {
    nombre: "Gorro tejido de invierno",
    categoria: "accesorios",
    etiqueta: "Gorros y guantes",
    descripcion: "Cómodo, abrigado y disponible en varios puntos y colores.",
    modalidad: "A pedido",
    imagen: ""
  },
  {
    nombre: "Guantes sin dedos / mitones",
    categoria: "accesorios",
    etiqueta: "Gorros y guantes",
    descripcion: "Ideales para el frío manteniendo la comodidad de las manos.",
    modalidad: "A pedido",
    imagen: ""
  },
  {
    nombre: "Saco o chaleco para niño",
    categoria: "ninos-bebes",
    etiqueta: "Niños y bebés",
    descripcion: "Prenda práctica y duradera hecha a medida según la edad.",
    modalidad: "A pedido",
    imagen: ""
  },
  {
    nombre: "Llaveros tejidos personalizados",
    categoria: "llaveros",
    etiqueta: "Llaveros y detalles",
    descripcion: "Pequeños detalles artesanales para regalar o souvenirs.",
    modalidad: "Consultar stock",
    imagen: ""
  }
];

const grid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProductos(filtro = "todos") {
  const filtrados =
    filtro === "todos"
      ? productos
      : productos.filter((item) => item.categoria === filtro);

  grid.innerHTML = filtrados
    .map((p) => {
      const msg = `Hola! Vi "${p.nombre}" en la web de Monpat Crochet y quería consultar para encargarlo.`;
      const waLink = crearLinkWhatsApp(msg);
      const media = p.imagen
        ? `<img class="card-img" src="${p.imagen}" alt="${p.nombre}">`
        : `<div class="card-img">Foto de ${p.nombre}</div>`;

      return `
        <article class="card">
          ${media}
          <div class="card-body">
            <span class="card-tag">${p.etiqueta}</span>
            <h3>${p.nombre}</h3>
            <p>${p.descripcion}</p>
            <div class="card-footer">
              <span class="card-meta">${p.modalidad}</span>
              <a class="btn btn-sm" href="${waLink}" target="_blank" rel="noopener">Consultar</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProductos(btn.dataset.filter);
  });
});

// Links generales de WhatsApp
const mensajeGeneral = "Hola! Quería hacer una consulta por un tejido a pedido en Monpat Crochet.";
document.getElementById("hero-whatsapp").href = crearLinkWhatsApp(mensajeGeneral);
document.getElementById("footer-whatsapp").href = crearLinkWhatsApp(mensajeGeneral);
document.getElementById("float-whatsapp").href = crearLinkWhatsApp(mensajeGeneral);

// Año automático en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Render inicial
renderProductos();


