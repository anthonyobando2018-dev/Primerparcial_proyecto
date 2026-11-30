"use strict";

/* ---------- 1. Datos del carrusel ---------- */
const campeones = [
  { etiqueta: "GOTY 2020", titulo: "The Last of Us Part II", info: "Acción y aventura · Naughty Dog", anio: 2020, imagen: "images/juegos/2020/TheLastofUs/TheLastOfUsPartII2.jpg" },
  { etiqueta: "GOTY 2021", titulo: "It Takes Two", info: "Plataformas · Hazelight Studios", anio: 2021, imagen: "images/juegos/2021/ItTkaeTwo/ItTakeTwo2.jpg" },
  { etiqueta: "GOTY 2022", titulo: "Elden Ring", info: "RPG · FromSoftware", anio: 2022, imagen: "images/juegos/2022/Elden-Ring/EldenRing2.jpg" },
  { etiqueta: "GOTY 2023", titulo: "Baldur's Gate 3", info: "RPG · Larian Studios", anio: 2023, imagen: "images/juegos/2023/Gate3/Gate3_2 .jpeg" },
  { etiqueta: "GOTY 2024", titulo: "Astro Bot", info: "Plataformas · Team Asobi", anio: 2024, imagen: "images/juegos/2024/AstroBot/AstroBot2.jpg" },
  { etiqueta: "GOTY 2025", titulo: "Clair Obscur: Expedition 33", info: "RPG · Sandfall Interactive", anio: 2025, imagen: "images/juegos/2025/Expedition33/Expedition33_2.png" },
  { etiqueta: "Año 2026", titulo: "Grand Theft Auto VI", info: "Líder de Metacritic (99) · aún sin veredicto", anio: 2026, imagen: "images/juegos/2026/GTAVI/GTAVI2.png" },
];

const contenedorSlides = document.querySelector(".slides");
const contenedorDots = document.querySelector("#dots");
const slider = document.querySelector("#slider");
let actual = 0;
let temporizador = null;

/* ---------- 2. Crear diapositivas y puntos ---------- */
campeones.forEach((juego, i) => {
  const fig = document.createElement("figure");
  fig.className = "slide" + (i === 0 ? " activa" : "");
  fig.setAttribute("role", "group");
  fig.setAttribute("aria-label", `${i + 1} de ${campeones.length}`);
  fig.innerHTML = `
    <div class="slide-media"><img src="${juego.imagen}" alt="Imagen de ${juego.titulo}" /></div>
    <figcaption>
      <span class="etiqueta">${juego.etiqueta}</span>
      <h3>${juego.titulo}</h3>
      <p>${juego.info}</p>
      <a class="boton chico" href="juegos.html#${juego.anio}">Ver los juegos de ${juego.anio}</a>
    </figcaption>`;
  contenedorSlides.appendChild(fig);

  const punto = document.createElement("button");
  punto.type = "button";
  punto.setAttribute("aria-label", `Ir a la diapositiva ${i + 1}: ${juego.titulo}`);
  punto.addEventListener("click", () => { irA(i); reiniciar(); });
  contenedorDots.appendChild(punto);
});

const slides = contenedorSlides.querySelectorAll(".slide");
const puntos = contenedorDots.querySelectorAll("button");

/* ---------- 3. Navegación ---------- */
function irA(n) {
  slides[actual].classList.remove("activa");
  puntos[actual].removeAttribute("aria-current");
  actual = (n + campeones.length) % campeones.length;
  slides[actual].classList.add("activa");
  puntos[actual].setAttribute("aria-current", "true");
}
function detener() { clearInterval(temporizador); temporizador = null; }
function reiniciar() {
  detener();
  temporizador = setInterval(() => irA(actual + 1), 6000);
}

document.querySelector(".slide-anterior").addEventListener("click", () => { irA(actual - 1); reiniciar(); });
document.querySelector(".slide-siguiente").addEventListener("click", () => { irA(actual + 1); reiniciar(); });
slider.addEventListener("mouseenter", detener);
slider.addEventListener("mouseleave", reiniciar);
slider.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") { irA(actual - 1); reiniciar(); }
  if (e.key === "ArrowRight") { irA(actual + 1); reiniciar(); }
});
puntos[0].setAttribute("aria-current", "true");
reiniciar();

/* ---------- 4. Contadores animados (se activan al verse) ---------- */
const contadores = document.querySelectorAll("[data-contador]");
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    const el = entrada.target;
    const meta = Number(el.dataset.contador);
    const inicio = performance.now();
    const duracion = 1200;
    function paso(ahora) {
      const t = Math.min((ahora - inicio) / duracion, 1);
      el.textContent = Math.round(meta * t);
      if (t < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
    observador.unobserve(el);
  });
}, { threshold: 0.5 });
contadores.forEach((c) => observador.observe(c));
