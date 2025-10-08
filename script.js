function mostrarSeccion(seccion) {
  const contenido = document.getElementById("contenido");
  contenido.innerHTML = "";

  if (seccion === "inicio") {
    contenido.innerHTML = `
      <h2>Bienvenido</h2>
      <p>En Restaurante Elegante ofrecemos experiencias culinarias únicas: cocina gourmet, postres artesanales y cócteles exclusivos. Nuestro ambiente combina lujo y calidez para que cada visita sea inolvidable.</p>

      <div style="display: flex; justify-content: center; gap: 20px; margin: 30px 0;">
        <img src="r.jpg" alt="Ambiente" style="width:200px; border-radius:10px;">
        <img src="plato.jpg" alt="Plato principal" style="width:200px; border-radius:10px;">
        <img src="coctel.jpg" alt="Cóctel" style="width:200px; border-radius:10px;">
      </div>

      <h3>Reseñas de Clientes</h3>
      <div id="carrusel" style="margin-top: 20px;">
        <p id="comentario" style="font-style: italic;">"Un restaurante muy lindo" - Pablo</p>
      </div>
    `;
    iniciarCarrusel();
  }

  if (seccion === "menu") {
    contenido.innerHTML = `
      <h2>Menú</h2>
      <div class="menu-categorias">
        <div class="menu-item" onclick="desplegarMenu('postres')">
          <img src="a.jpg" alt="Postres">
          <h3>Postres</h3>
        </div>
        <div class="menu-item" onclick="desplegarMenu('comidas')">
          <img src="b.jpg" alt="Comidas">
          <h3>Comidas</h3>
        </div>
        <div class="menu-item" onclick="desplegarMenu('bebidas')">
          <img src="c.jpg" alt="Bebidas">
          <h3>Bebidas</h3>
        </div>
      </div>
      <div id="lista-menu" class="desplegable"></div>
    `;
  }

  if (seccion === "contacto") {
    contenido.innerHTML = `
      <h2>Contacto</h2>
      <img src="tlama.jpg" alt="Contacto" style="width:300px; border-radius:10px; margin-bottom:10px;">
      <p style="font-size: 20px;">📞 Teléfono: 248 201 47 53</p>
      <p>✉️ instagram: Tlamanalli.mx</p>
    `;
  }

  if (seccion === "ubicacion") {
    contenido.innerHTML = `
      <h2>Ubicación</h2>
      <p>📍 Ciudad De Mexico</p>
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.684804294762!2d-99.133208!3d19.432608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff3b6f3c5e4f%3A0x3e6f3f3f3f3f3f3f!2sCiudad%20de%20M%C3%A9xico!5e0!3m2!1ses!2smx!4v1700000000000"
  width="100%" height="300" style="border:0; border-radius:10px;" allowfullscreen="" loading="lazy">
</iframe>

    `;
  }
}

function iniciarCarrusel() {
  const comentarios = [
    '"Un restaurante muy lindo" - Pablo',
    '"La comida esta muy rica" - Luis Martínez',
    '"Ambiente perfecto " - Karla Gómez'
  ];

  let index = 0;
  const comentarioElement = document.getElementById("comentario");

  setInterval(() => {
    index = (index + 1) % comentarios.length;
    comentarioElement.textContent = comentarios[index];
  }, 3000);
}

function desplegarMenu(tipo) {
  const lista = document.getElementById("lista-menu");
  lista.innerHTML = "";

  const platillos = {
    postres: [
      { nombre: "Cheesecake frutos rojos", precio: "$85" },
      { nombre: "Brownie con helado", precio: "$75" },
      { nombre: "Tarta de limón", precio: "$70" },
      { nombre: "Mousse de chocolate", precio: "$80" },
      { nombre: "Flan napolitano", precio: "$65" },
      { nombre: "Helado artesanal", precio: "$60" },
      { nombre: "Pastel tres leches", precio: "$90" },
      { nombre: "Crepas dulces", precio: "$75" },
      { nombre: "Panqué de vainilla", precio: "$55" },
      { nombre: "Gelatina gourmet", precio: "$50" }
    ],
    comidas: [
      { nombre: "Filete en salsa de vino", precio: "$180" },
      { nombre: "Ensalada César", precio: "$95" },
      { nombre: "Tacos de ribeye", precio: "$120" },
      { nombre: "Pasta Alfredo", precio: "$110" },
      { nombre: "Hamburguesa gourmet", precio: "$130" },
      { nombre: "Salmón glaseado", precio: "$160" },
      { nombre: "Pizza artesanal", precio: "$140" },
      { nombre: "Pollo al curry", precio: "$125" },
      { nombre: "Risotto de hongos", precio: "$135" },
      { nombre: "Sopa de mariscos", precio: "$115" }
    ],
    bebidas: [
      { nombre: "Mojito clásico", precio: "$70" },
      { nombre: "Agua de jamaica", precio: "$35" },
      { nombre: "Piña colada", precio: "$75" },
      { nombre: "Café espresso", precio: "$40" },
      { nombre: "Té chai", precio: "$45" },
      { nombre: "Limonada natural", precio: "$30" },
      { nombre: "Smoothie de mango", precio: "$55" },
      { nombre: "Michelada", precio: "$65" },
      { nombre: "Vino tinto", precio: "$90" },
      { nombre: "Cerveza artesanal", precio: "$80" }
    ]
  };

  lista.innerHTML = `<h3>${tipo.charAt(0).toUpperCase() + tipo.slice(1)}</h3>`;
  platillos[tipo].forEach(plato => {
    const div = document.createElement("div");
    div.className = "plato-item";
    div.innerHTML = `<strong>${plato.nombre}</strong> - <span>${plato.precio}</span>`;
    lista.appendChild(div);
  });

  lista.style.maxHeight = "1000px"; // activa el deslizamiento
}
