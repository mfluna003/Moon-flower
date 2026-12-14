// ====== NOMBRE: MARIA FERNANDA LUNA GARCIA ==== //
// ==== ASIGNATURA: PROG. Y DISEÑI DE APP =====//


// Este archivo contiene el codigo de Javascript del
// proyecto Moon Flower, que es un desarrollo web
// para una venta de arreglos florales


const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {

    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");
    dot.type = "button";
    dot.setAttribute("aria-label", `Imagen ${index + 1}`);


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {

        currentSlide = index;
        updateCarousel();
        restartAutoPlay();

    });


    if (dotsContainer) {
        dotsContainer.appendChild(dot);
    }

});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {

    if (!carouselTrack) return;

    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {

        dot.classList.toggle("active", index === currentSlide);

    });

}


function nextSlide() {

    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();

}


function previousSlide() {

    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();

}


if (nextButton) {

    nextButton.addEventListener("click", () => {

        nextSlide();
        restartAutoPlay();

    });

}


if (prevButton) {

    prevButton.addEventListener("click", () => {

        previousSlide();
        restartAutoPlay();

    });

}


function startAutoPlay() {

    if (slides.length > 1) {

        autoPlay = setInterval(nextSlide, 4000);

    }

}


function restartAutoPlay() {

    clearInterval(autoPlay);
    startAutoPlay();

}


startAutoPlay();



// clasificador de los productos //


//primer categoria//

const MiniMoon = [

    {
        id: 1,
        nombre: "Mini Sky",
        categoria: "Mini-Moon",
        image: "img/minisky.png",
        etiqueta: "El favorito de todos",
        descripcion: "Flores azules y blancas que transmiten tranquilidad.",
        precio: 145
    },

    {
        id: 2,
        nombre: "Mini Pink",
        categoria: "Mini-Moon",
        image: "img/minipink.jpg",
        etiqueta: "15% de descuento",
        descripcion: "Rosas en tonos pastel para un detalle lleno de ternura.",
        precio: 180
    },

    {
        id: 3,
        nombre: "Mini Sunshine",
        categoria: "Mini-Moon",
        image: "img/minisunshine.png",
        etiqueta: "Un rayito de felicidad",
        descripcion: "Un pequeño ramo de girasoles lleno de alegría.",
        precio: 165
    },

    {
        id: 4,
        nombre: "Mini Love",
        categoria: "Mini-Moon",
        image: "img/minilove.png",
        etiqueta: "El detalle perfecto para enamorar",
        descripcion: "Rosas rojas para expresar amor de una manera especial.",
        precio: 195
    },

    {
        id: 5,
        nombre: "Mini Cloud",
        categoria: "Mini-Moon",
        image: "img/minicloud.png",
        etiqueta: "Pequeño, pero especial",
        descripcion: "Flores blancas con un toque natural y delicado.",
        precio: 145
    },

    {
        id: 6,
        nombre: "Mini Lavender",
        categoria: "Mini-Moon",
        image: "img/minilavender.png",
        etiqueta: "Un toque de magia",
        descripcion: "Flores en tonos lilas para un detalle romántico.",
        precio: 175
    },

];



//segunda categoria//

const ClassicMoon = [

    {
        id: 7,
        nombre: "Blue Dreams",
        categoria: "Classic-Moon",
        image: "img/bluedreams.png",
        etiqueta: "Amor a primera vista",
        descripcion: "Una delicada combinación de hortensias azules, rosas blancas y eucalipto que transmite tranquilidad y elegancia.",
        precio: 450
    },

    {
        id: 8,
        nombre: "Pink Romance",
        categoria: "Classic-Moon",
        image: "img/pinkromance.png",
        etiqueta: "Para los corazones románticos",
        descripcion: "Un arreglo romántico de rosas, peonías y lisianthus en tonos rosados, ideal para celebrar momentos especiales.",
        precio: 520
    },

    {
        id: 9,
        nombre: "Golden Hour",
        categoria: "Classic-Moon",
        image: "img/goldenhour.png",
        etiqueta: "Ilumina tu día",
        descripcion: "Una combinación de girasoles, rosas amarillas y margaritas que llena de luz y alegría cualquier espacio.",
        precio: 395
    },

    {
        id: 10,
        nombre: "Sweet Love",
        categoria: "Classic-Moon",
        image: "img/sweetlove.png",
        etiqueta: "El lenguaje del amor",
        descripcion: "Rosas rojas y claveles rosados que crean el equilibrio perfecto entre el amor y la dulzura.",
        precio: 480
    },

    {
        id: 11,
        nombre: "White Elegance",
        categoria: "Classic-Moon",
        image: "img/whiteelegance.png",
        etiqueta: "Elegancia atemporal",
        descripcion: "Un elegante arreglo de lirios, rosas blancas y hortensias, inspirado en la belleza de lo natural.",
        precio: 550
    },

    {
        id: 12,
        nombre: "Lavender Dreams",
        categoria: "Classic-Moon",
        image: "img/lavenderdreams.png",
        etiqueta: "Un sueño hecho flores",
        descripcion: "Una mezcla de rosas lilas, lavanda y delicadas flores blancas para transmitir calma y romanticismo.",
        precio: 490
    },

];



//tercera categoria//

const PremiumMoon = [

    // Aqui se agregaran los productos Premium Moon

];



// Unir las categorías de Moon Flower

const menuMoonFlower = [...MiniMoon, ...ClassicMoon, ...PremiumMoon];



// Filtro para los productos, categorías y menú

const gridProductos = document.getElementById("moonflower-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");



// Elementos del carrito de compras

const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-moonflower");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");



// Elementos de favoritos

const favoritesTrigger = document.getElementById("favoritos");
const favoritesDrawer = document.getElementById("favorites-drawer");
const favoritesBackdrop = document.getElementById("favorites-backdrop");
const favoritesClose = document.getElementById("favorites-close");
const favoritesItems = document.getElementById("favorites-items");



// Guardar informacion en el navegador

function recuperarDatos(clave) {

  try {

    const datos = JSON.parse(localStorage.getItem(clave));

    return Array.isArray(datos) ? datos : [];

  } catch (error) {

    return [];

  }

}


function guardarDatos(clave, datos) {

  try {

    localStorage.setItem(clave, JSON.stringify(datos));

  } catch (error) {

    console.warn("No se pudieron guardar los datos.");

  }

}



// Variables del carrito, favoritos y categorias

let carrito = recuperarDatos("carritoMoonFlower");

let favoritos = recuperarDatos("favoritosMoonFlower");

let categoriaActual = "";



// 1. Renderizar productos según la categoría seleccionada

function renderizarProductos(categoria) {

  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? menuMoonFlower
      : menuMoonFlower.filter((item) => item.categoria === categoria);


  gridProductos.style.display = "grid";


  if (productosFiltrados.length === 0) {

    gridProductos.innerHTML = `

      <p class="cart-empty">
        No hay productos disponibles en esta categoría.
      </p>

    `;

    return;

  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {


      // Imagen personalizada de mi carpeta

      const rutaImagen = producto.image || "img/todos.jpg";


      // Revisar si el producto esta en favoritos

      const esFavorito = favoritos.some(
        (item) => item.id === producto.id
      );


      return `

        <article class="product-card">

          <div class="product-card__img-wrap">

            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />

            <span class="product-card__badge">
              ${producto.etiqueta}
            </span>


            <!-- Boton para agregar a favoritos -->

            <button
              class="btn-favorite ${esFavorito ? "is-favorite" : ""}"
              type="button"
              aria-label="Favorito"
              aria-pressed="${esFavorito}"
              onclick="agregarAFavoritos(${producto.id})"
            >

              <i class="${esFavorito ? "fa-solid" : "fa-regular"} fa-heart"></i>

            </button>

          </div>


          <div class="product-card__body">

            <h3 class="product-card__title">
              ${producto.nombre}
            </h3>

            <p class="product-card__desc">
              ${producto.descripcion}
            </p>


            <div class="product-card__footer">

              <span class="product-card__price">
                $${producto.precio} MXN
              </span>

              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >

                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar

              </button>

            </div>

          </div>

        </article>

      `;

    })
    .join("");

}



// 2. Eventos para los botones de categorías

botonesCategoria.forEach((boton) => {

  boton.addEventListener("click", () => {


    botonesCategoria.forEach((btn) => {

      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");

    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;


    renderizarProductos(categoriaActual);

  });

});



// ================= CARRITO DE COMPRAS ================= //


// 3. Funciones del carrito de compras


// Abrir carrito

function abrirCarrito() {

  if (!cartDrawer || !cartBackdrop) return;


  cerrarFavoritos();


  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;


  document.body.style.overflow = "hidden";


  if (cartClose) {
    cartClose.focus();
  }

}



// Cerrar carrito

function cerrarCarrito() {

  if (!cartDrawer || !cartBackdrop) return;


  const estabaAbierto = cartDrawer.classList.contains("is-open");


  if (estabaAbierto && cartTrigger) {
    cartTrigger.focus();
  }


  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;


  if (!favoritesDrawer || !favoritesDrawer.classList.contains("is-open")) {

    document.body.style.overflow = "";

  }

}



// Agregar un producto al carrito

function agregarAlCarrito(idProducto) {

  const producto = menuMoonFlower.find(
    (item) => item.id === idProducto
  );


  if (!producto) return;


  const existente = carrito.find(
    (item) => item.id === idProducto
  );


  if (existente) {

    existente.cantidad += 1;

  } else {

    carrito.push({

      ...producto,
      image: producto.image || "img/todos.jpg",
      cantidad: 1

    });

  }


  actualizarCarritoUI();

  abrirCarrito();

}



// Cambiar cantidad de productos

function cambiarCantidad(idProducto, delta) {

  const item = carrito.find(
    (prod) => prod.id === idProducto
  );


  if (!item) return;


  item.cantidad += delta;


  if (item.cantidad <= 0) {

    eliminarDelCarrito(idProducto);

    return;

  }


  actualizarCarritoUI();

}



// Eliminar productos del carrito

function eliminarDelCarrito(idProducto) {

  carrito = carrito.filter(
    (item) => item.id !== idProducto
  );


  actualizarCarritoUI();

}



// Actualizar la informacion del carrito

function actualizarCarritoUI() {


  // Calcular la cantidad de productos

  const totalUnidades = carrito.reduce(
    (acc, item) => acc + item.cantidad,
    0
  );


  // Calcular el precio total

  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  // Guardar productos en el navegador

  guardarDatos("carritoMoonFlower", carrito);


  // Actualizar contador

  if (cartCount) {

    cartCount.textContent = totalUnidades;

  }


  // Actualizar precio total

  if (cartTotal) {

    cartTotal.textContent = `$${totalPrecio} MXN`;

  }


  if (!cartItemsContainer) return;


  // Mensaje cuando el carrito esta vacio

  if (carrito.length === 0) {

    cartItemsContainer.innerHTML = `

      <p class="cart-empty">
        Tu carrito está vacío. Agrega tus ramos favoritos.
      </p>

    `;

    return;

  }


  // Mostrar productos agregados al carrito

  cartItemsContainer.innerHTML = carrito
    .map((item) => `

      <div class="cart-item">

        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />


        <div class="cart-item__info">

          <h4>${item.nombre}</h4>

          <p>

            $${item.precio} MXN c/u

            <br>

            Subtotal: $${item.precio * item.cantidad} MXN

          </p>

        </div>


        <div class="cart-item__controls">

          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >

            -

          </button>


          <span>${item.cantidad}</span>


          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >

            +

          </button>


          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >

            <i class="fa-solid fa-trash" aria-hidden="true"></i>

          </button>

        </div>

      </div>

    `)
    .join("");

}



// 4. Eventos de apertura, cierre, vaciado y compra


if (cartTrigger) {

  cartTrigger.addEventListener("click", abrirCarrito);

}


if (cartClose) {

  cartClose.addEventListener("click", cerrarCarrito);

}


if (cartBackdrop) {

  cartBackdrop.addEventListener("click", cerrarCarrito);

}



// Vaciar carrito

if (cartClear) {

  cartClear.addEventListener("click", () => {

    if (carrito.length === 0) return;


    if (confirm("¿Deseas vaciar tu carrito de compras?")) {

      carrito = [];

      actualizarCarritoUI();

    }

  });

}



// Finalizar compra

if (cartCheckout) {

  cartCheckout.addEventListener("click", () => {


    if (carrito.length === 0) {

      alert("Tu carrito está vacío. Agrega al menos un ramo.");

      return;

    }


    const totalPrecio = carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );


    const confirmarCompra = confirm(

      `¿Deseas confirmar tu pedido de demostración?\n\nTotal: $${totalPrecio} MXN`

    );


    if (confirmarCompra) {

      alert(

        `¡Gracias por elegir Moon Flower!\n\nTu compra de demostración se ha completado.\nTotal: $${totalPrecio} MXN`

      );


      carrito = [];


      actualizarCarritoUI();

      cerrarCarrito();

    }

  });

}



// ================= FAVORITOS ================= //



// Abrir lista de favoritos

function abrirFavoritos() {

  if (!favoritesDrawer || !favoritesBackdrop) return;


  cerrarCarrito();


  favoritesDrawer.classList.add("is-open");
  favoritesDrawer.setAttribute("aria-hidden", "false");
  favoritesBackdrop.hidden = false;


  document.body.style.overflow = "hidden";


  if (favoritesClose) {
    favoritesClose.focus();
  }

}



// Cerrar lista de favoritos

function cerrarFavoritos() {

  if (!favoritesDrawer || !favoritesBackdrop) return;


  const estabaAbierto = favoritesDrawer.classList.contains("is-open");


  if (estabaAbierto && favoritesTrigger) {
    favoritesTrigger.focus();
  }


  favoritesDrawer.classList.remove("is-open");
  favoritesDrawer.setAttribute("aria-hidden", "true");
  favoritesBackdrop.hidden = true;


  if (!cartDrawer || !cartDrawer.classList.contains("is-open")) {

    document.body.style.overflow = "";

  }

}



// Agregar o eliminar un ramo de favoritos

function agregarAFavoritos(idProducto) {

  const producto = menuMoonFlower.find(
    (item) => item.id === idProducto
  );


  if (!producto) return;


  const existente = favoritos.some(
    (item) => item.id === idProducto
  );


  if (existente) {

    favoritos = favoritos.filter(
      (item) => item.id !== idProducto
    );

  } else {

    favoritos.push(producto);

  }


  actualizarFavoritos();


  if (categoriaActual) {

    renderizarProductos(categoriaActual);

  }

}



// Mostrar los productos favoritos

function actualizarFavoritos() {


  // Guardar los productos favoritos en el navegador

  guardarDatos("favoritosMoonFlower", favoritos);


  if (!favoritesItems) return;


  if (favoritos.length === 0) {

    favoritesItems.innerHTML = `

      <p class="cart-empty">
        Todavía no tienes ramos favoritos.
      </p>

    `;

    return;

  }


  favoritesItems.innerHTML = favoritos
    .map((producto) => `

      <div class="cart-item">

        <img
          class="cart-item__thumb"
          src="${producto.image}"
          alt="${producto.nombre}"
        />


        <div class="cart-item__info">

          <h4>${producto.nombre}</h4>

          <p>$${producto.precio} MXN</p>

        </div>


        <div class="favorite-actions">

          <button
            class="btn-add-cart"
            type="button"
            onclick="agregarAlCarrito(${producto.id})"
          >

            <i class="fa-solid fa-shopping-bag"></i>

            Agregar

          </button>


          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar favorito"
            onclick="agregarAFavoritos(${producto.id})"
          >

            <i class="fa-solid fa-trash"></i>

          </button>

        </div>

      </div>

    `)
    .join("");

}



// Eventos de favoritos

if (favoritesTrigger) {

  favoritesTrigger.addEventListener("click", abrirFavoritos);

}


if (favoritesClose) {

  favoritesClose.addEventListener("click", cerrarFavoritos);

}


if (favoritesBackdrop) {

  favoritesBackdrop.addEventListener("click", cerrarFavoritos);

}



// Cerrar paneles con la tecla Escape

document.addEventListener("keydown", (evento) => {

  if (evento.key === "Escape") {

    cerrarCarrito();

    cerrarFavoritos();

  }

});



// ================= MENU PARA CELULARES ================= //


const menuToggle = document.querySelector(".menu-toggle");

const mobileNav = document.getElementById("menu-principal");


if (menuToggle && mobileNav) {

  menuToggle.addEventListener("click", () => {


    const menuAbierto = menuToggle.classList.toggle("is-open");


    mobileNav.hidden = !menuAbierto;


    menuToggle.setAttribute("aria-expanded", String(menuAbierto));

  });


  mobileNav.querySelectorAll("a").forEach((enlace) => {

    enlace.addEventListener("click", () => {


      mobileNav.hidden = true;


      menuToggle.classList.remove("is-open");


      menuToggle.setAttribute("aria-expanded", "false");

    });

  });


  // Cerrar menu al cambiar al tamaño de computadora

  window.addEventListener("resize", () => {

    if (window.innerWidth > 900) {

      mobileNav.hidden = true;

      menuToggle.classList.remove("is-open");

      menuToggle.setAttribute("aria-expanded", "false");

    }

  });

}



// Inicializar catálogo al cargar la página

if (gridProductos) {

  gridProductos.innerHTML = "";

  gridProductos.style.display = "none";

}



// Inicializar carrito de compras

actualizarCarritoUI();



// Inicializar lista de favoritos

actualizarFavoritos();



// Año automático del footer

const anio = document.getElementById("anio");


if (anio) {

  anio.textContent = new Date().getFullYear();

}