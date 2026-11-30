(() => {
  const raiz = document.documentElement;
  const boton = document.querySelector("#cambiar-modo");
  const preferenciaGuardada = localStorage.getItem("archivoGamer-tema");

  // El diseño actual se conserva como modo inicial: oscuro.
  let tema = preferenciaGuardada || "oscuro";

  function aplicarTema() {
    raiz.dataset.tema = tema;
    if (!boton) return;

    const modoClaro = tema === "claro";
    boton.querySelector(".modo-icono").textContent = modoClaro ? "☾" : "☀";
    boton.querySelector(".modo-texto").textContent = modoClaro ? "Modo oscuro" : "Modo claro";
    boton.setAttribute("aria-label", modoClaro ? "Cambiar a modo oscuro" : "Cambiar a modo claro");
    boton.setAttribute("aria-pressed", String(modoClaro));
  }

  aplicarTema();

  boton?.addEventListener("click", () => {
    tema = tema === "oscuro" ? "claro" : "oscuro";
    localStorage.setItem("archivoGamer-tema", tema);
    aplicarTema();
  });
})();
