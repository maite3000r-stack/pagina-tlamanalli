// java.js
document.addEventListener("DOMContentLoaded", () => {
  // Seleccionamos todas las tarjetas
  const cards = document.querySelectorAll(".card");

  // Modal
  const modal = document.getElementById("activityModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalActivities = document.getElementById("modalActivities");
  const closeBtn = modal.querySelector(".close");

  // Contenido de actividades por curso
  const activities = {
    cuento: [
      "📖 Leer el cuento del dragón y la princesa",
      "🎭 Hacer una dramatización en casa",
      "✏ Dibujar a tu personaje favorito"
    ],
    juegos: [
      "🧩 Rompecabezas interactivo",
      "🔢 Juego de matemáticas rápidas",
      "🎯 Adivina el objeto escondido"
    ],
    manualidades: [
      "✂ Hacer una máscara de cartón",
      "🎨 Pintar con colores mágicos",
      "🖌 Crear un collage con papeles reciclados"
    ],
    musica: [
      "🥁 Imitar ritmos con las palmas",
      "🎤 Cantar una canción infantil",
      "🎹 Jugar con notas musicales"
    ]
  };

  // Voltear tarjeta al click
  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });

    // Botón dentro de la tarjeta
    const btn = card.querySelector(".btn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // evitar que el click también voltee la tarjeta

      const course = card.getAttribute("data-course");
      openModal(course);
    });
  });

  // Función para abrir modal
  function openModal(course) {
    modalTitle.textContent = "Actividades de " + course.charAt(0).toUpperCase() + course.slice(1);
    modalActivities.innerHTML = "";

    // Crear lista de actividades
    activities[course].forEach(act => {
      const li = document.createElement("p");
      li.textContent = act;
      modalActivities.appendChild(li);
    });

    modal.style.display = "block";
  }

  // Cerrar modal
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Cerrar al hacer click fuera del modal
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});